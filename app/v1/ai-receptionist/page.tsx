import Link from "next/link";
import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { Arrow, Check } from "@/components/v1/icons";
import { v1 } from "@/components/v1/paths";
import "./receptionist.css";

// Messaging canon: strategy/2026-12-reposition/MESSAGING_BRIEF.md (3 Dec
// 2026). The receptionist is one part of a custom AI + Automation platform
// the client owns; contractors are the worked example, not the whole
// audience. Two offers only: the Straight Talk call (#review-form, then
// /v1/contact) and the AI + Automation Fit Check (/v1/fit-check). The old
// "Missed-Call Review" offer name is retired.
const SITE = "https://kortexconsulting.com";

export const metadata: Metadata = withShare({
  title: "AI Receptionist | Answer and Book Calls 24/7 | Kortex",
  description:
    "Stop sending ready-to-book customers to voicemail. An AI receptionist built into an AI + Automation platform you own: it answers, qualifies and books by your rules, and hands the rest to a person.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/ai-receptionist` },
});

const MOMENTS = [
  "Calls that arrive while the office is already on the phone",
  "Evening and weekend inquiries",
  "Storms, emergencies and sudden call-volume spikes",
  "Lunch breaks, meetings and short-staffed days",
  "Callers who hang up instead of leaving a message",
  "Leads that receive a callback after they have already booked someone else",
];

const TRANSCRIPT: [string, string][] = [
  ["Receptionist", "Thank you for calling. How can I help you today?"],
  ["Caller", "Our rooftop unit stopped working and the building is getting hot."],
  ["Receptionist", "I can help with that. Is the unit serving the entire building, and is there any smoke, burning smell or electrical hazard?"],
  ["Caller", "No hazard. It is just not cooling."],
  ["Receptionist", "Thank you. I have an opening today between 2:00 and 4:00. Would you like me to reserve it?"],
  ["Caller", "Yes."],
  ["Receptionist", "You are booked. I will text the appointment details to this number now."],
];

const CAPS: { d: string[]; t: string; p: string }[] = [
  {
    d: ["M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"],
    t: "Answers in your company's name",
    p: "The caller hears the greeting, tone and basic information approved by your business.",
  },
  {
    d: ["M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10z", "M9.1 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", "M12 17h.01"],
    t: "Finds out what the customer needs",
    p: "It asks the same practical questions your office would ask about the service, location, urgency and customer status.",
  },
  {
    d: ["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M16 2v4", "M8 2v4", "M3 10h18"],
    t: "Books the right appointment",
    p: "When the call fits your rules, it checks available times and places the appointment into your existing scheduling process.",
  },
  {
    d: ["M8 3 4 7l4 4", "M4 7h16", "m16 21 4-4-4-4", "M20 17H4"],
    t: "Transfers urgent or sensitive calls",
    p: "Emergencies, complaints and anything outside the approved process can move to the right person with the call context already collected.",
  },
  {
    d: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
    t: "Confirms the next step by text",
    p: "The customer can receive the appointment or follow-up details immediately, so they know what happens next.",
  },
];

const COVERAGE = [
  ["After-hours coverage", "Let the receptionist answer evenings, weekends and holidays while your office keeps its normal daytime process."],
  ["Overflow coverage", "Your team answers first. The AI receptionist picks up only when everyone is busy or the call is not answered within the agreed time."],
  ["Full-time front line", "The receptionist answers every new call, gathers the right information and passes only the calls that need a person."],
];

const LEAVE = [
  "A rough view of how many new opportunities may be going unanswered",
  "The call types an AI receptionist could handle safely",
  "The calls that should reach a person",
  "Whether to start with after-hours, overflow or full coverage",
  "The baseline to measure it against, so you can tell whether it is worth it",
  "The one fix worth doing first, whether or not you hire us",
];

