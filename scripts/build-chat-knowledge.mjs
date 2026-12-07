// Builds lib/chat-knowledge.ts: the only facts the site chat assistant may answer from.
// Extracted from the page sources so it stays in sync with what the site says. No AI, no build needed.
// Run: node scripts/build-chat-knowledge.mjs   (commit the generated file; CI does not regenerate it)
//
// Rules applied while extracting:
//  - Code comments, imports, class names, links, styles and metadata flags are dropped; only visible copy is kept.
//  - Capability status codes are turned into the site's own label wording (components/v1/solution-area.tsx),
//    with "not yet released" left off: the assistant never volunteers release status (owner, 5 Dec 2026).
//  - The header block below is hand-written and holds only facts the site states (contact page, home, process).
import fs from "node:fs";

const PAGES = [
  ["Home", "components/v1/home-v2.tsx"],
  ["Common questions: cost, timing, IT, what falls on the client, day 400", "components/v1/answers.ts"],
  ["How an engagement runs (home page steps)", "components/v1/journey.tsx"],
  ["What we solve (overview)", "app/solutions/page.tsx"],
  ["Revenue and deals", "app/solutions/revenue/page.tsx"],
  ["Finance and approvals", "app/solutions/finance/page.tsx"],
  ["Legal and documents", "app/solutions/legal/page.tsx"],
  ["Team knowledge", "app/solutions/knowledge/page.tsx"],
  ["Customer support", "app/solutions/support/page.tsx"],
  ["Field and operations", "app/solutions/operations/page.tsx"],
  ["Who we build for (industries overview)", "app/industries/page.tsx"],
  ["Industry: contractors", "app/industries/contractors/page.tsx"],
  ["Industry: legal", "app/industries/legal/page.tsx"],
  ["Industry: accounting firms", "app/industries/accounting/page.tsx"],
  ["Industry: sales organizations", "app/industries/sales/page.tsx"],
  ["Industry: business operations", "app/industries/operations/page.tsx"],
  ["Industry: public sector and government contractors", "app/industries/public-sector/page.tsx"],
  ["Our work (overview)", "app/work/page.tsx"],
  ["Our process", "app/process/page.tsx"],
  ["Working with us: a path for each role (owners, COOs and CFOs, IT, security and risk leaders)", "app/how-we-work/page.tsx"],
  ["How we build: the four promises and where each practice stands", "app/how-we-build/page.tsx"],
  ["Security, hosting and data", "app/security/page.tsx"],
  ["AI + Automation Fit Check", "app/fit-check/page.tsx"],
  ["Contact and the Straight Talk call", "app/contact/page.tsx"],
  ["About", "app/about/page.tsx"],
];

// Status wording from components/v1/solution-area.tsx, minus release status.
const STATUS = {
  client: "In use at a client (Hot & Cold)",
  rolling: "Built at a client, rolling out now",
  matter: "Built and in use on a real legal matter, names withheld",
  tested: "Client work, name withheld: built and tested",
  running: "Client work, name withheld: in daily use",
  built: "Client work, name withheld: built and tested",
};

const ENT = { "&rsquo;": "’", "&lsquo;": "‘", "&ldquo;": "“", "&rdquo;": "”", "&amp;": "&", "&nbsp;": " ", "&mdash;": "—", "&ndash;": "–", "&middot;": "·", "&apos;": "'", "&quot;": '"', "&rarr;": "→", "&lt;": "<", "&gt;": ">" };
const decode = (s) => s.replace(/&[a-z]+;/g, (m) => ENT[m] ?? m).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\"/g, '"').replace(/\\'/g, "'");

