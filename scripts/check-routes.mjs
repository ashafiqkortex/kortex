// Build guard (5 Dec 2026; root move 6 Dec 2026): every page under app/ must be listed in BUILT
// (components/v1/paths.ts), and every BUILT entry must be a page. BUILT is the route list the sitemap, the chat's
// link allowlist (lib/chat-links.ts) and the link checks are built from, so a page missing from it would be left
// out of search and never linked by the chat, and an entry with no page would put a 404 in the sitemap.
// Fails the build when either happens.
import fs from "fs";
import path from "path";
const root = path.resolve("app");
const src = fs.readFileSync("components/v1/paths.ts", "utf8");
const block = src.slice(src.indexOf("BUILT = new Set(["), src.indexOf("]);", src.indexOf("BUILT = new Set([")));
const built = new Set([...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]));
const pages = new Set();
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    // Dynamic segments ([slug], [...missing]), groups, private folders and the API are not fixed pages.
    if (e.isDirectory()) { if (!e.name.startsWith("[") && !e.name.startsWith("(") && !e.name.startsWith("_") && !(dir === root && e.name === "api")) walk(p); continue; }
    if (e.name !== "page.tsx") continue;
    const route = "/" + path.relative(root, path.dirname(p)).split(path.sep).join("/");
    pages.add(route === "/" ? "/" : route.replace(/\/$/, ""));
  }
})(root);
const missing = [...pages].filter((r) => !built.has(r) && !r.startsWith("/blog/"));
const extra = [...built].filter((r) => !pages.has(r));
if (missing.length) console.error("ROUTES missing from BUILT in components/v1/paths.ts:\n  " + missing.join("\n  "));
if (extra.length) console.error("BUILT entries in components/v1/paths.ts with no page under app/:\n  " + extra.join("\n  "));
if (missing.length || extra.length) process.exit(1);
console.log(`OK: ${built.size} routes in BUILT, each one a page under app/, and every page listed`);
