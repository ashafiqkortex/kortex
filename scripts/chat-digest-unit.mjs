// Unit checks for the owner's daily chat digest: aggregation, cost math, the 90-day prune and the email rendering
// (workers/chat-counter/aggregate.js and digest.js). Plain node, no network, nothing to build.
//   node scripts/chat-digest-unit.mjs            exit 1 on any miss
//   node scripts/chat-digest-unit.mjs --render <dir>   also writes the three sample digests (zero, normal, alarm) as HTML
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import {
  sanitize, applyEvent, emptyDay, costUsd, daysToPrune, monthDays, budgetOutlook, dayKey, KEEP_DAYS, PRICES,
} from "../workers/chat-counter/aggregate.js";
import { renderDigest, usd } from "../workers/chat-counter/digest.js";

let pass = 0, fail = 0;
const ok = (c, name) => { if (c) pass++; else { fail++; console.error(`FAIL ${name}`); } };
const eq = (a, b, name) => ok(JSON.stringify(a) === JSON.stringify(b), `${name}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
const near = (a, b, name, tol = 1e-12) => ok(Math.abs(a - b) <= tol, `${name}: got ${a}, want ${b}`);
const add = (agg, e) => { const s = sanitize(e); if (s) applyEvent(agg, s); return !!s; };

// 1. Sanitize: only known shapes get in; text, IPs and unknown fields never reach storage.
ok(sanitize({ outcome: "answered" }), "plain outcome accepted");
ok(sanitize({ outcome: "rule_refused:injection" }), "outcome with reason accepted");
ok(!sanitize({ outcome: "answered; DROP" }), "odd outcome refused");
ok(!sanitize({ outcome: "x".repeat(80) }), "long outcome refused");
ok(!sanitize(null) && !sanitize("answered") && !sanitize({}), "non-events refused");
const s1 = sanitize({ outcome: "answered", text: "secret question", ip: "1.2.3.4", topics: ["pricing", "Bad Id!", 5], in: -5, out: 1e12, model: "claude-haiku-5-5" });
eq(Object.keys(s1).includes("text") || Object.keys(s1).includes("ip"), false, "text and ip dropped");
eq(s1.topics, ["pricing"], "bad topic ids dropped");
eq([s1.in, s1.out], [0, 5_000_000], "token counts clamped");

// 2. Aggregation.
const d = emptyDay("2026-12-04");
add(d, { outcome: "answered", first: true, model: "claude-haiku-5-5", mode: "full", in: 1000, cr: 34000, cw: 0, out: 120, g_in: 300, g_out: 2, topics: ["pricing", "how-we-work"] });
add(d, { outcome: "answered", first: false, escalate: true, model: "claude-haiku-5-5", mode: "full", in: 800, cr: 0, cw: 34000, out: 90, g_in: 310, g_out: 2, topics: ["pricing"] });
add(d, { outcome: "cached", first: true, topics: ["what-we-build"] });
add(d, { outcome: "rule_refused:injection", first: true });
add(d, { outcome: "gate_refused:offtopic", g_in: 280, g_out: 2 });
add(d, { outcome: "handover:global_ceiling", escalate: true });
add(d, { outcome: "rate_limited:per_day", escalate: true });
add(d, { outcome: "click:email" });
add(d, { outcome: "click:call_request" });
add(d, { outcome: "click:fax" });
eq(d.messages, 7, "messages exclude clicks");
eq(d.chats, 3, "chats = first messages");
eq(d.kinds, { answered: 2, cached: 1, rule_refused: 1, gate_refused: 1, handover: 1, rate_limited: 1 }, "kinds");
eq(d.reasons, { "rule_refused:injection": 1, "gate_refused:offtopic": 1, "handover:global_ceiling": 1, "rate_limited:per_day": 1 }, "reasons");
eq(d.escalations, { answered: 1, "handover:global_ceiling": 1, "rate_limited:per_day": 1 }, "escalations by outcome");
eq(d.clicks, { email: 1, call_request: 1 }, "clicks (unknown button ignored)");
eq(d.topics, { pricing: 2, "how-we-work": 1, "what-we-build": 1 }, "topics");
eq(d.tokens["claude-haiku-5-5"], { in: 1800 + 890, cr: 34000, cw5m: 0, cw1h: 34000, out: 210 + 6 }, "tokens: answers + gate on haiku, 1h writes in full mode");
const r = emptyDay("x"); add(r, { outcome: "answered", model: "claude-haiku-5-5", mode: "retrieve", cw: 5000 });
eq(r.tokens["claude-haiku-5-5"].cw5m, 5000, "retrieve mode writes priced at 5 minutes");
const big = emptyDay("x"); for (let i = 0; i < 300; i++) add(big, { outcome: `rule_refused:r${i}` });
ok(Object.keys(big.reasons).length <= 201 && big.reasons.other === 100, "distinct keys capped, rest counted as other");
eq(JSON.stringify(d).includes("secret"), false, "nothing but counts stored");

// 3. Cost math (Haiku 5.5: $0.10 in, $0.50 out, cache read $0.01, write 1.25x / 2x).
near(costUsd({ tokens: { "claude-haiku-5-5": { in: 1e6, cr: 0, cw5m: 0, cw1h: 0, out: 0 } } }), 0.10, "haiku input");
near(costUsd({ tokens: { "claude-haiku-5-5": { in: 0, cr: 0, cw5m: 0, cw1h: 0, out: 1e6 } } }), 0.50, "haiku output");
near(costUsd({ tokens: { "claude-haiku-5-5": { in: 0, cr: 1e6, cw5m: 0, cw1h: 0, out: 0 } } }), 0.01, "haiku cache read");
near(costUsd({ tokens: { "claude-haiku-5-5": { in: 0, cr: 0, cw5m: 1e6, cw1h: 0, out: 0 } } }), 0.125, "haiku 5-min write");
near(costUsd({ tokens: { "claude-haiku-5-5": { in: 0, cr: 0, cw5m: 0, cw1h: 1e6, out: 0 } } }), 0.20, "haiku 1-hour write");
near(costUsd({ tokens: { "claude-opus-5-5": { in: 1e6, cr: 1e6, cw5m: 0, cw1h: 0, out: 1e6 } } }), 4 + 0.20 + 20, "opus in + read + out");
near(costUsd({ tokens: { "claude-new-9": { in: 1e6, cr: 0, cw5m: 0, cw1h: 0, out: 0 } } }), 4, "unknown model priced as Opus (never under-stated)");
near(costUsd(d), (2690 * 0.10 + 34000 * 0.01 + 34000 * 0.20 + 216 * 0.50) / 1e6, "day cost");
ok(/^\d{4}-\d{2}-\d{2}$/.test(PRICES.checked), "prices carry the date checked");
eq(costUsd(emptyDay("x")), 0, "no tokens, no cost");

// 4. Prune: keep 90 days including today, delete older; ignore non-day keys.
const today = "2026-12-05";
const keys = ["d:2026-12-05", "d:2026-09-07", "d:2026-09-06", "d:2026-01-01", "w", "x:2020-01-01"];
eq(daysToPrune(keys, today), ["d:2026-09-06", "d:2026-01-01"], "prune older than 90 days");
eq(KEEP_DAYS, 90, "90-day retention");
const all = Array.from({ length: 120 }, (_, i) => `d:${dayKey(Date.parse("2026-12-05") - i * 86400_000)}`);
eq(all.length - daysToPrune(all, today).length, 90, "exactly 90 days kept");

// 5. Month and budget.
eq(monthDays("2026-12-04"), ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"], "month to date");
eq(monthDays("2026-12-01").length, 1, "first of month");
const calm = budgetOutlook(1, "2026-12-10", 20);
ok(!calm.over && calm.runsOut === null && Math.abs(calm.projected - 3.1) < 1e-9, "calm month: $1 by the 10th -> $3.10 projected");
near(calm.daysLeft, 190, "days of budget left at pace");
const hot = budgetOutlook(10, "2026-12-10", 20);
ok(hot.over && hot.runsOut === "2026-12-20", `fast month runs out on the 20th (got ${hot.runsOut})`);
const done = budgetOutlook(25, "2026-12-10", 20);
ok(done.over && done.left === 0 && done.runsOut === "2026-12-10", "already over");
eq(budgetOutlook(0, "2026-12-10", 20).daysLeft, Infinity, "nothing spent: no run-out");

// 6. Rendering.
const zero = renderDigest({ day: "2026-12-04", yesterday: null, month: [null, null, null, null], budgetUsd: 20 });
eq(zero.text.trim().split("\n")[0], "No chats yesterday (Fri 4 Dec 2026).", "zero traffic: one line");
ok(zero.subject.endsWith("no chats") && !zero.subject.includes("Budget"), "zero traffic subject");
ok(zero.text.trim().split("\n").filter((l) => l && !l.startsWith("--") && !l.startsWith("Kortex site chat")).length === 1, "zero traffic: nothing else but the footer");

const normal = renderDigest({ day: "2026-12-04", yesterday: d, month: [null, d, null, d], budgetUsd: 20 });
for (const want of [
  "3  chats started (first messages sent with no earlier answer)",
  "2  questions answered by AI",
  "1  saved-answer hit",
  "2  refusals (1 by the site's own rules, 1 by the AI screening check)",
  "rules: tried to change the assistant's rules",
  "screening: off topic",
  "1  hand-over to the team instead of an answer",
  "the all-visitors hourly ceiling was reached",
  "1  rate-limited message",
  "3  times the buttons were shown",
  "1  visitor pressed “Email us”",
  "0  visitors pressed the phone number",
  "1  visitor pressed “Request a Straight Talk call”",
  "2  questions about the “pricing” page",
  "spent yesterday (AI usage",
  "spent this month to date (Tue 1 Dec to Fri 4 Dec)",
  "per AI answer yesterday",
  "monthly budget; ",
  "More than a year  of budget left at that pace",
  "(AI calls that produced an answer)",
  "a cap on how much one visitor can send in a day",
  "7am US Eastern",
  "Days are UTC",
]) ok(normal.text.includes(want), `normal digest has "${want}"`);
ok(normal.text.includes(`${usd(costUsd(d))}  spent yesterday`), "yesterday's cost matches the math");
ok(normal.text.includes(`${usd(costUsd(d) * 2)}  spent this month`), "month-to-date sums the stored days");
ok(normal.text.includes(`${usd(costUsd(d) / 2)}  per AI answer`), "per answer = cost / answers");
ok(!normal.text.includes("BUDGET ALERT") && !normal.subject.startsWith("Budget"), "no alarm on a normal day");
ok(normal.html.startsWith("<!doctype html>") && normal.html.includes("questions answered by AI"), "html rendered");
ok(!/<script|<style/i.test(normal.html), "email html: inline styles only, no scripts");
// Every table row in the text version is "<number> <what it measured>".
const rows = normal.text.split("\n").filter((l) => /^\s{2,}\S+\s{2}\S/.test(l));
ok(rows.length > 15 && rows.every((l) => /^\s+(\$?[\d.]+|–|More than a year)\s{2}[a-z(“]/.test(l.trim().replace(/^/, "  "))), "every number is followed by what it measured");

// Budget alarm: Opus-sized spend, $2.20 a day -> $8.80 by the 4th, $11.20 left lasts 5 more days: runs out on the 9th.
const pricey = emptyDay("2026-12-04");
add(pricey, { outcome: "answered", first: true, model: "claude-opus-5-5", mode: "full", in: 50_000, cr: 0, cw: 0, out: 100_000, topics: ["pricing"] });
const alarm = renderDigest({ day: "2026-12-04", yesterday: pricey, month: [pricey, pricey, pricey, pricey], budgetUsd: 20 });
ok(alarm.subject.startsWith("Budget alert."), "alarm subject first");
ok(alarm.text.startsWith("!! BUDGET ALERT"), "alarm is the first thing in the email");
ok(alarm.text.includes("runs out on Wed 9 Dec 2026, before December ends"), "alarm says when it runs out");
ok(normal.text.includes("on a hand-over: the all-visitors hourly ceiling was reached"), "buttons shown, by reason");
ok(alarm.text.includes("Raise the monthly limit in the Anthropic Console (Settings → Limits), or ask for the chat to be switched to its cheaper mode"), "alarm names both actions, both doable by the owner");
ok(alarm.text.includes("5  days of budget left"), "days left shown as a number when under a year");
ok(alarm.html.indexOf("Budget alert") < alarm.html.indexOf("Yesterday"), "alarm above the numbers in html");
const zeroAlarm = renderDigest({ day: "2026-12-04", yesterday: null, month: [pricey, pricey, pricey, null], budgetUsd: 20 });
ok(zeroAlarm.text.startsWith("!! BUDGET ALERT") && zeroAlarm.text.includes("No chats yesterday"), "alarm still shown on a quiet day");

// The owner reads behaviour, not code: no identifiers anywhere in what is sent.
const IDENT = /MONTHLY_BUDGET_USD|KNOWLEDGE_MODE|route\.ts|\.mjs|chat-redteam|kortex-chat-counter|Worker|model call|model tokens|from one connection|\b\d{4,} days\b/;
for (const [name, x] of [["zero", zero], ["normal", normal], ["alarm", alarm], ["quiet alarm", zeroAlarm]]) {
  const body = x.html.replace(/<[^>]+>/g, " ");
  ok(!IDENT.test(x.subject) && !IDENT.test(x.text) && !IDENT.test(body), `${name}: no code identifiers (${(x.text.match(IDENT) || body.match(IDENT) || [""])[0]})`);
}

if (process.argv.includes("--render")) {
  const dir = process.argv[process.argv.indexOf("--render") + 1];
  mkdirSync(dir, { recursive: true });
  for (const [name, x] of [["digest-zero", zero], ["digest-normal", normal], ["digest-alarm", alarm]]) {
    writeFileSync(join(dir, `${name}.html`), x.html);
    writeFileSync(join(dir, `${name}.txt`), `Subject: ${x.subject}\n\n${x.text}`);
  }
  console.log(`rendered to ${dir}`);
}

// Human check (Turnstile) counts: kept per day, merged across days (including days stored before it existed),
// and shown in the digest only once there are any.
{
  const h = emptyDay("2026-12-06");
  add(h, { outcome: "answered", first: true, hv: "verified", model: "claude-haiku-5-5", mode: "full", in: 10, out: 10 });
  add(h, { outcome: "handover:human_check_missing", first: true, escalate: true, hv: "missing" });
  add(h, { outcome: "handover:human_check_failed", first: true, escalate: true, hv: "failed" });
  add(h, { outcome: "answered", hv: "maybe" });
  eq(h.human, { verified: 1, missing: 1, failed: 1 }, "human check counts (unknown values dropped)");
  const old = emptyDay("2026-12-05"); delete old.human; // a day stored before the check existed
  add(old, { outcome: "answered", hv: "verified" });
  eq(old.human, { verified: 1 }, "old stored day gains the human counts");
  const r = renderDigest({ day: "2026-12-06", yesterday: h, month: [old, h], budgetUsd: 20 });
  ok(/3\s+human checks \(1 passed, 1 refused or unreachable, 1 with no token\)/.test(r.text), "digest shows the human check row");
  ok(/the human check sent no token/.test(r.text), "digest explains a missing-token hand-over");
  const plain = renderDigest({ day: "2026-12-04", yesterday: d, month: [d], budgetUsd: 20 });
  ok(!/human check/.test(plain.text), "no human check row while the check is off");
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
