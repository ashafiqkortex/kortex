// Post-deploy link check (live-ready walk S1, 5 Dec 2026). Crawls every /v1 page reachable from /v1 on the
// given site and fails if any internal link leaves /v1 (a page link outside /v1 falls into the old design)
// or answers with anything other than 200 or a redirect that ends in 200. Files (images, PDFs) are checked
// for 200 but may live outside /v1.
//   node scripts/check-links.mjs https://feat-v2-kortex.ashafiq.workers.dev
//   node scripts/check-links.mjs https://kortexconsulting.com
const BASE = (process.argv[2] || "https://kortexconsulting.com").replace(/\/$/, "");
const UA = { "User-Agent": "Mozilla/5.0 (kortex-link-check)" };
const isFile = (p) => /\.[a-z0-9]{2,5}$/i.test(p);
const seen = new Map(); // path -> final status
const from = new Map(); // path -> pages linking to it
const queue = ["/v1"];
const pages = new Set();

async function status(path) {
  if (seen.has(path)) return seen.get(path);
  let url = BASE + path, code = 0;
  for (let hop = 0; hop < 5; hop++) {
    const r = await fetch(url, { redirect: "manual", headers: UA });
    code = r.status;
    if (code >= 300 && code < 400 && r.headers.get("location")) { url = new URL(r.headers.get("location"), url).toString(); continue; }
    break;
  }
  seen.set(path, code);
  return code;
}

while (queue.length) {
  const page = queue.shift();
  if (pages.has(page)) continue;
  pages.add(page);
  const r = await fetch(BASE + page, { headers: UA });
  seen.set(page, r.status);
  if (r.status !== 200) continue;
  const html = await r.text();
  for (const m of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    let h = m[1].replace(/&amp;/g, "&");
    if (h.startsWith(BASE)) h = h.slice(BASE.length) || "/";
    if (!h.startsWith("/") || h.startsWith("//")) continue;
    h = h.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
    if (!from.has(h)) from.set(h, new Set());
    from.get(h).add(page);
    if (h.startsWith("/v1") && !isFile(h) && !pages.has(h)) queue.push(h);
  }
}

const bad = [];
for (const [h, srcs] of [...from].sort()) {
  const code = await status(h);
  const leaves = !h.startsWith("/v1") && !isFile(h);
  if (leaves || code !== 200) bad.push(`${code}${leaves ? " LEAVES-/v1" : ""} ${h}  <- ${[...srcs].slice(0, 4).join(", ")}${srcs.size > 4 ? ` +${srcs.size - 4}` : ""}`);
}
console.log(`${pages.size} pages crawled, ${from.size} distinct links, ${bad.length} bad`);
for (const b of bad) console.log("  " + b);
process.exit(bad.length ? 1 : 0);
