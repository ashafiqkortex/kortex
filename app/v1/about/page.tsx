import Link from "next/link";
import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { Arrow } from "@/components/v1/icons";
import { WorkflowReviewForm } from "./workflow-review-form";
import "./about.css";
import { KXT } from "@/components/v1/kxt";

// Source of truth: the senior-reviewed copy + design doc
// (kortex-about-page-copy-and-design.md, Aug 2026).
// Standing rules from it, do not undo:
//  - This is a trust page, not a service overview: real people, relevant
//    experience, named responsibility and direct contact are the point. What
//    Kortex builds follows MESSAGING_BRIEF.md (3 Dec 2026): custom AI +
//    Automation platforms the client owns. No product names; the full service
//    catalog is never repeated here.
//  - The FOUNDER-ORIGIN section is NOT rendered: it stays hidden until the
//    founder supplies a real moment, real type of work and a verifiable
//    lesson. No generic "we saw businesses struggling" story. See the doc's
//    "Why Kortex exists" template.
//  - The PROOF section is NOT rendered: it needs a named contractor, real
//    photograph, specific quote and one measured result — all approved.
//    No anonymous company, generated person or estimated result as proof.
//  - The CLIENT-INVOLVEMENT TABLE is NOT rendered: the doc forbids publishing
//    [X] or fake numbers and says to keep the entire table hidden until the
//    delivery ranges are approved; a short paragraph + implementation link is
//    published instead, exactly as the doc allows.
//  - No generated faces, stock people, anonymous silhouettes, robots, code or
//    abstract AI art. Portrait slots hold labeled placeholders until real,
//    current photographs exist.
//  - Do not invent founder names, bios, titles, history or credentials. The
//    PEOPLE and EXPERIENCE sections are NOT rendered until real, approved
//    names, portraits and verified experience exist (placeholders removed
//    from the live page 3 Dec 2026).
//  - No section numbering ("01 /") or drafting labels in the interface —
//    typography and spacing carry the hierarchy (doc: Principles).
//  - Two public offers only (MESSAGING_BRIEF.md section 4): the free 30-minute
//    Straight Talk call is the dominant one; every primary CTA scrolls to its
//    form (#workflow-form). Secondary actions are the phone and the AI +
//    Automation Fit Check (/v1/fit-check).

const SITE = "https://kortexconsulting.com";

export const metadata: Metadata = withShare({
  title: "About Kortex | AI + Automation platforms you own",
  description:
    "Who Kortex is and how we work: custom AI + Automation platforms built around your business, by the engineer you talk to, and owned by you in writing.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/about` },
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Kortex",
  url: `${SITE}/about`,
  description:
    "Who Kortex is, how we work, and how we build custom AI + Automation platforms that our clients own.",
  mainEntity: {
    "@type": "ProfessionalService",
    name: "Kortex Consulting",
    url: SITE,
    telephone: "+1-301-889-8546",
    email: "hello@kortexconsulting.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "6604 Millwood Rd",
      addressLocality: "Bethesda",
      addressRegion: "MD",
      postalCode: "20817",
      addressCountry: "US",
    },
    areaServed: ["Washington, DC", "Suburban Maryland", "Northern Virginia", "Baltimore corridor"],
  },
};

/* Firm facts. Temporary hero panel per the doc: no real working-session or
   founder photograph exists yet, and the acceptable temporary option is
   "no image; use a clean firm-facts panel". When a real photograph is
   supplied, it takes this 5-column slot and these facts move to a full-width
   strip immediately below the hero. */
const FACTS: { k: string; v: React.ReactNode }[] = [
  { k: "BASED IN", v: "Bethesda, Maryland" },
  { k: "SERVICE AREA", v: "DC metro + remote projects" },
  { k: "DIRECT LINE", v: <a href="tel:+13018898546">(301) 889-8546</a> },
  { k: "EMAIL", v: <a href="mailto:hello@kortexconsulting.com">hello@kortexconsulting.com</a> },
];

/* Four horizontal steps — an orientation, not a process timeline. No weeks,
   workshops or technical artifacts here (doc: What Kortex does). */
