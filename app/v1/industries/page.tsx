import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import "../home-v2.css";
import "./industries.css";
import { KX2 } from "@/components/v1/kx2";

// Industries hub (site v3, 3 Dec 2026; SITE_V3_PLAN.md). Each industry page = its pains, the
// business areas that solve them, the work that proves it, and scenarios labelled as sample data.
// Contractors are the first proof lane, not the whole company (MESSAGING_BRIEF.md §6).
export const metadata: Metadata = withShare({
  title: "Industries | Kortex",
  description:
    "How Kortex builds AI + Automation platforms for contractors, law firms, accounting firms, sales organizations, multi-location services businesses, public agencies and government contractors: the problems we hear, and the work behind the answer.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries" },
});

const INDUSTRIES: { href: string; name: string; line: string; pains: string[] }[] = [
  {
    href: "/v1/industries/contractors",
    name: "Contractors",
    line: "HVAC, plumbing, electrical, MEP, roofing and general contractors. Where our first client work lives.",
    pains: ["Every job typed into three systems", "Payroll and compliance found late", "Quotes that go quiet"],
  },
  {
    href: "/v1/industries/legal",
    name: "Law firms and legal teams",
    line: "Evidence, matters and client confidentiality, with sources a lawyer can check.",
    pains: ["Evidence spread across mailboxes and drives", "Staff pasting client data into personal AI", "Checking AI output takes longer than the work"],
  },
  {
    href: "/v1/industries/accounting",
    name: "Accounting firms",
    line: "Client documents, approvals and confidentiality between clients, at tax season and every month.",
    pains: ["Chasing missing client documents", "AI tools that fail on real files", "Approvals with no record of what was seen"],
  },
  {
    href: "/v1/industries/sales",
    name: "Sales organizations",
    line: "Deals, follow-ups and approvals without another system for reps to update.",
    pains: ["Reps updating several CRMs by hand", "Big deals going quiet unnoticed", "Discount approvals lost in email"],
  },
  {
    href: "/v1/industries/operations",
    name: "Business operations",
    line: "Multi-location and multi-team services businesses that need the same way of working everywhere.",
    pains: ["Know-how that leaves with people", "Changes that break things, with no undo", "Not knowing what AI costs, per task"],
  },
  {
    href: "/v1/industries/public-sector",
    name: "Public sector and government contractors",
    line: "Certified payroll, approvals on the record and document search that cites its source, built inside your own environment.",
    pains: ["Certified payroll rebuilt by hand each week", "Approvals nobody can show an auditor", "New tools stalled at the security review"],
  },
];

export default function IndustriesPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec ind-top">
        <p className="kx-eyebrow">Industries</p>
        <h1>Same way of working. Your industry&rsquo;s problems.</h1>
        <p className="lede">We build AI + Automation platforms around a company&rsquo;s own documents, systems and teams. Pick your industry to see the problems we hear most, the parts of the business that fix them, and the work that shows how.</p>
        <div className="ind-hub">
          {INDUSTRIES.map((x) => (
            <Link className="ind-card" href={x.href} key={x.href}>
              <h2>{x.name}</h2>
              <p>{x.line}</p>
              <ul>{x.pains.map((p) => <li key={p}>{p}</li>)}</ul>
              <span className="g">See how it looks for you →</span>
            </Link>
          ))}
        </div>
        <p className="sub" style={{ marginTop: 28 }}>Not on the list? Most of what we build is about how a business runs, not which business it is. <Link href={HOME.book} style={{ color: "var(--teal)" }}>Tell us about yours</Link>.</p>
      </div>
      <CtaBand />
    </div>
  );
}
