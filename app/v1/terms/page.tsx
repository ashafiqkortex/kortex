import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import "../home-v2.css";
import "../privacy/legal.css";
import { KX2 } from "@/components/v1/kx2";

// Website terms of use (owner's yes, 5 Dec 2026). Covers the website only; engagements are governed by signed agreements.
export const metadata: Metadata = withShare({
  title: "Website terms | Kortex",
  description: "The terms for using the Kortex website: information not advice, sample data, AI answers on the site, and how engagements are agreed.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/terms" },
});

const UPDATED = "December 5, 2026";

const TERMS: [string, string][] = [
  ["Information, not advice", "This website describes how we work and what we have built. It is general information, not legal, financial, payroll, tax or compliance advice. The certified-payroll guide and the calculators are illustrations; check your own obligations with a qualified advisor."],
  ["Sample data and scenarios", "Screens and diagrams labeled “sample data” or “scenario” use made-up data. Client work is shown with permission, with names withheld where marked."],
  ["AI answers on the site", "Where the site generates an answer automatically, it can be wrong. Nothing it says is a quote, an offer or a commitment."],
  ["No engagement until signed", "A call, a message or a proposal doesn’t create a client relationship. Engagements are governed only by the signed proposal and agreement for that work."],
  ["Our content", "The text, design and images on this site belong to Kortex or are used with permission. You’re welcome to link to and quote it with credit; please don’t copy it wholesale."],
  ["Other websites", "Links to other websites are for convenience. We aren’t responsible for their content or their privacy practices."],
  ["No warranty, limited liability", "To the extent the law allows, the website is provided “as is”, without warranties, and Kortex isn’t liable for losses arising from its use."],
  ["Governing law", "These terms are governed by the laws of the State of Maryland."],
  ["Changes", "If these terms change, we update them here and change the date at the top."],
];

export default function TermsPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top lg">
        <p className="kx-eyebrow">Website terms · updated {UPDATED}</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>Terms for using this website.</h1>
        <p className="lede" style={{ maxWidth: "62ch" }}>
          Kortex Consulting, 6604 Millwood Rd, Bethesda, MD 20817. By using this website you agree to these terms. How we handle
          personal information is in the <Link href="/v1/privacy">privacy notice</Link>.
        </p>
        <ol className="lg-list">
          {TERMS.map(([h, t]) => <li key={h}><h2>{h}</h2><p>{t}</p></li>)}
        </ol>
        <p className="lg-foot">Questions: <a href="mailto:hello@kortexconsulting.com">hello@kortexconsulting.com</a></p>
      </div>
    </div>
  );
}
