import Link from "next/link";

// Shared links for /v2. Pages not yet rebuilt in v2 point at their /v1 versions.
export const V2 = {
  home: "/v2",
  fitCheck: "/v2/fit-check",
  book: "/v1/contact",
  problems: "/v2#problems",
  decide: "/v2#decide",
  work: "/v1/case-studies/hot-and-cold",
  writing: "/v1/blog",
} as const;

function Mark() {
  return (
    <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true">
      <path d="M1 15 H13" stroke="#4A5C58" strokeWidth="2" />
      <path d="M13 15 L22 5 H29" stroke="#3CC8B4" strokeWidth="2" fill="none" />
      <circle cx="13" cy="15" r="7" fill="#3CC8B4" opacity=".18" />
      <circle cx="13" cy="15" r="3.4" fill="#E8EEEB" />
    </svg>
  );
}

const NAV = [
  { href: V2.problems, label: "Problems we fix" },
  { href: V2.decide, label: "How we decide" },
  { href: V2.work, label: "Our work" },
  { href: V2.writing, label: "Writing" },
];

export function V2Header() {
  return (
    <header className="kx2-header">
      <div className="wrap hdr">
        <Link className="logo" href={V2.home}><Mark />Kortex</Link>
        <nav className="navl" aria-label="Main">
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <Link className="btn" href={V2.book}>Book a Straight Talk</Link>
        <details className="menu">
          <summary aria-label="Open menu">MENU</summary>
          <div className="panel">
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <Link href={V2.fitCheck}>AI Fit Check</Link>
            <Link href={V2.book}>Book a Straight Talk call</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function V2Footer() {
  return (
    <footer className="kx2-footer ftr">
      <div className="wrap">
        <span style={{ marginRight: "auto" }}>Kortex Consulting</span>
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        <Link href={V2.fitCheck}>AI Fit Check</Link>
      </div>
    </footer>
  );
}

export function CtaBand() {
  return (
    <section className="cta" id="cta">
      <div className="wrap">
        <div style={{ flex: "1 1 480px", minWidth: 0 }}>
          <h2>Two minutes. Six questions.</h2>
          <p>You&rsquo;ll know where AI fits in your business, and where it doesn&rsquo;t.</p>
        </div>
        <div className="ctas">
          <Link className="btn inv" href={V2.fitCheck}>Take the AI Fit Check</Link>
          <Link className="btn" href={V2.book}>Book a Straight Talk call</Link>
        </div>
      </div>
    </section>
  );
}