const FAQS = [
  {
    q: "Will callers know they are speaking with AI?",
    a: "The receptionist should not pretend to be a person. It can identify itself as a virtual receptionist while speaking naturally and helping the caller complete the next step. What matters most is that the caller receives an immediate, useful answer.",
  },
  {
    q: "What happens when it cannot answer a question?",
    a: "You decide the boundaries. Calls outside the approved process can be transferred to a person or captured with the information your team needs to respond.",
  },
  {
    q: "Do I need to change my phone number?",
    a: "We confirm the phone setup with you in writing before anything goes live. In the pilot, the receptionist works with the number customers already call rather than forcing the company to advertise a new number.",
  },
  {
    q: "Will it work with our calendar or scheduling software?",
    a: "Kortex reviews the scheduling process before recommending the setup. Where a dependable connection is available, the receptionist can book against real availability. Otherwise, Kortex will explain the safest handoff.",
  },
  {
    q: "Can we listen to the calls?",
    a: "We confirm the recording, transcript, consent and retention rules with you in writing before anything goes live. The pilot keeps call records for review, within those rules, so you can see what happened and improve the instructions.",
  },
  {
    q: "How quickly can we start?",
    a: "It depends on the setup. The timeline is set out in the proposal and agreed with you before any work starts.",
  },
  {
    q: "What does it cost?",
    a: "It depends on call volume and what the receptionist needs to do. Kortex quotes a per-project fee after design, with the expected monthly running cost shown. The free Straight Talk call is where we check whether the likely recovered opportunity justifies the cost before recommending a setup.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Receptionist",
    serviceType: "AI call answering and appointment booking",
    description:
      "Stop sending ready-to-book customers to voicemail. An AI receptionist built into an AI + Automation platform you own: it answers, qualifies and books by your rules, and hands the rest to a person.",
    url: `${SITE}/ai-receptionist`,
    provider: {
      "@type": "Organization",
      name: "Kortex Consulting",
      url: SITE,
      telephone: "+1-301-889-8546",
    },
    areaServed: "US",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function V1AiReceptionistPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 01 — hero */}
      <section className="rcp-hero rcp-dark">
        <div className="grid-overlay" />
        <div className="rcp-hero-grid">
          <div>
            <p className="eyebrow"><span /> CALLS AND BOOKINGS &middot; PART OF A PLATFORM YOU OWN</p>
            <h1>When your team cannot pick up, <em>your next customer still needs an answer.</em></h1>
            <p className="rcp-lede">
              Kortex builds the AI receptionist into a custom AI + Automation platform you own. It
              answers the call, finds out what the customer needs and books the right job by your
              rules&mdash;even after hours or while your team is already busy. Anything outside
              those rules goes to a person.
            </p>
            <div className="actions">
              <a className="button" href="#review-form">Request a Straight Talk call <Arrow /></a>
              <a className="inline-link" href="#hear-a-call">Read a sample call <Arrow /></a>
            </div>
            <p className="rcp-support">
              Automation where it works. AI where it earns its place. You where it matters. We
              will help you see which calls an AI receptionist could safely handle.
            </p>
            <p className="rcp-status">
              <b>Where this stands:</b> no client is shown running it yet. It starts as an after-hours
              or overflow pilot on the number your customers already call, measured on real calls
              before anything else changes.
            </p>
            <ul className="rcp-trust">
              <li><Check /> KEEP YOUR NUMBER</li>
              <li><Check /> USE YOUR EXISTING CALENDAR</li>
              <li><Check /> TRANSFER URGENT CALLS TO A HUMAN</li>
            </ul>
          </div>
          <aside className="rcp-callcard" aria-label="Sample call progress">
            <div className="rcp-callcard-top"><span>SAMPLE CALL</span><i /><i /><i /></div>
            <ol className="rcp-flow">
              <li><span>INCOMING CALL</span><p>Commercial HVAC inquiry &middot; 8:42 PM</p></li>
              <li><span>ANSWERED</span><p>Answered by the virtual receptionist</p></li>
              <li><span>QUALIFIED</span><p>No safety hazard &middot; Existing rooftop unit &middot; Service area confirmed</p></li>
              <li><span>BOOKED</span><p>Tomorrow &middot; 8:00-10:00 AM</p></li>
              <li><span>CONFIRMED</span><p>Appointment details sent by text</p></li>
            </ol>
          </aside>
        </div>
      </section>

      {/* 02 — the problem */}
      <section className="rcp-problem section-pad">
        <div className="rcp-problem-grid">
          <div>
            <p className="section-index">A MISSED CALL IS RARELY A CUSTOMER WHO WAITS</p>
            <h2>If you do not answer, <em>the next contractor may.</em></h2>
            <div className="rcp-problem-copy">
              <p>The office is helping another customer. Your technician is on a job. The call comes after hours. Or three people call at once.</p>
              <p>The caller does not know why nobody answered. They only know they need help now.</p>
              <p>Voicemail asks them to wait. Many new customers keep calling until someone picks up.</p>
            </div>
            <p className="rcp-moments-label">COMMON MOMENTS WHEN WORK GETS LOST</p>
            <ul className="rcp-moments">
              {MOMENTS.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <p className="rcp-closing">
              You may already be paying to generate the lead. The loss happens in the few seconds
              between the ring and the answer.
            </p>
          </div>
          {/* Live-ready walk B.3: no photo slot (no authentic photo exists); the coded call log carries the point. */}
          <figure className="rcp-calllog" aria-label="Sample call log: three calls after hours, none answered">
            <figcaption><span>CALL LOG &middot; AFTER HOURS</span><span className="rcp-calllog-tag">SAMPLE DATA</span></figcaption>
            <ul>
              {[["New customer", "7:18 PM", "21 seconds"], ["New customer", "7:41 PM", "34 seconds"], ["Unknown caller", "8:02 PM", "12 seconds"]].map(([who, t, len]) => (
                <li key={t}>
                  <div><span>{who} &middot; {t}</span><strong>No answer</strong></div>
                  <small>Call ended after {len}</small>
                </li>
              ))}
            </ul>
            <p>Three people who wanted work done, and nobody picked up.</p>
          </figure>
        </div>
      </section>

      {/* 03 — hear a call */}
      <section id="hear-a-call" className="rcp-hear rcp-dark section-pad">
        <p className="section-index amber">NOT VOICEMAIL. NOT A MESSAGE FOR TOMORROW.</p>
        <h2>The caller gets an answer <em>before they hang up.</em></h2>
        <div className="rcp-audio" role="group" aria-label="Sample call">
          <div className="rcp-audio-meta">
            <strong>Read a sample call</strong>
            <span>SAMPLE CALL &middot; TRANSCRIPT BELOW</span>
          </div>
        </div>
        <div className="rcp-transcript">
          <p className="rcp-transcript-label">SAMPLE CALL &middot; TRANSCRIPT</p>
          {TRANSCRIPT.map(([who, line], i) => (
            <div className={who === "Receptionist" ? "rcp-line rcp-line-r" : "rcp-line"} key={i}>
              <span>{who.toUpperCase()}</span>
              <p>{line}</p>
            </div>
          ))}
        </div>
        <p className="rcp-hear-support">
          For calls outside its instructions, the receptionist transfers or collects the
          information your team needs. You decide the rules.
        </p>
      </section>

      {/* 04 — what it handles */}
      <section className="rcp-caps section-pad">
        <p className="section-index">ONE CALL. THE NEXT STEP COMPLETED.</p>
        <h2>It does more than <em>take a message.</em></h2>
        <div className="rcp-cap-grid">
          {CAPS.map((c) => (
            <article key={c.t}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{c.d.map((d) => <path key={d} d={d} />)}</svg>
              <h3>{c.t}</h3>
              <p>{c.p}</p>
            </article>
          ))}
        </div>
        <p className="rcp-outcome">
          The customer gets an answer. Your team gets a useful record. The opportunity does not
          sit in voicemail waiting for tomorrow.
        </p>
        {/* Quiet cross-link — the customer-service page owns its own argument. */}
        <p className="rcp-outcome">
          Requests keep coming after the call? <a className="inline-link" href={v1("/ai-customer-service")}>SEE AI CUSTOMER SERVICE <Arrow /></a>
        </p>
      </section>

      {/* 05 — start small */}
      <section className="rcp-start rcp-dark section-pad">
        <p className="section-index amber">YOU DO NOT HAVE TO HAND OVER EVERY CALL ON DAY ONE</p>
        <h2>Start with the calls your team <em>cannot answer today.</em></h2>
        <div className="rcp-cover-grid">
          {COVERAGE.map(([t, p], i) => (
            <article className={i === 0 ? "rcp-cover featured" : "rcp-cover"} key={t}>
              <span className="rcp-cover-index">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <p className="rcp-quiet">Start where calls are being lost. Expand only after it works.</p>
        <p className="rcp-start-closing">
          For most businesses, the safest first step is after-hours or overflow coverage. Prove it
          on real calls before expanding.
        </p>
      </section>

      {/* 06 — free missed-call review */}
      <section className="rcp-review section-pad">
        <div className="rcp-review-grid">
          <div>
            <p className="section-index">START WITH THE NUMBERS YOU ALREADY HAVE</p>
            <h2>See what unanswered calls may be <em>costing your business.</em></h2>
            <p className="rcp-calc-link"><Link href="/v1/tools/missed-calls">Or run your own numbers first — the missed-call calculator <Arrow /></Link></p>
            <p className="rcp-review-lede">
              On a free 30-minute Straight Talk call with the person who would build it, we look at
              your current call volume, missed calls, after-hours demand and average job value.
            </p>
            <p className="rcp-leave-label">ON THE CALL, WE WILL LOOK AT:</p>
            <ul className="rcp-leave">
              {LEAVE.map((t) => <li key={t}><Check /> {t}</li>)}
            </ul>
            <p className="rcp-honest">If the numbers do not support it, we will tell you.</p>
            <div className="actions">
              <a className="button" href="#review-form">Request a Straight Talk call <Arrow /></a>
              <Link className="inline-link" href="/v1/fit-check">Or take the AI + Automation Fit Check <Arrow /></Link>
            </div>
            <p className="rcp-reassure">FREE &middot; 30 MINUTES &middot; NO OBLIGATION</p>
          </div>
          <aside className="rcp-calc">
            <span className="rcp-calc-tag">WORKED EXAMPLE &middot; MADE-UP NUMBERS &middot; YOURS GO IN ON THE CALL</span>
            <div className="rcp-calc-rows">
              <div><span>Missed calls per month</span><strong>20</strong></div>
              <i>&times;</i>
              <div><span>Booking rate</span><strong>30%</strong></div>
              <i>&times;</i>
              <div><span>Average job value</span><strong>$450</strong></div>
              <i>=</i>
              <div className="rcp-calc-result"><span>Estimated opportunity connected to unanswered calls, at these example numbers</span><strong>$2,700/mo</strong></div>
            </div>
            <Link className="button rcp-calc-btn" href="/v1/tools/missed-calls">Run your own numbers <Arrow /></Link>
          </aside>
        </div>
      </section>

      {/* 07 — proof: not rendered until a real, approved client result exists
          (placeholder block removed from the live page 3 Dec 2026). */}

      {/* 08 — faq */}
      <section className="rcp-faq faq section-pad" id="faq">
        <div className="faq-heading"><h2>Frequently asked questions</h2><i /></div>
        <div className="faq-grid">
          {FAQS.map((f, i) => (
            <details key={f.q} name="rcp-faq">
              <summary><span>0{i + 1}</span>{f.q}<i /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 09 — final cta and form. Full-bleed amber slab (home contact-slab
          convention): the page's only full-accent surface — ink type on amber,
          the form riding as a dark card. */}
      <section id="review-form" className="rcp-final">
        <div className="rcp-final-grid">
          <div className="rcp-final-copy">
            <p className="eyebrow"><span /> START WITH THE CALLS YOU ARE LOSING TODAY</p>
            <h2>Find out whether an AI receptionist is worth it for you.</h2>
            <p>
              We will look at the calls your team cannot answer, what one booked job is worth and
              which call types could be handled without changing the rest of your operation.
            </p>
            <a className="direct-call" href="tel:+13018898546">CALL (301) 889-8546</a>
          </div>
          <form className="rcp-form" aria-label="Straight Talk call request">
            <p className="rcp-form-heading">Where are calls being missed?</p>
            <fieldset>
              <legend>STEP 1 &mdash; YOUR CALL PROBLEM</legend>
              <div className="rcp-form-row">
                <label>Company name<input type="text" name="company" autoComplete="organization" /></label>
                <label>Website<input type="text" name="website" inputMode="url" /></label>
              </div>
              <label>Type of business<input type="text" name="businessType" /></label>
              <label>When are most calls missed?
                <select name="whenMissed" defaultValue="">
                  <option value="" disabled>Select one</option>
                  <option>Office hours</option>
                  <option>After hours</option>
                  <option>Weekends</option>
                  <option>Call spikes</option>
                  <option>Not sure</option>
                </select>
              </label>
            </fieldset>
            <fieldset>
              <legend>STEP 2 &mdash; THE NUMBERS, IF KNOWN</legend>
              <div className="rcp-form-row">
                <label>Approximate calls per week <em>optional</em><input type="text" name="callsPerWeek" inputMode="numeric" /></label>
                <label>Average value of a booked job <em>optional</em><input type="text" name="jobValue" inputMode="numeric" /></label>
              </div>
              <label>Current phone or scheduling system <em>optional</em><input type="text" name="currentSystem" /></label>
            </fieldset>
            <fieldset>
              <legend>STEP 3 &mdash; CONTACT DETAILS</legend>
              <label>Name<input type="text" name="name" autoComplete="name" /></label>
              <div className="rcp-form-row">
                <label>Email<input type="email" name="email" autoComplete="email" /></label>
                <label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
              </div>
            </fieldset>
            <button className="button" type="submit">Request a Straight Talk call <Arrow /></button>
            <p className="rcp-form-note">
              We read what you send and reply within one business day to arrange your free 30-minute Straight Talk call.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
