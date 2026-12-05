// Build guard (5 Dec 2026): every page under app/v1 must be listed in BUILT (components/v1/paths.ts).
// Otherwise menu and footer links built with v1() fall back to the old root path and 404
// (this happened to /industries/public-sector and /security on 5 Dec). Fails the build when one is missing.
import fs from "fs";
import path from "path";
const root = path.resolve("app/v1");
const src = fs.readFileSync("components/v1/paths.ts", "utf8");
const block = src.slice(src.indexOf("BUILT = new Set(["), src.indexOf("]);", src.indexOf("BUILT = new Set([")));
const built = new Set([...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]));
const missing = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!e.name.startsWith("[") && e.name !== "soon" && !e.name.startsWith("(") && !e.name.startsWith("_")) walk(p); continue; }
    if (e.name !== "page.tsx") continue;
    const route = "/" + path.relative(root, path.dirname(p)).split(path.sep).join("/");
    const r = route === "/" ? "/" : route.replace(/\/$/, "");
    if (!built.has(r) && !r.startsWith("/blog/")) missing.push(r);
  }
})(root);
if (missing.length) { console.error("ROUTES missing from BUILT in components/v1/paths.ts (links to them would 404):\n  " + missing.join("\n  ")); process.exit(1); }
console.log(`OK: ${built.size} built routes cover every /v1 page`);
