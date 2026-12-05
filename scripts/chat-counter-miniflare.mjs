// Runs the real counter Worker (workers/chat-counter) locally in Miniflare: events in through record(), the
// digest preview's token rule, and one cron run whose email to Resend is caught locally (nothing leaves the
// machine; no Cloudflare account, no wrangler login).
//   node scripts/chat-counter-miniflare.mjs
//   MINIFLARE=/path/to/node_modules/miniflare/dist/src/index.js node scripts/chat-counter-miniflare.mjs
//     (when this checkout has no node_modules of its own)
import { fileURLToPath, pathToFileURL } from "node:url";

const { Miniflare } = await import(process.env.MINIFLARE ? pathToFileURL(process.env.MINIFLARE).href : "miniflare");
const dir = fileURLToPath(new URL("../workers/chat-counter/", import.meta.url));

let pass = 0, fail = 0;
const ok = (c, name) => { if (c) pass++; else { fail++; console.error(`FAIL ${name}`); } };

const sent = [];
const opts = {
  modules: true,
  modulesRoot: dir,
  modulesRules: [{ type: "ESModule", include: ["**/*.js"] }],
  scriptPath: `${dir}index.js`,
  compatibilityDate: "2026-05-24",
  durableObjects: { CHAT_COUNTER: "ChatCounter" },
  bindings: { RESEND_API_KEY: "test-key-not-real", DIGEST_PREVIEW_TOKEN: "preview-test-token", DIGEST_TO: "ashafiq@kortexconsulting.com", MONTHLY_BUDGET_USD: "20" },
  // Every outbound fetch (the Resend call) lands here instead of the internet.
  outboundService: async (req) => {
    sent.push({ url: req.url, auth: req.headers.get("Authorization"), body: await req.json() });
    return new Response(JSON.stringify({ id: "local-test" }), { status: 200, headers: { "Content-Type": "application/json" } });
  },
};
const mf = new Miniflare(opts);

try {
  const ns = await mf.getDurableObjectNamespace("CHAT_COUNTER");
  const stats = ns.get(ns.idFromName("stats"));
  const events = [
    { outcome: "answered", first: true, model: "claude-haiku-5-5", mode: "full", in: 900, cr: 34000, cw: 0, out: 110, g_in: 300, g_out: 2, topics: ["pricing"], text: "never stored" },
    { outcome: "cached", first: true, topics: ["what-we-build"] },
    { outcome: "rule_refused:injection", first: true },
    { outcome: "handover:global_ceiling", escalate: true },
    { outcome: "click:email" },
  ];
  for (const e of events) ok(await stats.record(e), `record ${e.outcome}`);
  ok((await stats.record({ outcome: "bad outcome!" })) === false, "malformed event refused");

  const today = new Date().toISOString().slice(0, 10);
  const [day] = await stats.days([today]);
  ok(day?.messages === 4 && day.chats === 3 && day.clicks.email === 1, `today's totals (got ${JSON.stringify(day && { m: day.messages, c: day.chats })})`);
  ok(!JSON.stringify(day).includes("never stored"), "no text stored");

  // Preview: 404 without or with a wrong token, the HTML with the right one.
  const url = `http://localhost/digest-preview?day=${today}`;
  ok((await mf.dispatchFetch(url)).status === 404, "preview without token: 404");
  ok((await mf.dispatchFetch(url, { headers: { Authorization: "Bearer wrong" } })).status === 404, "preview with wrong token: 404");
  const pv = await mf.dispatchFetch(url, { headers: { Authorization: "Bearer preview-test-token" } });
  const html = await pv.text();
  ok(pv.status === 200 && /questions? answered by AI/.test(html), "preview renders the digest");
  ok((await mf.dispatchFetch("http://localhost/anything")).status === 404, "every other path: 404");
  ok(sent.length === 0, "preview sends nothing");

  // Cron: run as if it were 12:00 UTC tomorrow, so "yesterday" is today.
  const worker = await mf.getWorker();
  const tomorrowNoon = Date.parse(`${today}T12:00:00Z`) + 86400_000;
  await worker.scheduled({ scheduledTime: new Date(tomorrowNoon), cron: "0 12 * * *" });
  ok(sent.length === 1, `cron sent one email (sent ${sent.length})`);
  const m = sent[0];
  ok(m?.url === "https://api.resend.com/emails" && m.auth === "Bearer test-key-not-real", "sent through Resend with the Worker's key");
  ok(m?.body.to?.[0] === "ashafiq@kortexconsulting.com" && m.body.from === "Kortex <hello@kortexconsulting.com>", "to the owner, from the site sender");
  ok(/3 chats, 1 AI answer/.test(m?.body.subject ?? ""), `subject (got ${m?.body.subject})`);
  ok(m?.body.text.includes("1  saved-answer hit") && m.body.html.startsWith("<!doctype html>"), "text and html bodies");

  // With no DIGEST_PREVIEW_TOKEN secret the preview does not exist, even with a token.
  const noToken = { ...opts.bindings };
  delete noToken.DIGEST_PREVIEW_TOKEN;
  await mf.setOptions({ ...opts, bindings: noToken });
  ok((await mf.dispatchFetch(url, { headers: { Authorization: "Bearer preview-test-token" } })).status === 404, "no token secret: preview 404");
} catch (err) {
  fail++;
  console.error("FAIL", err);
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
