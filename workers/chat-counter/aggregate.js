// Per-UTC-day totals of the site chat, for the owner's daily email digest (digest.js). Kept free of Workers
// imports so scripts/chat-digest-unit.mjs can test it with plain node.
//
// What is stored: one object per UTC day under the key "d:YYYY-MM-DD" in the "stats" instance of ChatCounter.
// Counts by outcome and reason, token sums per model, team-button counts, topic counts. Never message text,
// never an IP address, never a visitor id. Days older than KEEP_DAYS are deleted.

export const KEEP_DAYS = 90;
// The gate model (app/api/chat/route.ts GATE_MODEL). Gate tokens are priced on it.
export const GATE_MODEL = "claude-haiku-5-5";

// Prices in US dollars per million tokens. Checked 5 Dec 2026 against the claude-api skill's model table
// (cached 3 Nov 2026). Cache read 0.1x input; cache write 1.25x input (5-minute cache) or 2x (1-hour cache).
// Haiku 5.5's price applies to prompts up to 100K tokens; the chat's prompts are about 35K.
// An unknown model is priced as Opus 5.5, so a model switch can only over-state the cost, never hide it.
export const PRICES = {
  checked: "2026-12-05",
  "claude-haiku-5-5": { in: 0.10, out: 0.50 },
  "claude-opus-5-5": { in: 4.00, out: 20.00 },
};
const READ_MULT = { "claude-opus-5-5": 0.05 }; // Opus 5.5 cache reads are $0.20 (0.05x); others 0.1x
const FALLBACK_MODEL = "claude-opus-5-5";

// Bounds, so a malformed or hostile caller can't grow a day's record without limit.
const MAX_KEYS = 200; // distinct reasons / topics / models kept per day
const MAX_TOKENS = 5_000_000; // per field per event; far above any real message
const CLICKS = new Set(["email", "phone", "call_request"]);
const HUMAN = new Set(["verified", "failed", "missing"]); // human check (Turnstile) outcomes, app/api/chat/route.ts

export const dayKey = (ms) => new Date(ms).toISOString().slice(0, 10);

const num = (v) => (Number.isFinite(v) && v > 0 ? Math.min(Math.floor(v), MAX_TOKENS) : 0);
const bump = (obj, key, by = 1) => {
  if (!(key in obj) && Object.keys(obj).length >= MAX_KEYS) key = "other";
  obj[key] = (obj[key] ?? 0) + by;
};

/** Keeps only the fields the digest uses, in safe shapes. Returns null for anything that isn't an event. */
export function sanitize(e) {
  if (!e || typeof e !== "object") return null;
  const outcome = typeof e.outcome === "string" ? e.outcome : "";
  if (!/^[a-z_]{1,24}(:[a-z0-9_]{1,32})?$/.test(outcome)) return null;
  const ids = (a) => (Array.isArray(a) ? a.filter((s) => typeof s === "string" && /^[a-z0-9-]{1,60}$/.test(s)).slice(0, 6) : []);
  const model = typeof e.model === "string" && /^[a-z0-9-]{1,40}$/.test(e.model) ? e.model : "";
  return {
    outcome, model, mode: e.mode === "full" || e.mode === "retrieve" ? e.mode : "",
    topics: ids(e.topics), first: e.first === true, escalate: e.escalate === true, hv: HUMAN.has(e.hv) ? e.hv : "",
    in: num(e.in), cr: num(e.cr), cw: num(e.cw), out: num(e.out), g_in: num(e.g_in), g_out: num(e.g_out),
  };
}

export function emptyDay(day) {
  return {
    v: 1, day,
    messages: 0, // every chat message that reached the server, whatever happened to it (clicks excluded)
    chats: 0, // first messages of a conversation (sent with no earlier answer)
    kinds: {}, // outcome kind -> count: answered, cached, rule_refused, gate_refused, handover, rate_limited, error
    reasons: {}, // full outcome -> count, e.g. "rule_refused:injection"
    escalations: {}, // full outcome -> times the team buttons were shown with it
    clicks: {}, // email | phone | call_request -> times a visitor pressed it
    topics: {}, // page id -> questions about it
    human: {}, // human check (Turnstile) outcome -> count: verified | failed | missing (days before it existed: absent)
    tokens: {}, // model -> { in, cr, cw5m, cw1h, out }
  };
}

