// Fails (exit 1) when the site names, shows or links a client beyond its approval record in lib/clients.ts.
// No AI, no build needed: reads the source files. Run: node scripts/check-client-approvals.mjs
import fs from "node:fs"; import path from "node:path";
const src = fs.readFileSync("lib/clients.ts", "utf8");
const blocks = [...src.matchAll(/\{\s*name: "([^"]+)",[\s\S]*?approved: \{([^}]*)\}[\s\S]*?never: \[([^\]]*)\][\s\S]*?screenFolders: \[([^\]]*)\]/g)];
if (!blocks.length) { console.error("no clients parsed from lib/clients.ts"); process.exit(2); }
const files = []; const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
  if (e.isDirectory()) { if (!["node_modules", ".next", ".open-next"].includes(e.name)) walk(p); } else if (/\.(tsx?|css|md|json|txt|html)$/.test(e.name)) files.push(p); } };
["app", "components", "lib", "public"].forEach(d => fs.existsSync(d) && walk(d));
let bad = 0;
for (const [, name, appr, never, folders] of blocks) {
  const ok = k => new RegExp(k + ":\\s*true").test(appr);
  const nev = [...never.matchAll(/"([^"]+)"/g)].map(m => m[1]);
  const names = [name, name.replace("&", "&amp;")];
  for (const f of files) {
    if (f === path.join("lib", "clients.ts")) continue;
    const t = fs.readFileSync(f, "utf8").toLowerCase();
    for (const n of nev) if (t.includes(n.toLowerCase())) { console.log(`NEVER  ${f}: "${n}"`); bad++; }
    if (!ok("name") && names.some(n => t.includes(n.toLowerCase()))) { console.log(`NAME NOT APPROVED  ${f}: "${name}"`); bad++; }
  }
  if (!ok("screens")) for (const m of folders.matchAll(/"([^"]+)"/g)) { const d = path.join("public", m[1]);
    if (fs.existsSync(d) && fs.readdirSync(d).length) { console.log(`SCREENS NOT APPROVED  ${d}`); bad++; } }
}
// Owner rule (Asim, 4 Dec 2026): never present our work as "our own software" or "not client results"; it reads as
// if we had one customer. Work is client work, named where approved, otherwise "name withheld". Code comments are skipped.
const BANNED = [/our own software/i, /not client results?/i, /not a client engagement/i, /systems we (built and )?run ourselves/i, /in-house build/i];
for (const f of files) {
  if (!/\.(tsx?|md|json|txt|html)$/.test(f)) continue;
  fs.readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    const s = line.trim(); if (s.startsWith("//") || s.startsWith("/*") || s.startsWith("*")) return;
    for (const re of BANNED) if (re.test(line)) { console.log(`WORDING  ${f}:${i + 1}: ${re}`); bad++; }
  });
}
console.log(bad ? `FAIL: ${bad} problem(s)` : `OK: ${blocks.length} client record(s), ${files.length} files checked`);
process.exit(bad ? 1 : 0);
