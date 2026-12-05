import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { Arrow, Check } from "@/components/v1/icons";
import { v1 } from "@/components/v1/paths";
import { FitReviewForm } from "./fit-review-form";
import "./field-service.css";

// Custom field-service software: AI + Automation built around how a
// contractor's field and office actually work, owned by the contractor.
// Standing rules, do not undo:
//  - Owner rule (3 Dec 2026): never name a competitor or any vendor's product
//    as a comparison. The contrast is "rented, one-size software" vs "built
//    around you", in general terms only.
//  - The message: custom means what matters to you, not features you pay for
//    and never use; the system evolves with you, finds gaps and friction
//    (automatically and through feedback) and retires what goes unused, so
//    AI, automation and hosting cost stays tied to what you actually use.
//  - Never claim Kortex is cheaper. No invented numbers, no absolutes.
//  - No proof section until a real, client-approved story exists.
//  - Brief (MESSAGING_BRIEF.md, 3 Dec 2026): Kortex is not a SaaS product. It
//    builds custom AI + Automation platforms the client owns.

const SITE = "https://kortexconsulting.com";

export const metadata: Metadata = withShare({
  title: "Custom Field Service Software for Contractors | Built Around You, Owned by You",
  description:
    "Field-service software built around the way your contractors and office actually work, owned by your company. Only what matters to you, changed as you change, with unused parts retired so running cost follows real use.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/custom-field-service-software` },
});

const MATRIX: [string, string, string][] = [
  ["Starting point", "A fixed product, with the operation adapted to fit it.", "Your company's existing operation and the first workflow worth improving."],
  ["What you pay for", "Packages and tiers, often carrying modules and features nobody on the team uses.", "Only the pieces your business decides are worth building."],
  ["Workflow fit", "Configure the product and work around the parts that do not fit.", "Designed around your roles, approvals, exceptions and the way you win work."],
  ["Change over time", "Releases follow the vendor's roadmap for all of its customers.", "Changes follow your priorities. Gaps and friction are found from use and from your team's feedback."],
  ["What goes unused", "Usually stays in the package, and in the price.", "Retired when it stops earning its place, so it stops costing you to run."],
  ["Running cost", "Tied to seats, technicians or tiers.", "Tied to what you actually use: the AI, automation and hosting the work needs."],
  ["Ownership", "You rent access to someone else's software.", "Built to be owned by your company: code and data are yours; account, hosting and support terms are agreed in writing."],
];

const KEEP_FITS = [
  "The tools you already use handle the important work well",
  "Your team is comfortable with how work moves today",
  "The remaining friction is small and does not cost real time or money",
  "You prefer not to fund and govern a system of your own",
];

const KX_FITS = [
  "Your critical workflow crosses field, office, compliance and billing in a way standard software does not handle cleanly",
  "Your team relies on spreadsheets, side systems or retyping to fill the gaps",
  "You pay for features nobody uses while the work that matters still happens by hand",
  "The company depends on a few experienced people to connect the operation manually",
  "You want to keep software that already works and build only the missing layer",
  "Your team is willing to help design and test the workflow",
];

const BOTH_EXAMPLES = [
  "A specialized approval path",
  "Compliance or payroll handling outside the standard workflow",
  "A management view that combines information from several systems",
  "A customer or job process unique to your company",
  "A handoff between two systems that do not talk to each other",
];

const EVOLVE: [string, string][] = [
  ["Find", "Use and your team's feedback show where work still sticks: retyping, waiting, chasing."],
  ["Fix", "The gap gets designed and built into the system, tested on your own data."],
  ["Retire", "Parts nobody uses, or that have gone stale, are switched off so they stop costing you."],
  ["Report", "Each month you see what changed against the baseline we measured at the start."],
];

const RENTED_COSTS = [
  "Package, tier or per-technician fees",
  "Paid add-ons for the pieces you actually need",
  "Implementation, migration and training",
  "Internal time and workarounds that remain necessary",
  "Features you pay for and never use",
];

const KX_COSTS = [
  "Workflow mapping and design",
  "Initial build and testing",
  "Data migration and connections",
  "AI, automation and hosting, tied to actual use",
  "Training, future changes and support if you want it",
  "Internal time from the people who own the process",
];

const EFFECTS = [
  "Which option removes more repeated work?",
  "Which one the field and office are more likely to use?",
  "Which one gives you the numbers you need sooner?",
  "Which one reduces dependence on a few key people?",
];

const REVIEW_COMPARES = [
  "Whether the tools you have already handle it well",
  "What a small change or connection could fix",
  "Which parts still depend on workarounds",
  "Whether a custom workflow creates enough value to justify itself",
  "Whether keeping what you have and adding one missing layer is the better answer",
];

