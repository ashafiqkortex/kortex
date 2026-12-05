import Link from "next/link";
import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { ContactForm } from "@/components/v1/contact-form";
import { Arrow } from "@/components/v1/icons";
import "./contact.css";
import { KXT } from "@/components/v1/kxt";

export const metadata: Metadata = withShare({
  title: "Request a Straight Talk Call | Kortex",
  description:
    "Call (301) 889-8546 or request a free 30-minute Straight Talk call with the person who would build your system. Leave with the one fix worth doing first.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/contact" },
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Kortex Consulting",
  url: "https://kortexconsulting.com",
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
};

const WHAT_HAPPENS = [
  ["Tell us what stings", "In your own words: a number you can't trust, a process that stalls, information nobody can find, a gap your software and consultants haven't closed."],
  ["We find where it stops", "Usually a handful of places: information typed twice, buried in documents, or waiting on a person or an approval."],
  ["You get the map either way", "The one fix worth doing first, and whether it needs AI, automation or neither, whether or not you work with us. If off-the-shelf is your answer, we'll say which one."],
];

// Challenges we have built systems for. Names and details withheld except Hot & Cold (permission on file).
const CHALLENGES = [
  ["Operations", "\u201cWe were running a multimillion dollar business on spreadsheets.\u201d Hot & Cold, union mechanical contractor"],
  ["Finance", "Every figure in the books needed a source document anyone could open and check."],
  ["Sales", "The forecast said one thing. The buyers' own emails said another."],
  ["Legal", "Evidence for a dispute sat across mailboxes and drives, in two languages, with deadlines approaching."],
  ["Leadership", "Projects kept slipping, and the warning signs were in the history all along."],
  ["Already tried AI", "Answers nobody could check, and no rules on what the AI was allowed to do."],
];

export default function V1ContactPage() {
  return (
    <div className={KXT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="contact-hero">
        <div className="grid-overlay" />
        <p className="eyebrow"><span /> START WITH YOUR TOUGHEST CHALLENGE</p>
        <h1>Tell us about your toughest business challenge.</h1>
        <p className="contact-lede">
          A free 30-minute Straight Talk call with the person who would build it. Tell us what slows
          the business down, and leave with the one fix worth doing first, whether or not you hire
          us. Send a few lines below and we reply within one business day with times for the call.
        </p>
        <div className="contact-direct">
          <a className="contact-phone" href="tel:+13018898546">(301) 889-8546</a>
          <span>Business hours, and it goes to a person.</span>
        </div>
      </section>

      <section className="contact-body section-pad">
        <div className="contact-grid">
          <div className="contact-aside">
            <p className="section-index">WHAT THE CALL IS</p>
            <div className="steps">
              {WHAT_HAPPENS.map(([title, copy], i) => (
                <div className="s" key={title}>
                  <div className="k">{i + 1}</div>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </div>
              ))}
            </div>

            <div className="contact-card">
              <strong>CHALLENGES WE HAVE BUILT SYSTEMS FOR</strong>
              <ul className="contact-challenges">
                {CHALLENGES.map(([fn, text]) => (
                  <li key={fn}><span>{fn}</span>{text}</li>
                ))}
              </ul>
            </div>

            <div className="contact-card">
              <strong>SEE HOW WE WORK FIRST</strong>
              <p>
                A short walk through how we work for a small business, a mid-market company and an
                enterprise: what we look at, what we build, and the proof you get at each step.
              </p>
              <Link className="button ghost" href="/v1/how-we-work">See how we work <Arrow /></Link>
            </div>

            <div className="contact-card">
              <strong>FOR IT, SECURITY AND PROCUREMENT</strong>
              <p>
                Where the system runs, who owns the code and data, how access and records work, and what
                is agreed in writing before we start.
              </p>
              <Link className="button ghost" href="/v1/security">Security, hosting and data <Arrow /></Link>
            </div>

            <div className="contact-details">
              <div>
                <span>CALL</span>
                <a href="tel:+13018898546">(301) 889-8546</a>
              </div>
              <div>
                <span>EMAIL</span>
                <a href="mailto:hello@kortexconsulting.com">hello@kortexconsulting.com</a>
              </div>
              <div>
                <span>OFFICE</span>
                <address>6604 Millwood Rd<br />Bethesda, MD 20817</address>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="contact-close">
        <div className="grid-overlay" />
        <h2>Not sure it&apos;s us?</h2>
        <p>
          Plenty of companies are better off with something off the shelf, and some of what gets
          sold as an AI problem is an undefined process wearing an AI costume. We&apos;d rather
          say that on the first call than three months in. Not ready to talk? Take the two-minute
          Fit Check and see where AI + Automation fits in your business, and where it doesn&apos;t.
        </p>
        <Link className="button ghost" href="/v1/fit-check">Take the AI + Automation Fit Check <Arrow /></Link>
      </section>
    </div>
  );
}
