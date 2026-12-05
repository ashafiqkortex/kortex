// Screenshots under public/work/ are kept as the original PNGs (the "open full size" link), and a
// WebP copy at display size is what the pages show (about a quarter of the bytes). Run after adding
// or replacing a screenshot: node scripts/make-work-webp.mjs  (needs cwebp: brew install webp).
// Writes public/work/**/<name>.webp and components/v1/work-shots.json (path -> webp, width, height).
// A PNG with no entry in the JSON is simply shown as the PNG, so a missed run never breaks a page.
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const MAX_W = 1200; // two-column gallery ~560 px wide on desktop, full width on phones at 3x
const out = {};
const pngSize = (f) => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
for (const dir of fs.readdirSync("public/work")) {
  const d = path.join("public/work", dir); if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith(".png")).sort()) {
    const src = path.join(d, f), dst = src.replace(/\.png$/, ".webp");
    const [w, h] = pngSize(src); const W = Math.min(w, MAX_W), H = Math.ceil((h * W) / w); // cwebp rounds the height up
    execFileSync("cwebp", ["-quiet", "-q", "85", "-m", "6", "-sharp_yuv", ...(W < w ? ["-resize", String(W), "0"] : []), src, "-o", dst]);
    out["/" + path.relative("public", src)] = { webp: "/" + path.relative("public", dst), w: W, h: H };
    console.log(`${src} ${fs.statSync(src).size} -> ${fs.statSync(dst).size} (${W}x${H})`);
  }
}
fs.writeFileSync("components/v1/work-shots.json", JSON.stringify(out, null, 1) + "\n");