const OUTCOMES: [string, string][] = [
  ["Keep what you have", "Your current tools already handle the workflow well. Change nothing."],
  ["Adjust or connect", "The fit is close. A setting change or a simple connection closes the gap."],
  ["Keep it, add a layer you own", "Your current tools stay. One missing workflow gets built around them with custom AI + Automation."],
  ["Build a platform you own", "The workflow is too specific or valuable to force into a standard process."],
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is Kortex a field-service software product?",
    a: "No. Kortex is not a software product you subscribe to. We build custom AI + Automation around the parts of your operation worth owning. Plain automation where it works, AI only where it earns its place, and the system is yours.",
  },
  {
    q: "What does “custom” actually mean here?",
    a: "It means the system does what matters to your business and nothing you are charged for and never use. We start from a measured picture of how your field and office work today, then build only the pieces that remove real work.",
  },
  {
    q: "What happens after it is built?",
    a: "The system keeps changing with you. Gaps and friction are found from how it is used and from your team's feedback, then fixed. Parts that go unused or stale are retired, so AI, automation and hosting cost stays tied to what you actually use.",
  },
  {
    q: "Is a custom system cheaper than a subscription?",
    a: "Not necessarily. A custom system can require a larger initial investment. The useful comparison is total cost, fit and value over several years, not the first invoice alone.",
  },
  {
    q: "Do we have to replace the software we already use?",
    a: "No. If your current tools handle most of the operation well, the better answer may be to keep them and build only the missing layer. Whether we can connect to a given system depends on the data and access it allows; we check that before proposing anything.",
  },
  {
    q: "Who owns what Kortex builds?",
    a: "Your company does. The code and data are yours, in writing, and we run the system only if you want us to. The exact account, hosting, third-party service, maintenance and termination terms are agreed in the engagement.",
  },
];

