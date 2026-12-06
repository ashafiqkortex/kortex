// Post-deploy link check (live-ready walk S1, 5 Dec 2026; root move 6 Dec 2026). Crawls every page reachable
// from the home page on the given site and fails if any internal link answers with anything other than a
// direct 200: a 404, an error, or a redirect (an internal link should name the page's own address, and a
// leftover /v1 link would cost every visitor a redirect). Files (images, PDFs) must answer 200 too.
//   node scripts/check-links.mjs https://feat-v2-kortex.ashafiq.workers.dev
//   node scripts/check-links.mjs https://kortexconsulting.com
const BASE = (process.argv[2] || "https://kortexconsulting.com").replace(/\/$/, "");
const UA = { "User-Agent": "Mozilla/5.0 (kortex-link-check)" };
const isFile = (p) => /\.[a-z0-9]{2,5}$/i.test(p);
const seen = new Map(); // path -> "200" | "308 -> /x" | "404" ...
const from = new Map(); // path -> pages linking to it
const queue = ["/"];
const pages = new Set();

async function status(path) {
  if (seen.has(path)) return seen.get(path);
  const r = await fetch(BASE + path, { redirect: "manual", headers: UA });
  const s = r.status >= 300 && r.status < 400 ? `${r.status} -> ${r.headers.get("location")}` : String(r.status);
  seen.set(path, s);
  return s;
}

while (queue.length) {
  const page = queue.shift();
  if (pages.has(page)) continue;
  pages.add(page);
  const r = await fetch(BASE + page, { redirect: "manual", headers: UA });
  seen.set(page, r.status >= 300 && r.status < 400 ? `${r.status} -> ${r.headers.get("location")}` : String(r.status));
  if (r.status !== 200) continue;
  const html = await r.text();
  for (const m of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    let h = m[1].replace(/&amp;/g, "&");
    if (h.startsWith(BASE)) h = h.slice(BASE.length) || "/";
    if (h.startsWith("https://kortexconsulting.com")) h = h.slice("https://kortexconsulting.com".length) || "/";
    if (!h.startsWith("/") || h.startsWith("//")) continue;
    h = h.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
    if (!from.has(h)) from.set(h, new Set());
    from.get(h).add(page);
    if (!isFile(h) && !h.startsWith("/api/") && !pages.has(h)) queue.push(h);
  }
}

const bad = [];
for (const [h, srcs] of [...from].sort()) {
  const s = await status(h);
  if (s !== "200") bad.push(`${s} ${h}  <- ${[...srcs].slice(0, 4).join(", ")}${srcs.size > 4 ? ` +${srcs.size - 4}` : ""}`);
}
console.log(`${pages.size} pages crawled, ${from.size} distinct links, ${bad.length} bad`);
for (const b of bad) console.log("  " + b);
process.exit(bad.length ? 1 : 0);
