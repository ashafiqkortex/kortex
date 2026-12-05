import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import "../home-v2.css";
import "./security.css";
import { KX2 } from "@/components/v1/kx2";

// Security, hosting and data (buyer walks, 5 Dec 2026), for IT, security, procurement and public-sector reviewers.
// Claims rules for this page:
//  - Only what the site already shows or what is agreed in writing per engagement. No certification, authorization,
//    audit report or framework compliance is claimed for Kortex: frameworks are the client's requirements, mapped in design.
//  - Role checks on each server action, per-project revocable keys, own-servers option and model choice: industries/operations.
//  - Open model on controlled hardware: work/legal-case-vault (next version, tested on sample data).
//  - 149 s restore: home proof (timed drill on a system we built and run).
//  - Retention, export and what happens to copies at hand-off are agreed in the proposal; no default periods are promised.
export const metadata: Metadata = withShare({
  title: "Security, hosting and data | Kortex",
  description:
    "For IT, security, procurement and public-sector reviewers: where a Kortex system runs, who owns the code and data, how access and records work, and what is agreed in writing before work starts.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/security" },
});

const BLOCKS: { k: string; h: string; items: string[] }[] = [
  {
    k: "Where it runs",
    h: "Built into your environment.",
    items: [
      "The system is built into your environment: your cloud tenant or your own servers. Where it runs is set in the proposal.",
      "The AI model is chosen per project: a hosted model under terms you approve, or an open model run on hardware you control, so documents stay inside it.",
      "Backup and restore are part of the build. In a timed drill on a system we built and run, a whole server was restored from backup in 149 seconds.",
    ],
  },
  {
    k: "Who owns what",
    h: "The code and the data are yours, in writing.",
    items: [
      "Code, data and architecture belong to you, stated in the agreement. There is no per-seat license to renew.",
      "At hand-off you get the code, the documentation and the operating manual, so your team or another engineer can run it.",
      "Optional support after hand-off is scoped separately. It is not bundled in by default.",
    ],
  },
  {
    k: "Access and records",
    h: "Who can do what, and a record of what happened.",
    items: [
      "Access is set by role and checked by the server on each action.",
      "Each connection key is locked to one project, shown once, and can be replaced or revoked.",
      "AI answers show the document they came from, so a reviewer can check them.",
      "Steps that move money, change records or are hard to undo wait for the person your rules name, and actions are logged.",
    ],
  },
  {
    k: "Your data",
    h: "Agreed in writing before we start.",
    items: [
      "Where your data lives, and whether any model may learn from it.",
      "How long logs, source links and other records are kept, and how you export them.",
      "What happens to any copies or credentials we hold at hand-off, or if the engagement ends.",
      "Who on our side has access during the build, and when that access is removed.",
    ],
  },
];

const FRAMEWORKS = ["NIST SP 800-53", "NIST SP 800-171", "CJIS Security Policy", "SOC 2", "HIPAA", "Section 508", "WCAG 2.1 AA"];

export default function SecurityPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">Security, hosting and data</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>Security, hosting and data, in plain terms.</h1>
        <p className="lede" style={{ maxWidth: "60ch" }}>
          For IT, security, procurement and public-sector reviewers. Where a system we build runs, who owns it, how access and
          records work, and what is agreed in writing before any work starts.
        </p>
        <div className="sc-grid">
          {BLOCKS.map((b) => (
            <section className="sc-card" key={b.k} aria-labelledby={`sc-${b.k}`}>
              <p className="mono sc-k">{b.k}</p>
              <h2 id={`sc-${b.k}`}>{b.h}</h2>
              <ul className="check">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>

      <section className="dark2 sec">
        <div className="wrap sc-fw">
          <div>
            <p className="kx-eyebrow">The frameworks you operate under</p>
            <h2>Your requirements, mapped during design.</h2>
            <p className="sub">
              If your organization works under a security, privacy or accessibility framework, we map its requirements into the
              design, build inside your environment and to your controls, and the proposal says which controls the system
              addresses and how. These are requirements we design to, not certifications Kortex holds.
            </p>
            <p className="sub" style={{ marginTop: 14 }}>
              Bring your security questionnaire to the design phase. The answers go into the proposal, and accessibility is
              tested before hand-off when it applies.
            </p>
          </div>
          <ul className="sc-tags" aria-label="Examples of frameworks mapped as requirements">
            {FRAMEWORKS.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kx-eyebrow">See it in the work</p>
          <h2>Where these show up in systems we have built.</h2>
          <div className="sc-links">
            <Link href="/v1/work/legal-case-vault"><b>Evidence vault</b><span>Read-only, fingerprinted copies, passkey sign-in, and a log of each view and download.</span></Link>
            <Link href="/v1/work/finance-approvals"><b>Finance approvals</b><span>The record keeps what the approver saw; a requester can&rsquo;t approve their own request.</span></Link>
            <Link href="/v1/work/team-rooms"><b>Team rooms</b><span>Each answer runs with the asker&rsquo;s own access.</span></Link>
            <Link href="/v1/process"><b>Our process</b><span>The approval map, action log and monthly report you receive.</span></Link>
            <Link href="/v1/industries/public-sector"><b>Public sector</b><span>Government contractors and agencies: payroll, approvals and records.</span></Link>
          </div>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
            <a className="btn" href="mailto:hello@kortexconsulting.com?subject=Security%20review">Email your security questions</a>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
