// Turns same-site /v1 paths in an "Ask Kortex" answer into link pieces (components/v1/chat-panel.tsx renders
// them as Next <Link>s). Plain functions, no imports, no HTML: the panel keeps rendering plain React text.
// Only paths that start "/v1/" and stand on their own become links; a path inside a word or a URL
// ("https://x.com/v1/a", "abc/v1/a") is left as text, and trailing punctuation stays outside the link.
//   node scripts/chat-guard-unit.mjs checks it.

export type ChatPiece = { text: string } | { href: string; label: string };

// "/v1/" then path characters; not preceded by a word, URL or path character; not followed by more path or word
// characters (so "/v1/FitCheck" is not cut short into a link).
const PATH_RE = /(?<![\w/.:@#?=&%+~-])\/v1\/[a-z0-9\-/]*(?![A-Za-z0-9_\-/])/g;

/** "/v1/contact/" -> "/v1/contact"; "/v1/" -> "/v1". */
export function pathKey(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/**
 * Splits an answer into text and link pieces. `names` maps a page path ("/v1/fit-check") to its friendly name
 * ("Fit Check"), or to a list whose first entry is that name and the rest other ways an answer may name the page.
 * An unknown /v1 path gets `fallback`. When the answer names the page right before the path in brackets ("the Fit Check (/v1/fit-check)"), the name itself becomes the link and the path is dropped.
 */
export function linkifyChat(text: string, names: Record<string, string | string[]>, fallback = "this page"): ChatPiece[] {
  const out: ChatPiece[] = [];
  let last = 0;
  const pushText = (t: string) => {
    if (!t) return;
    const prev = out[out.length - 1];
    if (prev && "text" in prev) prev.text += t; else out.push({ text: t });
  };
  for (const m of text.matchAll(PATH_RE)) {
    const start = m.index!;
    const raw = m[0].replace(/-+$/, ""); // a trailing dash is punctuation, not part of the path
    const end = start + raw.length;
    const href = pathKey(raw);
    const aliases = ([] as string[]).concat(names[href] ?? []);
    const known = aliases[0];
    const before = text.slice(last, start);
    // "Name (/v1/path)" or "Name (/v1/path, more words)": link the name the answer already wrote and drop the
    // path, so the visitor never reads the same page name twice.
    const closes = text[end] === ")", more = text.startsWith(", ", end);
    if (known && before.endsWith("(") && (closes || more)) {
      const lead = before.slice(0, -1).replace(/\s+$/, "");
      const name = [...aliases].sort((a, b) => b.length - a.length).find((a) => lead.toLowerCase().endsWith(a.toLowerCase()) && !/\w$/.test(lead.slice(0, lead.length - a.length)));
      const cut = name ? lead.length - name.length : -1;
      if (cut >= 0) {
        pushText(lead.slice(0, cut));
        out.push({ href, label: lead.slice(cut) });
        if (closes) last = end + 1;
        else { pushText(before.slice(lead.length)); last = end + 2; }
        continue;
      }
    }
    pushText(before);
    out.push({ href, label: known ?? fallback });
    last = end;
  }
  pushText(text.slice(last));
  return out;
}
