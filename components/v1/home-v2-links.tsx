import Link from "next/link";

// Links used by the new home page and the AI Fit Check (merged from /v2, 2 Dec 2026).
// One public offer: the free 30-minute Straight Talk call, plus the AI Fit Check.
export const HOME = {
  fitCheck: "/fit-check",
  book: "/contact",
  work: "/case-studies/hot-and-cold",
} as const;

/** The contact page with the message filled in (interactive plan, 6 Dec 2026). The visitor can edit it and still
 *  presses Send themselves. `from` names where it came from, shown above the message. */
export const contactWith = (from: string, msg: string) =>
  `${HOME.book}?${new URLSearchParams({ from, msg }).toString()}#request`;

export function CtaBand() {
  return (
    <section className="cta" id="cta">
      <div className="wrap">
        <div style={{ flex: "1 1 480px", minWidth: 0 }}>
          <h2>Two minutes. Eight questions.</h2>
          <p>You&rsquo;ll know where AI + Automation fits in your business, and where it doesn&rsquo;t.</p>
        </div>
        <div className="ctas">
          <Link className="btn inv" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          <Link className="btn" href={HOME.book}>Request a Straight Talk call</Link>
        </div>
      </div>
    </section>
  );
}
