// The owner's daily email about the site chat: yesterday's numbers, cost and the monthly budget.
// Pure rendering (no Workers imports), tested by scripts/chat-digest-unit.mjs. Every number is followed by what
// it measured. Input is the day totals from aggregate.js; nothing here ever saw message text.
import { costUsd, mergeDays, budgetOutlook, PRICES } from "./aggregate.js";

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const fmtDay = (day, withYear = true) => {
  const d = new Date(`${day}T00:00:00Z`);
  return `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MO[d.getUTCMonth()]}${withYear ? ` ${d.getUTCFullYear()}` : ""}`;
};
export const usd = (n) => (n === 0 ? "$0.00" : n < 1 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plural = (n, one, many = `${one}s`) => (n === 1 ? one : many);

const REASON = {
  injection: "tried to change the assistant's rules or reveal its instructions",
  offtopic: "off topic (not about Kortex)",
  abuse: "abusive",
  spam: "spam or gibberish",
  honeypot: "bots (filled the hidden form field)",
  too_long: "too long",
  human_check_missing: "the human check sent no token (script blocked or failed to load)",
  human_check_failed: "the human check refused the visitor",
  human_check_error: "the human check service could not be reached",
  gate_error: "the screening check failed or timed out",
  global_ceiling: "the all-visitors hourly ceiling was reached",
  no_counter: "the site's usage counter was not connected",
  counter_error: "the site's usage counter could not be reached",
  model_refusal: "the AI declined to answer",
  cut_off: "the answer hit its length limit",
  replaced: "the answer failed the final wording check",
  empty: "the AI returned an empty answer",
  per_minute: "stopped by a cap on how much one visitor can send in a minute",
  per_minute_cap: "stopped by a cap on how much one visitor can send in a minute",
  per_day: "stopped by a cap on how much one visitor can send in a day",
};
const CLICK = { email: "pressed “Email us”", phone: "pressed the phone number", call_request: "pressed “Request a Straight Talk call”" };
const reasonText = (outcome) => {
  const [kind, r] = outcome.split(":");
  if (kind === "error") return `the AI service returned an error${r && r !== "0" ? ` (code ${r})` : " (no connection)"}`;
  if (kind === "answered") return "an AI answer that also offered the team";
  if (kind === "cached") return "a saved answer that also offered the team";
  return REASON[r] ?? r ?? kind;
};
const shownWith = (o) => {
  const kind = o.split(":")[0];
  const pre = { handover: "on a hand-over", rate_limited: "with a rate-limit reply", error: "on an error reply" }[kind];
  return pre ? `${pre}: ${reasonText(o)}` : `with ${reasonText(o)}`;
};
// Sub-rows ("<count> <reason>"); reasons that read the same are added together.
const grouped = (entries, label) => {
  const m = new Map();
  for (const [o, n] of entries) m.set(label(o), (m.get(label(o)) ?? 0) + n);
  return [...m].map(([what, n]) => [` ${n}`, what]);
};
const sorted = (o) => Object.entries(o).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const sum = (o, pred = () => true) => Object.entries(o).reduce((s, [k, n]) => s + (pred(k) ? n : 0), 0);

/**
 * @param {{ day: string, yesterday: object|null, month: (object|null)[], budgetUsd: number, siteUrl?: string }} p
 *   day: the UTC day reported ("YYYY-MM-DD"); month: every stored day from the 1st through `day`.
 * @returns {{ subject: string, html: string, text: string }}
 */
export function renderDigest({ day, yesterday, month, budgetUsd }) {
  const y = yesterday ?? mergeDays([], day);
  const mtd = mergeDays(month, "mtd");
  const cost = costUsd(y);
  const mtdCost = costUsd(mtd);
  const outlook = budgetOutlook(mtdCost, day, budgetUsd);
  const monthName = MONTH[Number(day.slice(5, 7)) - 1];
  const firstOfMonth = `${day.slice(0, 8)}01`;
  const period = day === firstOfMonth ? fmtDay(day, false) : `${fmtDay(firstOfMonth, false)} to ${fmtDay(day, false)}`;

  /** @type {{ title: string, rows: [string, string][], note?: string, alert?: boolean }[]} */
  const sections = [];

  if (outlook.over) {
    const when = mtdCost >= budgetUsd
      ? `The ${usd(budgetUsd)} monthly budget is used up: ${usd(mtdCost)} spent ${period}.`
      : `At this month's pace (${usd(outlook.perDay)} a day) the ${usd(budgetUsd)} monthly budget runs out on ${fmtDay(outlook.runsOut)}, before ${monthName} ends (projected ${usd(outlook.projected)} for the month).`;
    sections.push({
      title: "Budget alert", alert: true, rows: [],
      note: `${when} When the Anthropic spend limit is reached the chat stops answering and hands every question to the team. ` +
        "Raise the monthly limit in the Anthropic Console (Settings → Limits), or ask for the chat to be switched to its cheaper mode " +
        "(it sends about a fifth of the site's knowledge with each answer; we test it before switching).",
    });
  }

  const noTraffic = y.messages === 0;
  if (noTraffic) {
    sections.push({ title: "", rows: [], note: `No chats yesterday (${fmtDay(day)}).` });
  } else {
    const k = y.kinds;
    const refusals = sorted(y.reasons).filter(([o]) => /^(rule|gate)_refused:/.test(o));
    const handovers = sorted(y.reasons).filter(([o]) => o.startsWith("handover:") || o.startsWith("error"));
    const limited = sorted(y.reasons).filter(([o]) => o.startsWith("rate_limited:"));
    const shown = sum(y.escalations);
    sections.push({
      title: `Yesterday, ${fmtDay(day)} (UTC)`,
      rows: [
        [`${y.chats}`, `${plural(y.chats, "chat")} started (first messages sent with no earlier answer)`],
        [`${y.messages}`, `${plural(y.messages, "message")} received in all`],
        [`${k.answered ?? 0}`, `${plural(k.answered ?? 0, "question")} answered by AI (AI calls that produced an answer)`],
        [`${k.cached ?? 0}`, `saved-answer ${plural(k.cached ?? 0, "hit")} (common first questions answered from saved answers, no AI call)`],
        [`${(k.rule_refused ?? 0) + (k.gate_refused ?? 0)}`, `${plural((k.rule_refused ?? 0) + (k.gate_refused ?? 0), "refusal")} (${k.rule_refused ?? 0} by the site's own rules, ${k.gate_refused ?? 0} by the AI screening check)`],
        ...grouped(refusals, (o) => `${o.startsWith("rule") ? "rules" : "screening"}: ${reasonText(o)}`),
        [`${(k.handover ?? 0) + (k.error ?? 0)}`, `${plural((k.handover ?? 0) + (k.error ?? 0), "hand-over")} to the team instead of an answer`],
        ...grouped(handovers, reasonText),
        [`${k.rate_limited ?? 0}`, `rate-limited ${plural(k.rate_limited ?? 0, "message")} (asked to slow down)`],
        ...grouped(limited, reasonText),
        // Only once the human check (Turnstile) is switched on and has run.
        ...(sum(y.human ?? {}) ? [[`${sum(y.human)}`, `human ${plural(sum(y.human), "check")} (${y.human.verified ?? 0} passed, ${y.human.failed ?? 0} refused or unreachable, ${y.human.missing ?? 0} with no token)`]] : []),
      ],
    });
    sections.push({
      title: "The team buttons (email, phone, call request)",
      rows: [
        [`${shown}`, `${plural(shown, "time")} the buttons were shown`],
        ...grouped(sorted(y.escalations), shownWith),
        ...["call_request", "email", "phone"].map((c) => [`${y.clicks[c] ?? 0}`, `${plural(y.clicks[c] ?? 0, "visitor")} ${CLICK[c]}`]),
      ],
    });
    const topics = sorted(y.topics).slice(0, 5);
    if (topics.length) {
      sections.push({
        title: "Top topics yesterday",
        rows: topics.map(([t, n]) => [`${n}`, `${plural(n, "question")} about the “${t.replace(/-/g, " ")}” page`]),
        note: "Topic = the site page that best matches the question's words (no AI call). One question can match two pages.",
      });
    }
  }

  const answered = y.kinds.answered ?? 0;
  if (!noTraffic) {
    sections.push({
      title: "Cost",
      rows: [
        [usd(cost), "spent yesterday (AI usage × list prices)"],
        [usd(mtdCost), `spent this month to date (${period})`],
        [answered ? usd(cost / answered) : "–", answered ? `per AI answer yesterday (yesterday's cost ÷ ${answered} ${plural(answered, "answer")}; includes the screening calls)` : "per AI answer yesterday (no AI answers)"],
      ],
      note: `Prices checked ${PRICES.checked}. Estimated from the usage the AI service reported, so it can differ from the invoice by rounding.`,
    });
    sections.push({
      title: "Monthly budget",
      rows: [
        [usd(budgetUsd), `monthly budget; ${usd(mtdCost)} used, ${usd(outlook.left)} left`],
        [usd(outlook.perDay), `average spend a day this month (${period})`],
        [usd(outlook.projected), `projected for ${monthName} at that pace`],
        outlook.daysLeft > 365
          ? ["More than a year", `of budget left at that pace (${outlook.daysInMonth - Number(day.slice(8))} days left in ${monthName})`]
          : [`${Math.floor(outlook.daysLeft)}`, `days of budget left at that pace (${outlook.daysInMonth - Number(day.slice(8))} days left in ${monthName})`],
      ],
    });
  }

  const subject = `${outlook.over ? "Budget alert. " : ""}Site chat, ${fmtDay(day, false)}: ` +
    (noTraffic ? "no chats" : `${y.chats} ${plural(y.chats, "chat")}, ${answered} AI ${plural(answered, "answer")}, ${usd(cost)}`);

  // Plain text
  const text = sections.map((s) => [
    s.title ? (s.alert ? `!! ${s.title.toUpperCase()}` : s.title) : "",
    s.note && s.alert ? s.note : "",
    ...s.rows.map(([n, what]) => `  ${n.padStart(9)}  ${what}`),
    s.note && !s.alert ? (s.title ? `  ${s.note}` : s.note) : "",
  ].filter(Boolean).join("\n")).join("\n\n") + "\n\n--\nKortex site chat digest. Counts only; no message text or IP addresses are kept. Days are UTC. Sent each day at 7am US Eastern (8am in summer; 12:00 UTC).\n";

  // HTML (inline styles only; email clients drop <style> blocks)
  const C = { ink: "#1C1D1F", mute: "#5f6368", line: "#e6e6e6", amber: "#F0A020", alertBg: "#FFF4E0" };
  const block = (s) => {
    const rows = s.rows.map(([n, what]) => {
      const sub = n.startsWith(" ");
      return `<tr><td style="padding:3px 12px 3px ${sub ? 24 : 0}px;text-align:right;vertical-align:top;font-weight:${sub ? 400 : 600};white-space:nowrap;color:${C.ink}">${esc(n.trim())}</td>` +
        `<td style="padding:3px 0;vertical-align:top;color:${sub ? C.mute : C.ink}">${esc(what)}</td></tr>`;
    }).join("");
    const title = s.title ? `<h2 style="margin:0 0 8px;font-size:15px;color:${C.ink}">${esc(s.title)}</h2>` : "";
    const note = s.note ? `<p style="margin:${s.rows.length ? "8px" : "0"} 0 0;color:${s.alert || !s.title ? C.ink : C.mute};font-size:${s.alert || !s.title ? 14 : 12}px;line-height:1.5">${esc(s.note)}</p>` : "";
    const table = rows ? `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;line-height:1.45">${rows}</table>` : "";
    const wrap = s.alert
      ? `background:${C.alertBg};border-left:4px solid ${C.amber};padding:14px 16px;border-radius:4px`
      : `padding:14px 0;border-top:1px solid ${C.line}`;
    return `<div style="${wrap};margin:0 0 6px">${title}${s.alert ? note : table + note}</div>`;
  };
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>` +
    `<body style="margin:0;padding:0;background:#ffffff">` +
    `<div style="max-width:600px;margin:0 auto;padding:20px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:${C.ink}">` +
    `<p style="margin:0 0 14px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:${C.mute}"><span style="color:${C.amber}">&#9679;</span> Kortex site chat, daily digest</p>` +
    sections.map(block).join("") +
    `<p style="margin:16px 0 0;padding-top:12px;border-top:1px solid ${C.line};font-size:12px;color:${C.mute};line-height:1.5">Counts only; no message text or IP addresses are kept. Days are UTC. Sent each day at 7am US Eastern (8am in summer; 12:00 UTC).</p>` +
    `</div></body></html>`;

  return { subject, html, text };
}