const STEPS: [string, string][] = [
  ["Understand the workflow",
   "See how the work moves today, including the exceptions people handle from memory."],
  ["Choose the simplest responsible answer",
   "Keep existing software where it works. Change only what the workflow requires."],
  ["Build and test with the people involved",
   "Start with one useful piece, tested on your own data, and let the people who do the work prove whether it helps."],
  ["Make responsibility visible",
   "Before rollout, define who owns delivery, decisions, training and ongoing support."],
];

/* Four operating principles. Statements only — typography and spacing carry
   the hierarchy; no numbering, minimal ornament. */
const PRINCIPLES: [string, string][] = [
  ["Start with the workflow, not the technology",
   "Map the real steps, handoffs and exceptions before recommending what to build."],
  ["Use the simplest answer that works",
   "If a standard product or a straightforward process change solves the problem, custom technology is unnecessary."],
  ["Let users prove it before a wider rollout",
   "The people who do the work test the first useful piece on real cases before it reaches the whole company."],
  ["Name the person responsible",
   "We tell you who owns each decision, deliverable, escalation and support commitment."],
];

export default function AboutPage() {
  return <div className={KXT}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

    {/* ---- Hero: 7/5 split — copy beside the temporary firm-facts panel ---- */}
    <section className="abt-hero">
      <div className="grid-overlay" />
      <div className="abt-hero-grid">
        <div className="abt-hero-copy">
          <p className="eyebrow"><span /> ABOUT KORTEX</p>
          <h1>Advice and build come from the same hands.</h1>
          <p className="abt-lede">An AI + Automation platform touches how your work is quoted, documented, approved and billed. Kortex is a Bethesda-based firm that builds these platforms around a company&rsquo;s own documents, systems and teams. The engineer you talk to on the call is the one who builds your system. You own the code and the data: you get the code, the documentation and the operating manual at hand-off, and optional support is scoped separately.</p>
          <div className="actions">
            <a className="button" href="#workflow-form">Request a Straight Talk call <Arrow /></a>
            <a className="direct-call" href="tel:+13018898546">CALL (301) 889-8546</a>
          </div>
        </div>
        {/* Acceptable temporary option from the doc: no image; a clean
            firm-facts panel. A real working-session or founder photograph —
            never stock, never generated — replaces this panel when supplied,
            and the facts move to a full-width strip below the hero. */}
        <div className="abt-facts">
          <span className="abt-facts-tag">KORTEX — FIRM FACTS</span>
          <ul>
            {FACTS.map((f) => <li key={f.k}><span>{f.k}</span><p>{f.v}</p></li>)}
          </ul>
        </div>
      </div>
      <div className="abt-trust"><span>BETHESDA, MARYLAND</span><i>&middot;</i><span>DC METRO + REMOTE PROJECTS</span><i>&middot;</i><span>DIRECT PHONE AND EMAIL</span></div>
    </section>

    {/* ---- What Kortex does: four wide steps, orientation only ---- */}
    <section className="abt-what section-pad">
      <p className="eyebrow"><span /> THE WORK, IN PLAIN ENGLISH</p>
      <div className="abt-what-grid">
        <h2>We study how the work moves. Then we build the platform around it.</h2>
        <div className="abt-what-intro">
          <p>Kortex works with owners and leaders, from small businesses to enterprise teams, whose information is buried across contracts, emails and systems, and whose people have become the glue between tools. Contractors were our first clients.</p>
          <p>Automation where it works. AI where it earns its place. You where it matters. Sometimes the answer is a standard product or a simpler process, and we will say so.</p>
          <p>What matters is that the recommendation begins with the work and ends with something your team can use.</p>
        </div>
      </div>
      <div className="abt-steps">
        {STEPS.map(([t, p]) => <article key={t}><h3>{t}</h3><p>{p}</p></article>)}
      </div>
    </section>

    {/* ---- Four operating principles: statements only, no numbering ---- */}
    <section className="abt-principles section-pad">
      <p className="eyebrow"><span /> FOUR OPERATING PRINCIPLES</p>
      <h2>The method reduces risk instead of asking for blind trust.</h2>
      <div className="abt-principles-grid">
        {PRINCIPLES.map(([t, p]) => <article key={t}><h3>{t}</h3><p>{p}</p></article>)}
      </div>
    </section>

    {/* ---- Client involvement: paragraph + implementation link only.
         The five-row commitment table from the doc (owner hours, user hours,
         first working piece, data access, rollout and support) is withheld:
         no delivery range has been approved, and the doc forbids publishing
         [X] or invented numbers. Render the table only when every range is
         verified. ---- */}
    <section className="abt-involve section-pad">
      <p className="eyebrow"><span /> NO MYSTERY ABOUT CLIENT INVOLVEMENT</p>
      <div className="abt-involve-grid">
        <h2>You know what the work asks of your company before it starts.</h2>
        <div>
          <p>Before you approve an engagement, we tell you in writing who needs to take part, how much time each role is expected to give, what information or system access is required, what data may move and when the first working piece is expected.</p>
          <p className="abt-closing">No open-ended workshop schedule. No company-wide rollout before the workflow has been tested with the people who use it.</p>
          {/* Implementation detail lives on the How we work page (seven steps,
              one walk-through per company size). Previously pointed at the
              unbuilt operations-system cost stub, retired 3 Dec 2026. */}
          <Link className="abt-quiet-link" href="/v1/how-we-work">SEE HOW WE WORK <Arrow /></Link>
        </div>
      </div>
    </section>

    {/* Proof section intentionally not rendered. The doc requires a named
        contractor engagement with all five elements approved — real company
        name and logo, the workflow before Kortex, Kortex's real
        responsibility, one measured result over a defined period, and the
        client's name, role, photograph and specific quote. No anonymous
        company, generated person or estimated result may stand in. */}

    {/* ---- Bethesda and service area: restrained address card, no map ---- */}
    <section className="abt-place section-pad">
      <p className="eyebrow"><span /> BASED IN BETHESDA, MARYLAND</p>
      <div className="abt-place-grid">
        <div>
          <h2>Available in person when seeing the work would help.</h2>
          <p>Kortex works across Washington, DC, suburban Maryland, Northern Virginia and the Baltimore corridor, with remote projects elsewhere.</p>
          <p>When geography allows, an in-person visit can make it easier to understand how work actually moves between the field, office and existing systems.</p>
        </div>
        {/* NAP matches the footer and Google Business Profile character for
            character. A simple service-area graphic may join this card later;
            no large decorative map. */}
        <div className="abt-card">
          <div><span>ADDRESS</span><address>6604 Millwood Rd<br />Bethesda, MD 20817</address></div>
          <div><span>PHONE</span><a href="tel:+13018898546">(301) 889-8546</a></div>
          <div><span>EMAIL</span><a href="mailto:hello@kortexconsulting.com">hello@kortexconsulting.com</a></div>
        </div>
      </div>
    </section>

    {/* ---- Final CTA + Straight Talk call form ---- */}
    <section className="abt-final section-pad">
      <div className="grid-overlay" />
      <div className="abt-final-grid">
        <div className="abt-final-copy">
          <p className="eyebrow"><span /> START WITH A STRAIGHT TALK CALL</p>
          <h2>Talk to the person who would build it.</h2>
          <p>On a free 30-minute Straight Talk call with the person who would build it, tell us the toughest challenge slowing the company down. Leave with the one fix worth doing first, and whether it needs automation, AI, a standard product or nothing new at all, whether or not you hire us.</p>
          <a className="direct-call" href="tel:+13018898546">OR CALL (301) 889-8546</a>
          <Link className="abt-quiet-link" href="/v1/fit-check">NOT READY TO TALK? TAKE THE AI + AUTOMATION FIT CHECK <Arrow /></Link>
          <p className="abt-reassure">30 MINUTES <i>&middot;</i> ONE CHALLENGE <i>&middot;</i> PLAIN-ENGLISH NEXT STEP</p>
        </div>
        <div className="abt-form-wrap" id="workflow-form">
          <WorkflowReviewForm />
        </div>
      </div>
    </section>
  </div>;
}