export default function CustomFieldServiceSoftwarePage() {
  return (
    <>
      {/* 01 — hero: one workflow entering two paths, neither labelled the winner */}
      <section className="st-hero st-dark">
        <div className="grid-overlay" />
        <div className="st-hero-grid">
          <div>
            <p className="eyebrow"><span /> CUSTOM FIELD SERVICE SOFTWARE FOR ESTABLISHED CONTRACTORS</p>
            <h1>Field-service software built around the way <em>your company</em> works.</h1>
            <p className="st-lede">
              Not a package of features you pay for and never use. We build custom AI + Automation
              around your field and office workflows, as a system your company owns. It changes as
              you change, and what goes unused is retired, so the running cost follows what you
              actually use.
            </p>
            <div className="actions">
              <a className="button" href="#fit-review">Request a Straight Talk call <Arrow /></a>
              <a className="inline-link" href={v1("/tools/rent-vs-own")}>Use the rent-vs-own calculator <Arrow /></a>
            </div>
            <p className="st-support">
              Bring one important workflow. We will tell you honestly whether what you have is
              enough, or whether something built for you would fit it better.
            </p>
            <ul className="st-trust">
              <li><Check /> BUILT AROUND YOU</li>
              <li><Check /> YOURS TO OWN</li>
              <li><Check /> NO OBLIGATION</li>
            </ul>
          </div>

          <div className="st-fork" role="img" aria-label="One workflow entering two possible paths: adapt the business to rented software, or build a company-owned system around the business">
            <div className="st-fork-top">
              <span>WORKFLOW TO IMPROVE</span>
              <p>Service request → Field work → Office review → Invoice</p>
            </div>
            <div className="st-fork-paths">
              <div className="st-fork-path">
                <strong>Path A — rented software</strong>
                <ol>
                  <li>Pick a package</li>
                  <li>Adapt the team to it</li>
                  <li>Work around what does not fit</li>
                </ol>
              </div>
              <div className="st-fork-path">
                <strong>Path B — built for you</strong>
                <ol>
                  <li>Map the real workflow</li>
                  <li>Build only what matters</li>
                  <li>Keep evolving it with use</li>
                </ol>
              </div>
            </div>
            <div className="st-fork-q">THE QUESTION IS WHICH PATH FITS THE OPERATION</div>
          </div>
        </div>
      </section>

      {/* 02 — the operating-model decision */}
      <section className="st-decision section-pad">
        <div className="st-head">
          <p className="section-index">01 / THIS IS NOT A FEATURE COUNT</p>
          <h2>It is a decision about how your company should operate.</h2>
        </div>
        <div className="st-decision-grid">
          <div className="st-decision-col">
            <p>
              Off-the-shelf software is built for the average contractor. It has a way it expects
              work to move, and a long list of features priced into the package whether your team
              uses them or not.
            </p>
            <p>
              Where the fit is not exact, your team adapts: spreadsheets on the side, retyping
              between systems, one experienced person who knows how it all connects.
            </p>
          </div>
          <div className="st-decision-col">
            <p>
              Kortex starts from the other direction. We measure how your operation runs first,
              then build the AI + Automation that matters to you around your roles, approvals,
              exceptions and existing software, and hand you the system to own.
            </p>
            <div className="st-decision-verdict">
              <p>
                Sometimes the tools you have are enough. The right answer depends on what your
                business needs to standardize, and what it should not compromise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — generic contrast. Decision rows, not feature checkmarks. */}
      <section className="st-compare st-dark section-pad">
        <div className="st-head">
          <p className="section-index amber">02 / RENTED VS BUILT FOR YOU</p>
          <h2>Two different ways to solve the same operational problem.</h2>
        </div>
        <div className="st-matrix">
          <div className="st-matrix-head" aria-hidden="true">
            <span>DECISION</span><span>RENTED, ONE-SIZE SOFTWARE</span><span>KORTEX: A PLATFORM YOU OWN</span>
          </div>
          {MATRIX.map(([label, rented, kx]) => (
            <div className="st-row" key={label}>
              <h3>{label}</h3>
              <div><span className="st-cell-label">RENTED, ONE-SIZE SOFTWARE</span><p>{rented}</p></div>
              <div><span className="st-cell-label">KORTEX: A PLATFORM YOU OWN</span><p>{kx}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — better-fit twin panels, equal visual dignity */}
      <section className="st-fit section-pad">
        <div className="st-head">
          <p className="section-index">03 / THE HONEST ANSWER MAY BE EITHER ONE</p>
          <h2>Choose based on the operation, not the sales pitch.</h2>
        </div>
        <div className="st-fit-grid">
          <article className="st-panel">
            <span>KEEP WHAT YOU HAVE</span>
            <h3>Your current tools may be enough when…</h3>
            <ul>
              {KEEP_FITS.map((f) => <li key={f}><Check />{f}</li>)}
            </ul>
            <p className="st-panel-close">
              If what you have already handles the important workflows well, building them again
              would add cost without creating an advantage.
            </p>
          </article>
          <article className="st-panel">
            <span>COMPANY-OWNED SYSTEM</span>
            <h3>Something built for you may fit better when…</h3>
            <ul>
              {KX_FITS.map((f) => <li key={f}><Check />{f}</li>)}
            </ul>
            <p className="st-panel-close">
              Custom should not mean rebuilding everything. It should mean protecting the few
              workflows that make your business different, and nothing you will not use.
            </p>
          </article>
        </div>
      </section>

      {/* 05 — keep what works, build the missing layer */}
      <section className="st-both st-dark section-pad">
        <div className="grid-overlay" />
        <div className="st-head" style={{ position: "relative", zIndex: 2 }}>
          <p className="section-index amber">04 / THE ANSWER MAY BE BOTH</p>
          <h2>Keep what works. Build only the missing layer.</h2>
          <p>
            If your current software handles most of the operation, a specific gap may not justify
            replacing it. Depending on the data and access it allows, Kortex may be able to build a
            controlled process around or alongside it.
          </p>
        </div>
        <div className="st-both-flow" style={{ position: "relative", zIndex: 2 }}>
          <div className="st-both-node">
            <span>WHAT STAYS</span>
            <strong>The tools that already work</strong>
            <p>They keep running the workflows they already handle well.</p>
          </div>
          <i />
          <div className="st-both-node mid">
            <span>WHAT GETS BUILT</span>
            <strong>Custom AI + Automation, yours to own</strong>
            <p>One controlled process for the part of the operation that still is not working.</p>
          </div>
          <i />
          <div className="st-both-node">
            <span>WHAT IT FEEDS</span>
            <strong>Accounting, compliance, management view</strong>
            <p>The systems your office already trusts, connected rather than replaced.</p>
          </div>
        </div>
        <ul className="st-both-list" style={{ position: "relative", zIndex: 2 }}>
          {BOTH_EXAMPLES.map((e) => <li key={e}><Check />{e}</li>)}
        </ul>
        <div className="st-caution" style={{ position: "relative", zIndex: 2 }}>
          <span>FEASIBILITY CAUTION</span>
          <p>
            What we can connect depends on the systems, access and workflow involved; we check
            before we propose. The right first question is not &ldquo;What do we replace?&rdquo;
            It is &ldquo;Which part of the operation still is not working?&rdquo;
          </p>
        </div>
      </section>

      {/* 06 — it keeps evolving: find, fix, retire, report */}
      <section className="st-decision section-pad">
        <div className="st-head">
          <p className="section-index">05 / IT CHANGES AS YOU CHANGE</p>
          <h2>Built once, then kept in step with how you work.</h2>
        </div>
        <ul className="st-effect">
          {EVOLVE.map(([t, p], i) => (
            <li key={t}><b>0{i + 1}</b><span><strong>{t}.</strong> {p}</span></li>
          ))}
        </ul>
        <p className="st-support">
          That is how the AI, automation and hosting cost stays tied to what you actually use,
          rather than to a package.
        </p>
      </section>

      {/* 07 — full cost */}
      <section className="st-cost section-pad">
        <div className="st-head">
          <p className="section-index">06 / DO NOT COMPARE ONE MONTHLY PRICE WITH ONE BUILD PRICE</p>
          <h2>Compare what each choice costs to run for the next three to five years.</h2>
        </div>
        <div className="st-cost-grid">
          <div className="st-cost-col">
            <span>FOR RENTED SOFTWARE, INCLUDE</span>
            <ul>{RENTED_COSTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="st-cost-col">
            <span>FOR A PLATFORM YOU OWN, INCLUDE</span>
            <ul>{KX_COSTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
        <ul className="st-effect">
          {EFFECTS.map((e, i) => (
            <li key={e}><b>0{i + 1}</b>{e}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="button ghost" href={v1("/tools/rent-vs-own")}>Use the rent-vs-own calculator <Arrow /></a>
        </div>
        <p className="st-support">
          Compare the real three- or five-year cost using your technicians, modules, implementation
          requirements and support assumptions. The calculator never preloads a subscription price.
          You enter your own quote.
        </p>
      </section>

      {/* 08 — Straight Talk call centerpiece: one workflow, four possible recommendations */}
      <section className="st-review st-dark section-pad" id="fit-review">
        <div className="st-head">
          <p className="section-index amber">07 / START WITH ONE WORKFLOW</p>
          <h2>See which approach fits before you commit the whole company.</h2>
        </div>
        <div className="st-review-grid">
          <div className="st-review-copy">
            <p>
              On a free 30-minute Straight Talk call, tell us about the workflow that matters most:
              service-to-invoice, dispatch, certified payroll, project approvals, change work or
              another process your company cannot run cleanly today. We will help you look at:
            </p>
            <ul>
              {REVIEW_COMPARES.map((r) => <li key={r}><Check />{r}</li>)}
            </ul>
            <p className="st-honest">If what you have is enough, we will say so.</p>
            <div className="st-review-cta">
              <a className="button" href="#fit-review-form">Request a Straight Talk call <Arrow /></a>
              <span className="st-reassure">ONE WORKFLOW · STRAIGHT ANSWER · NO OBLIGATION</span>
            </div>
            <p className="st-support">On a free 30-minute Straight Talk call with the person who would build it, you leave with the one fix worth doing first, whether or not you hire us.</p>
          </div>
          <div className="st-outcomes">
            <span>FOUR POSSIBLE RECOMMENDATIONS — WE WILL MAKE ANY OF THEM</span>
            <ol>
              {OUTCOMES.map(([t, p]) => (
                <li key={t}><strong>{t}</strong><p>{p}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Proof section intentionally absent — see the note at the top of this file. */}

      {/* 09 — FAQ */}
      <section className="faq st-faq section-pad">
        <div className="st-head">
          <p className="section-index">08 / FREQUENTLY ASKED QUESTIONS</p>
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

      {/* 10 — final CTA + two-step form */}
      <section className="st-final st-dark section-pad">
        <div className="grid-overlay" />
        <div className="st-head" style={{ position: "relative", zIndex: 2 }}>
          <p className="section-index amber">09 / MAP THE WORKFLOW BEFORE YOU CHOOSE THE SOFTWARE</p>
          <h2>Decide using the way your company actually operates.</h2>
        </div>
        <div className="st-final-grid" style={{ position: "relative", zIndex: 2 }}>
          <div className="st-final-promise">
            <p>
              Tell us about one important workflow. We will help you see whether what you have, a
              system built for you, or a combination of both is the more sensible answer.
            </p>
            <p>
              We read every request, and the call is a conversation, not a demo. You leave
              knowing which of the four recommendations fits, and why.
            </p>
            <a className="direct-call" href="tel:+13018898546">OR CALL (301) 889-8546</a>
            <p>
              Not ready to talk? <a className="inline-link" href={v1("/fit-check")}>Take the 2-minute AI + Automation Fit Check <Arrow /></a>
            </p>
          </div>
          <div className="st-form-wrap" id="fit-review-form">
            <FitReviewForm />
          </div>
        </div>
      </section>
    </>
  );
}
