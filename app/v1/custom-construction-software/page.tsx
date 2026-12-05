import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { Arrow, Check } from "@/components/v1/icons";
import { v1 } from "@/components/v1/paths";
import { FitReviewForm } from "./fit-review-form";
import "./construction.css";

// Custom construction software: AI + Automation built around one company's
// project, office and financial workflow, owned by the company.
// Standing rules, do not undo:
//  - Owner rule (3 Dec 2026): never name a competitor or any vendor's product
//    as a comparison. The contrast is "rented, one-size software" vs "built
//    around you", in general terms only.
//  - The message: custom means what matters to you, not features you pay for
//    and never use; the system evolves with you, finds gaps and friction
//    (automatically and through feedback) and retires what goes unused, so
//    AI, automation and hosting cost stays tied to what you actually use.
//  - Kortex does not replace drawings, BIM coordination, RFIs or submittals;
//    project platforms that handle those well should stay.
//  - Never claim Kortex is cheaper. No invented numbers, no absolutes.
//  - Do not visually preselect Kortex. The three paths get equal dignity.
//  - No proof section until a real, client-approved story exists; the
//    mechanical-contractor build must not stand in as proof here.
//  - Brief (MESSAGING_BRIEF.md, 3 Dec 2026): Kortex is not a SaaS product. It
//    builds custom AI + Automation platforms the client owns. The offer is the
//    Straight Talk call; the AI + Automation Fit Check is the only other offer.

const SITE = "https://kortexconsulting.com";

export const metadata: Metadata = withShare({
  title: "Custom Construction Software for Contractors | Built Around You, Owned by You",
  description:
    "Construction software built around the workflow your project platform does not cover, owned by your company. Only what matters to you, changed as you change, with unused parts retired so running cost follows real use.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/custom-construction-software` },
});

const MATRIX: [string, string, string][] = [
  ["Starting point", "A fixed product, with the company's process adapted to fit it", "One company workflow important enough to improve or own"],
  ["What you pay for", "Products and tiers, often carrying features nobody on the team uses", "Only the workflows, views and connections agreed for the build"],
  ["Workflow fit", "Configure tools and templates within the product, and work around the rest", "Design the system around the operation, then test it with real users"],
  ["Change over time", "Releases follow the vendor's roadmap for all of its customers", "Changes follow your priorities. Gaps and friction are found from use and from your team's feedback"],
  ["What goes unused", "Usually stays in the package, and in the price", "Retired when it stops earning its place, so it stops costing you to run"],
  ["Running cost", "Tied to products, volume or seats", "Tied to what you actually use: the AI, automation and hosting the work needs"],
  ["Control", "You rent access to someone else's software", "Built to be owned by your company: code and data are yours; exact account, hosting and termination terms are agreed in writing"],
];

const PLATFORM_HANDLES = [
  "Drawings",
  "RFIs",
  "Submittals",
  "Core project records",
  "External project collaboration",
];

const INVESTIGATE = [
  "What remains in spreadsheets?",
  "Which approval remains in email?",
  "Which exception depends on one person?",
  "What must accounting reconstruct?",
  "What reaches leadership too late?",
];

const KEEP_FITS = [
  "Your project platform already handles drawings, RFIs, submittals and collaboration well.",
  "The important workflows fit the tools you have.",
  "The remaining manual work is small and does not cost real time or money.",
  "You prefer not to fund and govern a system of your own.",
];

const KORTEX_FITS = [
  "One important process still depends on spreadsheets, inboxes or individual memory.",
  "The handoff crosses project, office, compliance or financial roles in a company-specific way.",
  "You pay for features nobody uses while the work that matters still happens by hand.",
  "The workflow affects margin, cash, payment or dependence on a few people.",
];

const AUDIT_ASKS = [
  "Where is information copied into a spreadsheet?",
  "Which approval still happens in email or a meeting?",
  "What does the office reconstruct before payment or billing?",
  "Which important signal reaches leadership too late?",
];

