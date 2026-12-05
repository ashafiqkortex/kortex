// Picks the parts of the knowledge pack (lib/chat-knowledge.ts) that a question needs, so each answer reads
// about 3K tokens instead of the whole ~34K-token pack. No model call: Okapi BM25 (the standard ranking
// function behind Lucene/Elasticsearch), hand-rolled because the whole thing is ~60 lines and a library would add
// bundle weight to the Worker for no gain. Pure function of the pack text, so scripts can run it too.
//
// What the answer model always gets: the pack's header (offer, pricing model, contact, status labels, the one
// company-wide figure) and the list of every page title, so it knows what exists and hands over instead of
// guessing. Then the best-matching passages, up to MAX_PASSAGES / MAX_CHARS.

const MAX_PASSAGES = 4;
const MAX_CHARS = 9000;
const PASSAGE_CHARS = 2400;
const K1 = 1.2, B = 0.75;
const TITLE_BOOST = 3;

const STOP = new Set(("a an and are as at be but by can could do does did for from has have how i if in into is it its " +
  "me my no not of on or our so than that the their them then there these they this to us was we what when where " +
  "which who why will with would you your yours about any also get just more much some tell".split(" ")));

const terms = (t: string) =>
  (t.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").match(/[a-z0-9]+/g) || [])
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (w.length > 4 ? w.replace(/(ing|ers|er|es|s)$/, "") : w)); // light stemming

type Passage = { title: string; text: string; tf: Map<string, number>; len: number };
type Index = { header: string; titles: string[]; passages: Passage[]; df: Map<string, number>; avgLen: number };

let cached: { source: string; index: Index } | null = null;

function build(pack: string): Index {
  const [header, ...sections] = pack.split(/\n(?=## )/);
  const passages: Passage[] = [];
  const titles: string[] = [];
  for (const sec of sections) {
    const nl = sec.indexOf("\n");
    const title = sec.slice(3, nl < 0 ? undefined : nl).trim();
    titles.push(title);
    const body = nl < 0 ? "" : sec.slice(nl + 1);
    // Split long sections on line breaks into passages of about PASSAGE_CHARS.
    let buf = "", part = 0;
    const flush = () => {
      if (!buf.trim()) return;
      part++;
      const words = [...Array(TITLE_BOOST).fill(title), buf].join("\n");
      const tf = new Map<string, number>();
      const ws = terms(words);
      for (const w of ws) tf.set(w, (tf.get(w) ?? 0) + 1);
      passages.push({ title: part > 1 ? `${title} (continued)` : title, text: buf.trim(), tf, len: ws.length });
      buf = "";
    };
    for (const line of body.split("\n")) {
      if (buf.length + line.length > PASSAGE_CHARS && buf) flush();
      buf += line + "\n";
    }
    flush();
  }
  const df = new Map<string, number>();
  for (const p of passages) for (const w of p.tf.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const avgLen = passages.reduce((s, p) => s + p.len, 0) / Math.max(1, passages.length);
  return { header: header.trim(), titles, passages, df, avgLen };
}

function index(pack: string): Index {
  if (!cached || cached.source !== pack) cached = { source: pack, index: build(pack) };
  return cached.index;
}

function scoreAll(ix: Index, query: string): { p: Passage; score: number }[] {
  const q = [...new Set(terms(query))];
  const N = ix.passages.length;
  return ix.passages
    .map((p) => {
      let score = 0;
      for (const w of q) {
        const f = p.tf.get(w);
        if (!f) continue;
        const n = ix.df.get(w) ?? 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        score += idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * (p.len / ix.avgLen)));
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

/** Ranked passages for a query (BM25). For scripts/chat-cost.mjs. */
export function rank(pack: string, query: string): { title: string; score: number; chars: number }[] {
  return scoreAll(index(pack), query).map(({ p, score }) => ({ title: p.title, score, chars: p.text.length }));
}

/**
 * The knowledge the answer model sees for this question: header + page list + best passages.
 * `query` should be the new question plus the previous visitor turn, so short follow-ups ("and the monthly
 * fee?") still find their topic.
 */
export function knowledgeFor(pack: string, query: string): { text: string; sections: string[] } {
  const ix = index(pack);
  const scored = scoreAll(ix, query);
  const picked: Passage[] = [];
  let chars = 0;
  for (const { p } of scored) {
    if (picked.length >= MAX_PASSAGES) break;
    if (chars + p.text.length > MAX_CHARS) continue;
    picked.push(p);
    chars += p.text.length;
  }
  const parts = [
    ix.header,
    `Pages on the site (only the excerpts below are given here; for anything else, hand over): ${ix.titles.join("; ")}.`,
    ...picked.map((p) => `## ${p.title}\n${p.text}`),
  ];
  // Section ids for the chat events (lib/chat-events.ts): the page title as a slug, once per page.
  const sections = [...new Set(picked.map((p) => sectionId(p.title)))];
  return { text: parts.join("\n\n"), sections };
}

export const sectionId = (title: string) =>
  title.replace(/\s*\(continued\)$/, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The page(s) a question is about, for the owner's daily digest (top topics). Used in every knowledge mode. */
export function topicsFor(pack: string, query: string, n = 2): string[] {
  const out: string[] = [];
  for (const { p } of scoreAll(index(pack), query)) {
    const id = sectionId(p.title);
    if (!out.includes(id)) out.push(id);
    if (out.length >= n) break;
  }
  return out;
}
