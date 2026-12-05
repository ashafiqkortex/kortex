import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { CtaBand } from "@/components/v1/home-v2-links";
import { CLIENT_HOT_COLD_LABEL, OWN_SOFTWARE_LABEL, NOT_RELEASED_LABEL, STATUS } from "@/components/v1/labels";
import "../home-v2.css";
import "./work.css";
import { KX2 } from "@/components/v1/kx2";
import { shotImg } from "@/components/v1/work-shot";

// "Our work" hub (3 Dec 2026, SITE_V3_PLAN.md). Six pieces grouped by business area. Each card
// carries its honest label: one client (Hot & Cold), one built for a real legal matter with
// names withheld, four built and tested in our own software. Labels must match the work pages.
export const metadata: Metadata = withShare({
  title: "Our Work | AI + Automation | Kortex",
  description:
    "Six systems Kortex has built, across field operations, legal evidence, team knowledge, deals, finance approvals and customer support, each labeled for status.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work" },
});

const CLIENT = CLIENT_HOT_COLD_LABEL;
const LEGAL = "Built and in use on a real legal matter. Names and data withheld.";
const OWN = OWN_SOFTWARE_LABEL;

// isQuote (default false): only a verbatim quote gets quote marks; paraphrased friction is a plain statement.
const WORK: { area: string; title: string; friction: string; isQuote?: boolean; label: string; href: string; shot?: string }[] = [
  { area: "Field & operations", title: "Each job typed once, from the ticket to the invoice", friction: "We were running a multimillion dollar business on spreadsheets, which is insane.", isQuote: true, label: CLIENT, href: "/v1/work/field-operations", shot: "/work/field-operations/01_service_calls.png" },
  { area: "Legal & documents", title: "A secure evidence vault for a legal dispute", friction: "Our dispute evidence is spread across several people's mailboxes and drives, in two languages.", label: LEGAL, href: "/v1/work/legal-case-vault", shot: "/work/legal-case-vault/02_overview.png" },
  { area: "Team knowledge", title: "Everyone decides from the same facts", friction: "Sales, finance and delivery each have half the picture.", label: OWN, href: "/v1/work/team-rooms", shot: "/work/team-rooms/01_team_space.png" },
  { area: "Revenue & deals", title: "What your pipeline really says", friction: "The CRM is either empty or wrong. Reps don't update it.", label: OWN, href: "/v1/work/deal-truth", shot: "/work/deal-truth/01_pipeline_verdict.png" },
  { area: "Finance & approvals", title: "See the document behind the number", friction: "Approvals happen in email, so nobody can prove what the approver actually looked at.", label: OWN, href: "/v1/work/finance-approvals", shot: "/work/finance-approvals/02_approval_packet.png" },
  { area: "Customer support", title: "The fix is prepared, a person decides", friction: "Support tickets wait for a person to reproduce the problem.", label: NOT_RELEASED_LABEL, href: "/v1/work/support-loop", shot: "/work/support-loop/01_permission_ask.png" },
];

export default function WorkHub() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">Our work</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>Friction we removed, across the business.</h1>
        <p className="lede" style={{ maxWidth: "60ch" }}>
          Six systems we have built, grouped by the part of the business they serve. Each one says plainly what it is:
          whose work it is (the client named only where they approved it, otherwise withheld) and how far it has gone.
        </p>
        <Link className="wk-lead" href="/v1/case-studies/hot-and-cold">
          <span className="wk-area">Client story</span>
          <h2>Hot &amp; Cold ran the office on spreadsheets. Now each job is typed once.</h2>
          <span className="g">Read the Hot &amp; Cold story →</span>
        </Link>
        <div className="wk-hub">
          {WORK.map((w) => (
            <Link className="wk-card" key={w.href} href={w.href}>
              {w.shot && (
                <span className="wk-thumb" aria-hidden="true">
                  <span className="wk-shot-bar"><i /><i /><i /><span>Real screen · sample data</span></span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shotImg(w.shot).src} alt="" loading="lazy" />
                </span>
              )}
              <span className="wk-area">{w.area}</span>
              <h3>{w.title}</h3>
              <p className="wk-f">{w.isQuote ? <>&ldquo;{w.friction}&rdquo;</> : w.friction}</p>
              <span className="wk-cl">{w.label}</span>
              <span className="g">See how it works →</span>
            </Link>
          ))}
        </div>
        <section className="wk-labels" aria-labelledby="wk-labels-h">
          <h2 id="wk-labels-h">How we label our work</h2>
          <dl>
            {Object.values(STATUS).map((s) => (
              <div key={s.name}><dt>{s.name}</dt><dd>{s.def}</dd></div>
            ))}
          </dl>
          <p>Where a client approved it, we name them. Otherwise the name is withheld.</p>
        </section>
        <div className="ctas" style={{ marginTop: 32 }}>
          <Link className="btn solid" href="/v1/contact">Request a Straight Talk call</Link>
          <Link className="btn" href="/v1/fit-check">Take the AI + Automation Fit Check</Link>
        </div>
      </div>
      <CtaBand />
    </div>
  );
}