/* Diagnostic path: five roles/systems with the manual breaks between them. */
const AUDIT_PATH: [string, string | null][] = [
  ["Project event", "Re-keyed information"],
  ["PM review", "Email approval"],
  ["Office check", "Spreadsheet check"],
  ["Accounting action", "Individual follow-up"],
  ["Leadership visibility", null],
];

const RENTED_COSTS = [
  "Current annual quote and the products or volume it is based on",
  "Implementation, migration, configuration and training",
  "Integrations, specialist help and internal administration",
  "Features you pay for and never use",
  "Other systems or manual work that will remain",
];

const KORTEX_COSTS = [
  "Mapping, design, build and testing",
  "Data migration and verified connections",
  "AI, automation and hosting, tied to actual use",
  "Future changes, support if you want it, and process-owner time",
];

const EFFECTS = [
  "Which option removes more repeated work?",
  "Which one will people actually use?",
  "Which one makes important exceptions visible sooner?",
];

const OUTCOMES = [
  "Keep what you have; it already fits.",
  "Adjust or connect what you have.",
  "Keep your project platform and add one custom AI + Automation layer you own.",
  "Build a separate company-owned workflow.",
];

const FAQS: { q: string; a: React.ReactNode; jsonA: string | null }[] = [
  {
    q: "Does Kortex replace our project-management platform?",
    a: "Not in the usual sense. Kortex does not replace core construction-management functions such as drawings, BIM coordination, RFIs or submittals. Kortex is not a software product: it builds custom AI + Automation, owned by your company, where standard software does not fit cleanly or where information still has to move between people and systems by hand.",
    jsonA: "Not in the usual sense. Kortex does not replace core construction-management functions such as drawings, BIM coordination, RFIs or submittals. Kortex is not a software product: it builds custom AI + Automation, owned by your company, where standard software does not fit cleanly or where information still has to move between people and systems by hand.",
  },
  {
    q: "What does “custom” actually mean here?",
    a: "It means the system does what matters to your business and nothing you are charged for and never use. We follow one real workflow first, then build only the pieces that remove real work.",
    jsonA: "It means the system does what matters to your business and nothing you are charged for and never use. We follow one real workflow first, then build only the pieces that remove real work.",
  },
  {
    q: "What happens after it is built?",
    a: "The system keeps changing with you. Gaps and friction are found from how it is used and from your team's feedback, then fixed. Parts that go unused or stale are retired, so AI, automation and hosting cost stays tied to what you actually use.",
    jsonA: "The system keeps changing with you. Gaps and friction are found from how it is used and from your team's feedback, then fixed. Parts that go unused or stale are retired, so AI, automation and hosting cost stays tied to what you actually use.",
  },
  {
    q: "Can Kortex work with the software we already use?",
    a: "Possibly. It depends on the workflow, available access, permissions, security requirements and technical feasibility. We verify the connection before proposing or promising it.",
    jsonA: "Possibly. It depends on the workflow, available access, permissions, security requirements and technical feasibility. We verify the connection before proposing or promising it.",
  },
  {
    q: "Is a custom system cheaper than a subscription?",
    a: "Not necessarily. A custom system can require a larger initial investment. Compare the full three- or five-year cost, the work each option removes and the value of the workflow, not the first invoice alone.",
    jsonA: "Not necessarily. A custom system can require a larger initial investment. Compare the full three- or five-year cost, the work each option removes and the value of the workflow, not the first invoice alone.",
  },
  {
    // Excluded from the FAQPage JSON-LD until the verified terms are published.
    q: "Who owns what Kortex builds?",
    a: "Your company does. The code and data are yours, in writing, and we run the system only if you want us to. Detailed terms for accounts, hosting, third-party services, maintenance and termination are agreed with you in writing before the engagement starts.",
    jsonA: null,
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Straight Talk call",
    serviceType: "Custom AI + Automation consulting",
    description:
      "A free 30-minute call about one real workflow that compares keeping your current software, a custom AI + Automation platform you own or a combined approach, and says which appears to fit better.",
    url: `${SITE}/custom-construction-software`,
    provider: {
      "@type": "ProfessionalService",
      name: "Kortex Consulting",
      url: SITE,
      telephone: "+1-301-889-8546",
    },
    areaServed: "US",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.filter((f) => f.jsonA).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.jsonA },
    })),
  },
];