function strip(src) {
  return src
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/([^:"'])\/\/ [^\n]*$/gm, "$1")
    .replace(/^import .*$/gm, "")
    .replace(/export const metadata[\s\S]*?\n};/m, "")
    .replace(/const jsonLd = \{[\s\S]*?\n};/m, "")
    .replace(/\b(className|href|src|style|key|id|rel|target|type|role|loading|width|height|sizes|alt|data-[a-z-]+|aria-hidden)=("[^"]*"|\{[^{}]*(\{[^{}]*\}[^{}]*)*\})/g, "");
}

const looksLikeCopy = (s) => {
  const t = s.trim();
  if (t.length < 3 || !/[A-Za-z]{2}/.test(t)) return false;
  if (/^[\/#.]|^https?:|\.(png|webp|jpg|svg|css)$/.test(t)) return false; // paths and files
  if (/^[a-z0-9-]+$/.test(t) && !t.includes(" ")) return false; // identifiers, css names
  if (/^(var\(|[0-9.]+(px|em|rem|%)|use client|nofollow|noindex)/.test(t)) return false;
  if (/[{};]|=>|\bconst\b|\breturn\b|\bfunction\b/.test(t)) return false;
  return true;
};

function extract(src) {
  const lines = [];
  let s = strip(src);
  // Capabilities with a status: one line each, status in the site's words.
  s = s.replace(/\{\s*name:\s*"([^"]+)",\s*what:\s*"([^"]+)",\s*st:\s*"(\w+)"\s*\}/g, (_, n, w, st) => {
    lines.push(`Built capability: ${decode(n)}. ${decode(w)} (Status: ${STATUS[st] ?? "built and tested"})`);
    return "";
  });
  const Q = '"((?:[^"\\\\\\n]|\\\\.)*)"';
  // How-we-build practices: one line each, with its status label in the page's own words (never upgraded).
  const PST = { use: "In use on systems we run", build: "In use in how we build and release", rule: "Our rule", wip: "Being built" };
  s = s.replace(new RegExp(`\\{\\s*text:\\s*${Q},\\s*st:\\s*\\[([^\\]]*)\\]\\s*\\}`, "g"), (_, t, st) => {
    const labels = [...st.matchAll(/"(\w+)"/g)].map((x) => PST[x[1]] ?? x[1]);
    lines.push(`${decode(t)} (Status: ${labels.join(" · ")})`);
    return "";
  });
  // Solution pains: one line per problem, with who does what.
  s = s.replace(new RegExp(`\\{\\s*h:\\s*${Q},\\s*ctx:\\s*${Q},\\s*auto:\\s*${Q},\\s*ai:\\s*${Q},\\s*you:\\s*${Q},?\\s*\\}`, "g"), (_, h, ctx, auto, ai, you) => {
    lines.push(`Problem: ${decode(h)} ${decode(ctx)} | Automation does: ${decode(auto)} | AI does: ${decode(ai)} | You stay in control: ${decode(you)}`);
    return "";
  });
  // "What we can build for you" lists (solution-area build: [...]).
  s = s.replace(/\bbuild:\s*\[([\s\S]*?)\n\s*\],/g, (_, body) => {
    for (const t of body.matchAll(new RegExp(`\\[\\s*${Q}\\s*,\\s*${Q}\\s*\\]`, "g"))) lines.push(`We can build for you: ${decode(t[1])}. ${decode(t[2])}`);
    return "";
  });
  // Tuples of strings (["19,547", "financial figures ...", "why"]) stay together on one line, so a number keeps its meaning.
  s = s.replace(/\[\s*("(?:[^"\\\n]|\\.)*"(?:\s*,\s*"(?:[^"\\\n]|\\.)*")+)\s*(?:,\s*\[[^\]]*\])?\s*,?\s*\]/g, (all, inner) => {
    const parts = [...inner.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)].map((x) => decode(x[1]).trim()).filter((t) => looksLikeCopy(t) || /^[$0-9][0-9,.]*\s?[a-zA-Z%]{0,3}$/.test(t));
    if (parts.length >= 2 && parts.join(" ").split(" ").length >= 4) { lines.push(parts.join(" · ")); return "[]"; }
    return all;
  });
  // Plain string literals and JSX text, in source order.
  const re = /"((?:[^"\\\n]|\\.)*)"|`([^`$]*)`|>([^<>{}]+)</g;
  let m;
  while ((m = re.exec(s))) {
    const raw = m[1] ?? m[2] ?? m[3];
    const t = decode(raw).replace(/\s+/g, " ").trim();
    if (looksLikeCopy(t)) lines.push(t);
  }
  // Drop one-word fragments and exact repeats.
  const seen = new Set();
  return lines.filter((l) => {
    if (l.split(" ").length < 3) return false;
    const k = l.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// Problem pages (app/solutions/*) are one DATA object passed to <SolutionArea>. The generic pass above loses them
// (the metadata strip runs to the DATA object's closing "};"), and a full extraction would be ~45k characters of
// screenshot captions and diagram labels. So each one is read as data and summarised compactly: what it solves,
// what we built with its status label, what we can build. Cost and timing are the shared answers already listed
// under "Common questions" (components/v1/cost-block.tsx renders the same COST and HOW_LONG), so they are not repeated.
const firstSentence = (s) => (s.match(/^.*?[.!?](?=\s|$)/) ?? [s])[0];
const LABEL_IDS = {
  OWN_SOFTWARE_LABEL: "Client work · name withheld. Built and tested.",
  NOT_RELEASED_LABEL: "Client work · name withheld. Built and tested.",
  CLIENT_HOT_COLD_LABEL: "Client work · Hot & Cold",
  FALLS_ON_US: ["What falls on us?", ""],
};
function solutionSummary(src, file) {
  const body = src.match(/const DATA: SolutionAreaProps = (\{[\s\S]*?\n\});/);
  if (!body) { console.error(`no DATA object in ${file}`); process.exit(1); }
  const extraJsx = (body[1].match(/\n  extra: \(([\s\S]*?)\n  \),/) ?? [])[1] ?? "";
  const objSrc = body[1].replace(/\n  extra: \([\s\S]*?\n  \),/, "").replace(/^\s*\/\/.*$/gm, "");
  const d = new Function(...Object.keys(LABEL_IDS), `return (${objSrc});`)(...Object.values(LABEL_IDS));
  const L = [];
  L.push(`${d.title} ${d.accent} ${d.lede}`);
  for (const p of d.pains) L.push(`Solves: ${p.h} Automation: ${firstSentence(p.auto)} AI: ${firstSentence(p.ai)} Control: ${firstSentence(p.you)}`);
  if (d.built) {
    const b = d.built;
    const status = b.status.split(/(?<=\.)\s+/).filter((x) => !/releas/i.test(x)).join(" "); // release status is not volunteered
    L.push(`What we built (${b.label}): ${b.title} ${b.steps.map((x) => x.t).join("; ")}. Status: ${status}`);
    for (const m of b.measured ?? []) L.push(`Figure: ${m.n} ${m.d} (${m.src.toLowerCase()})`);
    if (b.buildable?.length) L.push(`Also buildable on it: ${b.buildable.join("; ")}`);
  }
  for (const c of d.caps) L.push(`Built capability: ${c.name}. ${firstSentence(c.what)} (Status: ${STATUS[c.st] ?? "built and tested"})`);
  L.push(`We can build for you: ${d.build.map(([t]) => t).join("; ")}`);
  if (extraJsx) {
    // The page's own section (legal: confidentiality; support: the earned-autonomy ladder): heading, intro, step names, rules.
    const pick = (re) => [...extraJsx.matchAll(re)].map((x) => x[1].replace(/\s+/g, " ").trim());
    const steps = pick(/<b>([^<]+)<\/b>/g);
    L.push([...pick(/<h2>([^<]+)<\/h2>/g), ...pick(/<p className="sub">([^<]+)<\/p>/g), steps.length ? `Steps: ${steps.join(" → ")}.` : "", ...pick(/<li>([^<]+)<\/li>/g)].filter(Boolean).join(" "));
  }
  if (d.costExtra?.length) L.push(`Cost, timing and your part: as in Common questions, including "What falls on us?"`);
  return L.map((l) => decode(l).replace("documents never leave it", "documents stay inside it"));
}

const HEADER = `KORTEX CONSULTING: FACTS FOR THE SITE ASSISTANT
Kortex builds custom AI + Automation platforms around a company's own documents, systems and teams, for small business through enterprise. The client owns the code and data. Optional support after hand-off only if the client wants it.
Two free ways to start:
- AI + Automation Fit Check (/fit-check): free, about 2 minutes, pick a company size and answer eight questions; the result shows on screen, no email needed.
- Straight Talk call (request at /contact): free, 30 minutes, with the person who would build the system. The visitor leaves with the one fix worth doing first, whether or not they hire Kortex.
Pricing model: each build is quoted as a project fee after the design and proposal step, based on the actual scope. No per-seat rent and no subscription for the system you own. Optional ongoing support is scoped and priced separately, only if wanted. The site does not publish price figures.
Contact: email hello@kortexconsulting.com · phone (301) 889-8546 · request a call at /contact. Office: Bethesda, Maryland.
Status labels used on the site for our work: "Client work · Hot & Cold" (named with permission, in use), "Built and in use on a real legal matter, names withheld", and "Client work · name withheld. Built and tested on sample data." Screens shown on the site are real screens filled with sample data.
Figures on the home page are measurements of systems we built and run, names withheld, May to November 2026; they are not client savings. The one company-wide savings figure is: more than $500,000 saved for companies across Kortex engagements, through operational-efficiency improvements.`;

let out = HEADER + "\n";
let pages = 0;
for (const [title, file] of PAGES) {
  if (!fs.existsSync(file)) { console.error(`missing page source: ${file}`); process.exit(1); }
  const src = fs.readFileSync(file, "utf8");
  const lines = src.includes("<SolutionArea") ? solutionSummary(src, file) : extract(src);
  if (!lines.length) continue;
  pages++;
  out += `\n## ${title}\n` + lines.map((l) => `- ${l}`).join("\n") + "\n";
}

// Internal product names and the never-list from lib/clients.ts must not reach the assistant.
const FORBIDDEN = [/trueforecast/i, /\bmauji\b/i, /hotcoldcorporation/i, /app\.hotcold/i, /hotandcoldcorp/i, /our own software/i];
for (const re of FORBIDDEN) if (re.test(out)) { console.error(`forbidden text in knowledge pack: ${re}`); process.exit(1); }

// Release status is not something the assistant volunteers (owner, 5 Dec 2026); the site pages still carry it.
out = out.replace(/,? and most of these systems are not yet offered as a release/gi, "").replace(/,? not yet (released|in a release)/gi, "");
const ts = `// GENERATED by scripts/build-chat-knowledge.mjs from the page sources. Do not edit by hand:
// change the page, then run \`node scripts/build-chat-knowledge.mjs\` and commit both.
// The site chat assistant (app/api/chat/route.ts) answers only from this text.
export const CHAT_KNOWLEDGE = ${JSON.stringify(out)};
`;
fs.writeFileSync("lib/chat-knowledge.ts", ts);
console.log(`OK: ${pages} pages, ${out.length} characters, about ${Math.round(out.length / 4)} tokens -> lib/chat-knowledge.ts`);
