import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { CtaBand } from "@/components/v1/home-v2-links";
import { CLIENT_HOT_COLD_LABEL, OWN_SOFTWARE_LABEL, NOT_RELEASED_LABEL, STATUS } from "@/components/v1/labels";
import "../home-v2.css";
import "./work.css";
import { KX2 } from "@/components/v1/kx2";
import { shotImg } from "@/components/v1/work-shot";

// "Our work" proof shelf (3 Dec 2026; 6 Dec 2026: each system's own page merged into its "What we solve" page, at
// /solutions/<area>#built). The Hot & Cold story first, then one card per system: screen, area, title and its
// honest label, linking to where the story is told. Labels must match the #built sections.
export const metadata: Metadata = withShare({
  title: "Our Work | AI + Automation | Kortex",
  description:
    "Six systems Kortex has built, across field operations, legal evidence, team knowledge, deals, finance approvals and customer support, each labeled for status.",
  alternates: { canonical: "https://kortexconsulting.com/work" },
});

const CLIENT = CLIENT_HOT_COLD_LABEL;
const LEGAL = "Built and in use on a real legal matter. Names and data withheld.";
const OWN = OWN_SOFTWARE_LABEL;

const WORK: { area: string; title: string; label: string; href: string; shot?: string }[] = [
  { area: "Field & operations", title: "Each job typed once, from the ticket to the invoice", label: CLIENT, href: "/solutions/operations#built", shot: "/work/field-operations/01_service_calls.png" },
  { area: "Legal & documents", title: "A secure evidence vault for a legal dispute", label: LEGAL, href: "/solutions/legal#built", shot: "/work/legal-case-vault/02_overview.png" },
  { area: "Team knowledge", title: "Everyone decides from the same facts", label: OWN, href: "/solutions/knowledge#built", shot: "/work/team-rooms/01_team_space.png" },
  { area: "Revenue & deals", title: "What your pipeline really says", label: OWN, href: "/solutions/revenue#built", shot: "/work/deal-truth/01_pipeline_verdict.png" },
  { area: "Finance & approvals", title: "See the document behind the number", label: OWN, href: "/solutions/finance#built", shot: "/work/finance-approvals/02_approval_packet.png" },
  { area: "Customer support", title: "The fix is prepared, a person decides", label: NOT_RELEASED_LABEL, href: "/solutions/support#built", shot: "/work/support-loop/01_permission_ask.png" },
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
        <Link className="wk-lead" href="/case-studies/hot-and-cold">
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
          <Link className="btn solid" href="/contact">Request a Straight Talk call</Link>
          <Link className="btn" href="/fit-check">Take the AI + Automation Fit Check</Link>
        </div>
      </div>
      <CtaBand />
    </div>
  );
}