export default function CustomConstructionSoftwarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero — one workflow entering three paths, none marked the winner */}
      <section className="pcx-hero">
        <div className="grid-overlay" />
        <div className="pcx-hero-grid">
          <div>
            <p className="eyebrow"><span /> CUSTOM CONSTRUCTION SOFTWARE FOR ESTABLISHED CONTRACTORS</p>
            <h1>Your project platform runs the job. We build around <em>the workflow that still does not fit.</em></h1>
            <p className="pcx-lede">
              Not a package of features you pay for and never use. We build custom AI + Automation
              your company owns, around the work that matters to you. It changes as you change, and
              what goes unused is retired, so the running cost follows what you actually use.
            </p>
            <div className="actions">
              <a className="button" href="#fit-review-form">Request a Straight Talk call <Arrow /></a>
              <a className="inline-link" href="#comparison">See the difference <span aria-hidden="true">&darr;</span></a>
            </div>
            <p className="pcx-support">
              Bring one important workflow. We will tell you whether what you have, something
              built for you or a combination appears to fit it better.
            </p>
            <ul className="pcx-trust">
              <li><Check /> BUILT AROUND YOU</li>
              <li><Check /> YOURS TO OWN</li>
              <li><Check /> NO OBLIGATION</li>
            </ul>
          </div>

          <div className="pcx-fork" role="img"
            aria-label="One workflow still creating manual work, branching into three equal paths: keep the current software as the standard, keep it and add one custom layer you own, or build a separate company-owned workflow. No path is marked as the winner.">
            <div className="pcx-fork-top">
              <span>ONE WORKFLOW</span>
              <p>Workflow still creating manual work</p>
            </div>
            <div className="pcx-fork-paths">
              <div className="pcx-fork-path"><b>01</b><strong>Keep what you have as the standard</strong></div>
              <div className="pcx-fork-path"><b>02</b><strong>Keep it and add one custom layer you own</strong></div>
              <div className="pcx-fork-path"><b>03</b><strong>Build a separate company-owned workflow</strong></div>
            </div>
            <div className="pcx-fork-q">THREE POSSIBLE PATHS &mdash; THE STRAIGHT TALK CALL COMPARES ALL OF THEM</div>
          </div>
        </div>
      </section>

      {/* 01 — the honest answer: what a project platform does well, before Kortex appears */}
      <section className="pcx-honest section-pad">
        <div className="pcx-head">
          <p className="section-index">01 / WHAT YOU HAVE MAY BE ENOUGH</p>
          <h2>Do not rebuild a mature construction platform without a strong reason.</h2>
        </div>
        <div className="pcx-honest-grid">
          <div className="pcx-honest-copy">
            <p>
              Construction-management platforms cover a lot of the lifecycle: drawings, RFIs,
              submittals, documents and collaboration. When yours does that well, keep it.
            </p>
            <p>
              Kortex becomes relevant when an important workflow remains outside it,
              crosses several systems or depends on company-specific rules that are still being
              carried through spreadsheets, email and individual follow-up.
            </p>
            <p className="pcx-honest-close">
              The real question is whether the platform fits the workflow well
              enough&mdash;and what the remaining manual gap costs the business.
            </p>
          </div>
          <div className="pcx-honest-panels">
            <article className="pcx-panel">
              <span>A PROJECT PLATFORM USUALLY HANDLES</span>
              <ul>
                {PLATFORM_HANDLES.map((h) => <li key={h}><Check />{h}</li>)}
              </ul>
            </article>
            <article className="pcx-panel">
              <span>THE QUESTION TO INVESTIGATE</span>
              <ul>
                {INVESTIGATE.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 02 — comparison matrix. Decision rows, not feature checkmarks. */}
      <section className="pcx-compare section-pad" id="comparison">
        <div className="pcx-head">
          <p className="section-index amber">02 / RENTED VS BUILT FOR YOU</p>
          <h2>Compare the operating fit&mdash;not a list of checkmarks.</h2>
        </div>
        <div className="pcx-matrix">
          <div className="pcx-matrix-head" aria-hidden="true">
            <span>DECISION</span><span>RENTED, ONE-SIZE SOFTWARE</span><span>KORTEX: A PLATFORM YOU OWN</span>
          </div>
          {MATRIX.map(([label, pc, kx]) => (
            <div className="pcx-row" key={label}>
              <h3>{label}</h3>
              <div><span className="pcx-cell-label">RENTED, ONE-SIZE SOFTWARE</span><p>{pc}</p></div>
              <div><span className="pcx-cell-label">KORTEX: A PLATFORM YOU OWN</span><p>{kx}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — three fits with equal dignity; Kortex is not preselected */}
      <section className="pcx-fits section-pad">
        <div className="pcx-head">
          <p className="section-index">03 / THE RIGHT ANSWER MAY BE WHAT YOU HAVE, KORTEX OR BOTH</p>
          <h2>Choose the smallest sensible solution to the real problem.</h2>
        </div>
        <div className="pcx-fit-grid">
          <article className="pcx-fit-card">
            <span>KEEP WHAT YOU HAVE</span>
            <h3>Your current tools may be enough when&hellip;</h3>
            <ul>
              {KEEP_FITS.map((f) => <li key={f}><Check />{f}</li>)}
            </ul>
            <p className="pcx-fit-close">
              If what you have already handles the work cleanly, rebuilding it would add cost
              without creating an advantage.
            </p>
          </article>
          <article className="pcx-fit-card">
            <span>CORE PLATFORM PLUS ONE CUSTOM LAYER</span>
            <h3>Your platform plus a layer you own may fit better when&hellip;</h3>
            <p>
              Your project platform can remain the home for core project information while Kortex handles one
              company-specific workflow around or between existing systems.
            </p>
            <p>
              Possible examples include subcontractor readiness across projects, a
              company-specific approval path or a handoff between project information and an
              accounting or office process.
            </p>
            <p className="pcx-fit-close">
              Any connection depends on available access, permissions, security requirements and
              technical feasibility.
            </p>
          </article>
          <article className="pcx-fit-card">
            <span>SEPARATE COMPANY-SPECIFIC WORKFLOW</span>
            <h3>Something built for you may fit better when&hellip;</h3>
            <ul>
              {KORTEX_FITS.map((f) => <li key={f}><Check />{f}</li>)}
            </ul>
            <p className="pcx-fit-close">
              Custom only makes sense when the workflow is valuable enough that forcing it into
              another workaround costs more.
            </p>
          </article>
        </div>
      </section>

      {/* 04 — manual-workflow audit: a diagnostic illustration, not a demo */}
      <section className="pcx-audit section-pad">
        <div className="grid-overlay" />
        <div className="pcx-audit-inner">
          <div className="pcx-head">
            <p className="section-index amber">04 / LOOK OUTSIDE THE DEMO</p>
            <h2>The best platform still has to fit the way the company actually works.</h2>
            <p>Before choosing either approach, follow one live workflow from start to finish.</p>
          </div>

          <div className="pcx-path" role="img"
            aria-label="One example workflow moving through five roles: project event, PM review, office check, accounting action, leadership visibility — with manual breaks between them for re-keyed information, email approval, spreadsheet check and individual follow-up, ending in delayed visibility.">
            {AUDIT_PATH.map(([node, gap], i) => (
              <div className="pcx-path-step" key={node}>
                <div className="pcx-node">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <strong>{node}</strong>
                  {gap === null && <em>DELAYED VISIBILITY</em>}
                </div>
                {gap && <div className="pcx-break"><i /><span>{gap}</span><i /></div>}
              </div>
            ))}
          </div>

          <div className="pcx-audit-grid">
            <div>
              <span className="pcx-ask-label">ASK:</span>
              <ul className="pcx-asks">
                {AUDIT_ASKS.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div className="pcx-audit-close">
              <p>
                A product demonstration shows what the software can do. Following one real workflow
                shows what the company will still have to do around it.
              </p>
              <a className="button" href="#fit-review-form">Request a Straight Talk call <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — full cost over three to five years; no preloaded dollar figures */}
      <section className="pcx-cost section-pad">
        <div className="pcx-head">
          <p className="section-index">05 / COMPARE THREE TO FIVE YEARS</p>
          <h2>Do not compare one annual quote with one build price.</h2>
          <p>
            Rented software is priced on its own terms: products, volume, seats. A system you own
            costs what it takes to build, and then what it takes to run: the AI, automation and
            hosting it actually uses, with unused parts retired so they stop costing you.
          </p>
        </div>
        <div className="pcx-cost-grid">
          <div className="pcx-cost-col">
            <span>FOR RENTED SOFTWARE, INCLUDE</span>
            <ul>{RENTED_COSTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="pcx-cost-col">
            <span>FOR A PLATFORM YOU OWN, INCLUDE</span>
            <ul>{KORTEX_COSTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
        <p className="pcx-effect-lead">Then compare the business effect:</p>
        <ul className="pcx-effect">
          {EFFECTS.map((e, i) => (
            <li key={e}><b>0{i + 1}</b>{e}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="button ghost" href={v1("/tools/rent-vs-own")}>Use the rent-vs-own calculator <Arrow /></a>
        </div>
        <p className="pcx-support">
          The calculator never preloads a subscription price. You enter your own current quote
          and assumptions, and results appear only after you do.
        </p>
      </section>

      {/* 06 — Straight Talk call centerpiece: one workflow, four possible answers */}
      <section className="pcx-review section-pad" id="fit-review">
        <div className="pcx-head">
          <p className="section-index amber">06 / START WITH ONE WORKFLOW</p>
          <h2>Find the right approach before changing the whole company.</h2>
        </div>
        <div className="pcx-review-grid">
          <div className="pcx-review-copy">
            <p>
              Bring one process still creating repeated work, delayed decisions or poor
              visibility. Kortex will map how it moves today and compare four possible answers:
            </p>
            <p className="pcx-honest-line">If what you have is enough, we will say so.</p>
            <div className="pcx-review-cta">
              <a className="button" href="#fit-review-form">Request a Straight Talk call <Arrow /></a>
              <span className="pcx-reassure">ONE WORKFLOW &middot; STRAIGHT ANSWER &middot; NO OBLIGATION</span>
            </div>
            <p className="pcx-support">On a free 30-minute Straight Talk call with the person who would build it, you leave with the one fix worth doing first, whether or not you hire us.</p>
          </div>
          <div className="pcx-outcomes">
            <span>FOUR POSSIBLE ANSWERS &mdash; WE WILL RECOMMEND ANY OF THEM</span>
            <ol>
              {OUTCOMES.map((o) => <li key={o}>{o}</li>)}
            </ol>
          </div>
        </div>
      </section>

      {/* Proof section intentionally absent — see the note at the top of this file. */}

      {/* 07 — FAQ */}
      <section className="faq pcx-faq section-pad">
        <div className="pcx-head">
          <p className="section-index">07 / FREQUENTLY ASKED QUESTIONS</p>
          <h2>What owners ask before choosing.</h2>
        </div>
        <div className="faq-grid">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary><span>{String(i + 1).padStart(2, "0")}</span>{q}<i /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 08 — final CTA + two-step form */}
      <section className="pcx-final section-pad">
        <div className="grid-overlay" />
        <div className="pcx-final-inner">
          <div className="pcx-head">
            <p className="section-index amber">08 / MAP THE WORKFLOW BEFORE CHOOSING THE SYSTEM</p>
            <h2>See which approach fits the way your company actually operates.</h2>
          </div>
          <div className="pcx-final-grid">
            <div className="pcx-final-promise">
              <p>
                Bring one important process. We will help determine whether what you have, a custom
                workflow or a combination of both is the more sensible answer.
              </p>
              <a className="direct-call" href="tel:+13018898546">OR CALL (301) 889-8546</a>
              <p>
                Not ready to talk? <a className="inline-link" href={v1("/fit-check")}>Take the 2-minute AI + Automation Fit Check <Arrow /></a>
              </p>
            </div>
            <div className="pcx-form-wrap" id="fit-review-form">
              <FitReviewForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
