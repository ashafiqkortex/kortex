// Site chat cost (app/api/chat). Two modes:
//
//   node scripts/chat-cost.mjs < logs.jsonl     Cost per answer from real logs, and answers per $20.
//       Logs: Workers Logs export, or `npx wrangler tail kortex --format json > logs.jsonl`. Reads every
//       {"evt":"site_chat",...} line (token counts only; the route never logs text).
//   node scripts/chat-cost.mjs --plan           Before any traffic: sizes of what each question sends,
//       full pack vs retrieval (lib/chat-retrieve.ts), from the real files. Tokens there are ESTIMATED at
//       4 characters per token; the log mode gives the real counts.
//
// Prices per million tokens (claude-api skill, Dec 2026): cache write 1.25x input (5 min) / 2x (1 hour),
// cache read 0.1x input (0.05x on Opus 5.5).
import { readFileSync } from "node:fs";

const PRICE = {
  "claude-haiku-5-5": { in: 0.10, out: 0.50, read: 0.01 },
  "claude-opus-5-5": { in: 4.00, out: 20.00, read: 0.20 },
};
const BUDGET = 20;
const usd = (n) => `$${n.toFixed(n < 0.01 ? 5 : 3)}`;
// Writes are priced at the 1-hour rate when the full pack is used, else the 5-minute rate (route.ts systemFor).
const cost = (m, u, writeMult) => {
  const p = PRICE[m] || PRICE["claude-haiku-5-5"];
  return ((u.in || 0) * p.in + (u.cr || 0) * p.read + (u.cw || 0) * p.in * writeMult + (u.out || 0) * p.out) / 1e6;
};

if (process.argv.includes("--plan")) {
  const here = (f) => new URL(`../${f}`, import.meta.url);
  const pack = JSON.parse(readFileSync(here("lib/chat-knowledge.ts"), "utf8").match(/CHAT_KNOWLEDGE = ("(?:[^"\\]|\\.)*")/)[1]);
  const route = readFileSync(here("app/api/chat/route.ts"), "utf8");
  const rules = route.match(/const RULES_PROMPT = `([\s\S]*?)`;/)[1];
  const gate = route.match(/const GATE_PROMPT = `([\s\S]*?)`;/)[1];
  const { knowledgeFor, rank } = await import(here("lib/chat-retrieve.ts"));
  const Q = [
    "Is this a fit for a 20-person contractor?", "How does pricing work?", "What do you build with AI vs plain automation?",
    "Do I own the code and data at the end?", "What industries do you work with?", "Do you work with government contractors or public agencies?",
    "What is the Fit Check?", "What happens on a Straight Talk call?", "Can you help with certified payroll on prevailing wage jobs?",
    "How do you handle security, and where does our data live?", "Tell me about the Hot & Cold project.",
    "We use QuickBooks. Can your system work with it?", "How does an engagement run, step by step?",
  ];
  const tok = (chars) => Math.round(chars / 4);
  const fullTok = tok(rules.length + pack.length);
  const ex = Q.map((q) => knowledgeFor(pack, q).length);
  const exTok = tok(ex.reduce((a, b) => a + b, 0) / ex.length);
  const rulesTok = tok(rules.length), gateTok = tok(gate.length) + 60;
  console.log(`Measured sizes: rules ${rules.length} chars, full pack ${pack.length} chars, retrieval excerpt ${Math.min(...ex)}-${Math.max(...ex)} chars (mean ${Math.round(ex.reduce((a, b) => a + b, 0) / ex.length)}).`);
  console.log(`Estimated tokens (chars/4): full system ${fullTok}, retrieval system ${rulesTok + exTok} (rules ${rulesTok} + excerpt ${exTok}), gate ~${gateTok}.`);
  // Low traffic: 20 chats a day, 3 messages each, visitors far apart (the 1-hour cache is mostly cold
  // for each new chat), 120 output tokens per answer, history ~150 tokens per earlier turn.
  const chats = 20, msgs = 3, out = 120;
  const h = PRICE["claude-haiku-5-5"];
  const gateCost = (gateTok * h.in + 2 * h.out) / 1e6;
  const perChat = (mode) => {
    let c = 0;
    for (let i = 0; i < msgs; i++) {
      const hist = i * 2 * 150;
      if (mode === "full") c += i === 0 ? cost("claude-haiku-5-5", { cw: fullTok, in: hist + 30, out }, 2) : cost("claude-haiku-5-5", { cr: fullTok, in: hist + 30, out }, 2);
      else c += i === 0 ? cost("claude-haiku-5-5", { cw: rulesTok, in: exTok + hist + 30, out }, 1.25) : cost("claude-haiku-5-5", { cr: rulesTok, in: exTok + hist + 30, out }, 1.25);
      c += gateCost;
    }
    return c;
  };
  for (const mode of ["full", "retrieve"]) {
    const day = perChat(mode) * chats;
    console.log(`${mode.padEnd(8)}: ${usd(perChat(mode) / msgs)} per message, ${usd(day)} per day at ${chats} chats x ${msgs} messages, $${BUDGET} lasts ~${Math.round(BUDGET / day)} days (~${Math.round(BUDGET / (perChat(mode) / msgs))} answers).`);
  }
  console.log(`Gate share of a retrieval message: ${Math.round((100 * gateCost * msgs) / perChat("retrieve"))}%.`);
  console.log("\nTop passages per question (retrieval):");
  for (const q of Q) console.log(`  ${q.slice(0, 50).padEnd(50)} ${rank(pack, q).slice(0, 4).map((r) => r.title).join(" | ")}`);
  process.exit(0);
}

const text = readFileSync(0, "utf8");
const rows = [];
for (const m of text.matchAll(/\{[^{}]*"evt"\s*:\s*"site_chat"[^{}]*\}/g)) {
  try { rows.push(JSON.parse(m[0])); } catch { /* skip */ }
}
if (!rows.length) { console.log("No site_chat log lines found."); process.exit(0); }
const answered = rows.filter((r) => r.model || r.cached);
let total = 0, n = 0, cachedHits = 0;
const per = [];
for (const r of answered) {
  if (r.cached) { cachedHits++; per.push(0); continue; }
  const full = (r.cw || 0) > 20000; // the full pack is written at the 1-hour rate
  const c = cost(r.model, r, full ? 2 : 1.25) + cost("claude-haiku-5-5", { in: r.g_in, cr: r.g_cr, cw: r.g_cw, out: r.g_out }, 1.25);
  per.push(c); total += c; n++;
}
// Gate-only refusals cost a gate call too.
const gateOnly = rows.filter((r) => !r.model && r.g_in).reduce((s, r) => s + cost("claude-haiku-5-5", { in: r.g_in, out: r.g_out }, 1.25), 0);
per.sort((a, b) => a - b);
const all = total + gateOnly;
const mean = all / Math.max(1, answered.length);
console.log(`${rows.length} log lines, ${answered.length} answers (${cachedHits} from the answer cache, no model call), ${n} model answers.`);
console.log(`Spend in these logs: ${usd(all)} (gate-only refusals ${usd(gateOnly)}).`);
console.log(`Per answer: mean ${usd(mean)}, median ${usd(per[Math.floor(per.length / 2)] || 0)}, max ${usd(per[per.length - 1] || 0)}.`);
console.log(`Projected answers per $${BUDGET}: ~${mean > 0 ? Math.round(BUDGET / mean) : "unlimited"}.`);