/** Adds one sanitized event to a day's totals (mutates and returns it). */
export function applyEvent(agg, e) {
  const [kind, reason] = e.outcome.split(":");
  if (kind === "click") {
    if (CLICKS.has(reason)) bump(agg.clicks, reason);
    return agg;
  }
  agg.messages++;
  if (e.first) agg.chats++;
  bump(agg.kinds, kind);
  if (reason !== undefined) bump(agg.reasons, e.outcome);
  if (e.escalate) bump(agg.escalations, e.outcome);
  for (const t of e.topics) bump(agg.topics, t);
  if (e.hv) bump((agg.human ??= {}), e.hv);
  const add = (model, f) => {
    if (!(model in agg.tokens) && Object.keys(agg.tokens).length >= MAX_KEYS) return;
    const t = (agg.tokens[model] ??= { in: 0, cr: 0, cw5m: 0, cw1h: 0, out: 0 });
    for (const k of Object.keys(f)) t[k] += f[k];
  };
  if (e.model && (e.in || e.cr || e.cw || e.out)) {
    // The full knowledge pack is cached for an hour (route.ts systemFor); "retrieve" caches the rules for 5 minutes.
    add(e.model, { in: e.in, cr: e.cr, out: e.out, [e.mode === "full" ? "cw1h" : "cw5m"]: e.cw });
  }
  if (e.g_in || e.g_out) add(GATE_MODEL, { in: e.g_in, out: e.g_out });
  return agg;
}

/** Sums several days (for month-to-date). */
export function mergeDays(days, label = "total") {
  const t = emptyDay(label);
  for (const d of days) {
    if (!d) continue;
    t.messages += d.messages; t.chats += d.chats;
    for (const f of ["kinds", "reasons", "escalations", "clicks", "topics", "human"]) for (const [k, n] of Object.entries(d[f] ?? {})) bump(t[f], k, n);
    for (const [m, u] of Object.entries(d.tokens)) {
      const x = (t.tokens[m] ??= { in: 0, cr: 0, cw5m: 0, cw1h: 0, out: 0 });
      for (const k of Object.keys(x)) x[k] += u[k] ?? 0;
    }
  }
  return t;
}

/** US dollars for a day's (or a merged period's) token sums. */
export function costUsd(agg) {
  let usd = 0;
  for (const [m, u] of Object.entries(agg?.tokens ?? {})) {
    const known = m in PRICES && m !== "checked";
    const p = PRICES[known ? m : FALLBACK_MODEL];
    const read = p.in * (READ_MULT[known ? m : FALLBACK_MODEL] ?? 0.1);
    usd += (u.in * p.in + u.cr * read + u.cw5m * p.in * 1.25 + u.cw1h * p.in * 2 + u.out * p.out) / 1e6;
  }
  return usd;
}

/** Day keys to delete: every stored day older than `keep` days before `today` ("YYYY-MM-DD"). */
export function daysToPrune(keys, today, keep = KEEP_DAYS) {
  const cutoff = dayKey(Date.parse(`${today}T00:00:00Z`) - (keep - 1) * 86400_000);
  return keys.filter((k) => k.startsWith("d:") && k.slice(2) < cutoff);
}

/** The UTC days from the 1st of `day`'s month up to and including `day`. */
export function monthDays(day) {
  const [y, m, d] = day.split("-").map(Number);
  return Array.from({ length: d }, (_, i) => `${y}-${String(m).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`);
}

/**
 * Spend against the monthly budget. `mtdUsd` is spent from the 1st through `day`. The pace is the average per
 * day so far; `runsOut` is the date the budget is used up at that pace, if that is before the month ends.
 */
export function budgetOutlook(mtdUsd, day, budgetUsd) {
  const [y, m, d] = day.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const perDay = mtdUsd / d;
  const projected = mtdUsd + perDay * (daysInMonth - d);
  const left = Math.max(0, budgetUsd - mtdUsd);
  const daysLeft = perDay > 0 ? left / perDay : Infinity;
  const over = mtdUsd >= budgetUsd || projected > budgetUsd;
  const runsOut = over ? dayKey(Date.UTC(y, m - 1, d) + Math.max(0, Math.floor(daysLeft)) * 86400_000) : null;
  return { perDay, projected, daysLeft, daysInMonth, over, runsOut, left };
}
