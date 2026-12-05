import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import "../home-v2.css";
import "./solutions.css";
import { KX2 } from "@/components/v1/kx2";

// "What we solve" hub (SITE_V3_PLAN.md, 3 Dec 2026). Problems first: a buyer arrives with a pain,
// picks the area it lives in, then sees how we solve it. Pain lines follow MESSAGING_BRIEF.md §2
// and SYNTHESIS.md §1; they are written as the buyer would say them, not presented as quotes.
export const metadata: Metadata = withShare({
  title: "What we solve | Kortex",
  description:
    "The problems Kortex solves with AI + Automation, by area of the business: revenue and deals, finance and approvals, legal documents, team knowledge, customer support, and field operations.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/solutions" },
});

const AREAS: { href: string; k: string; h: string; pain: string; what: string }[] = [
  {
    href: "/v1/solutions/revenue",
    k: "Revenue & deals",
    h: "Know which deals are real, and keep deals from going quiet.",
    pain: "The CRM is empty or wrong, and big deals go quiet until quarter end.",
    what: "Deal records filled from real email, follow-ups that get chased, quotes that respect your margin.",
  },
  {
    href: "/v1/solutions/finance",
    k: "Finance & approvals",
    h: "See the document behind the number, and prove what the approver saw.",
    pain: "Gaps show up at month end, and approvals happen in email.",
    what: "A read-only financial view tied to source documents, approval packets, receivables you can act on.",
  },
  {
    href: "/v1/solutions/legal",
    k: "Legal & documents",
    h: "Find the evidence in seconds, and know who has seen it.",
    pain: "Our evidence and contracts are spread across mailboxes and drives.",
    what: "Case documents copied read-only and searchable, contract answers with the clause, access you control.",
  },
  {
    href: "/v1/solutions/knowledge",
    k: "Team knowledge",
    h: "Everyone works from the same facts, and each answer shows its source.",
    pain: "Sales, finance and delivery each have half the picture.",
    what: "Shared rooms that respect who may see what, company memory that keeps the reason for each decision.",
  },
  {
    href: "/v1/solutions/support",
    k: "Customer support",
    h: "Support that prepares the fix, then comes back to you for the decision.",
    pain: "Customers ask the same questions all day, and tickets wait for someone to reproduce the problem.",
    what: "Replies and fixes prepared ahead of a person, with autonomy earned one kind of work at a time.",
  },
  {
    href: "/v1/solutions/operations",
    k: "Field & operations",
    h: "Each job typed once, from the field to the invoice.",
    pain: "Every job gets typed three times, and work waits on one person.",
    what: "Field tickets, payroll rules and invoicing on one record, and hand-offs that don't stall.",
  },
];

export default function SolutionsHubPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">What we solve</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>Start with what hurts. We&rsquo;ll show you how we fix it.</h1>
        <p className="lede">Pick the part of your business where the work gets stuck. Each page shows the problem in plain words, what we build for it, and what is already working in software we built.</p>
        <p className="sub">Automation where it works. AI where it earns its place. You where it matters.</p>
        <div className="sol-hub">
          {AREAS.map((a) => (
            <Link className="sol-card" href={a.href} key={a.href}>
              <span className="k">{a.k}</span>
              <p className="pain">{a.pain}</p>
              <h3>{a.h}</h3>
              <p>{a.what}</p>
              <span className="go">See how we solve it →</span>
            </Link>
          ))}
        </div>
      </div>
      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">Agents, chat, calls, AI search</p>
          <h2>The parts come after the problem.</h2>
          <p className="sub">AI agents, customer service, call answering, sales follow-up and showing up in AI search are pieces we build inside these solutions, when they earn their place. Each area page links to how that part is built.</p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
            <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
