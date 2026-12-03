import Link from "next/link";
import { HOME as V2, CtaBand } from "./home-v2-links";
import { HeroAsk } from "./hero-ask";
import { Journey } from "./journey";

// Home page (merged from the /v2 preview, 2 Dec 2026). Claims rules (SYNTHESIS.md, 1 Dec 2026):
//  - No absolutes ("every", "always", "never") about what our systems do.
//  - Own-system numbers carry their label: measured on systems we built and run, not client results.
//  - $500K+ is approved by Hot & Cold (Asim, 2 Dec 2026) and keeps its company-wide qualifier.
//  - Photo slots stay marked until real, permitted photos arrive. No stock, no AI images.

// Unquoted cards: cross-industry frictions from research-2026-12-03/industries/SYNTHESIS.md §2 (plain statements).
const PROBLEMS: [string, string, string][] = [
  ["Operations", "“Every job gets typed three times.”", "/v1/solutions/operations"],
  ["Operations", "“The answer is in there somewhere: an email, a PDF, a drawer.”", "/v1/solutions/operations"],
  ["Owner", "“I’m back to quoting and invoicing in the evenings and weekends.”", "/v1/solutions/operations"],
  ["Finance", "“QuickBooks runs the office, and nothing talks to it.”", "/v1/solutions/finance"],
  ["Finance", "“We don’t trust our own receivables number.”", "/v1/solutions/finance"],
  ["Finance", "Finished work doesn’t always get billed, or paid.", "/v1/solutions/finance"],
  ["Sales", "“It just became four different CRMs, and I’m the one updating them.”", "/v1/solutions/revenue"],
  ["Legal", "“Nobody can find what we agreed to in that contract.”", "/v1/solutions/legal"],
  ["Legal", "“Our evidence is spread across mailboxes and drives.”", "/v1/solutions/legal"],
  ["Operations", "Work stalls on a missing document, and nobody owns the chase.", "/v1/solutions/operations"],
  ["Office", "Every request lands on one overloaded person, and small promises slip.", "/v1/solutions/operations"],
  ["Leadership", "“Projects slip, and we find out when it’s too late.”", "/v1/solutions/operations"],
  ["Leadership", "“When our ops manager leaves, the know-how walks out.”", "/v1/solutions/knowledge"],
  ["Customer service", "“Customers ask the same five questions all day.”", "/v1/solutions/support"],
  ["People", "“New hires take months to learn where everything is.”", "/v1/solutions/knowledge"],
  ["Already tried AI", "“We spend more time checking the AI’s work than doing it ourselves.”", "#daytwo"],
  ["Already tried AI", "“It was fine on the sample files. On our real files, it made numbers up.”", "#daytwo"],
  ["Already tried AI", "“Everyone uses a different AI tool, and nobody knows what’s true.”", "#daytwo"],
];

// Measured on systems we built and run ourselves (sources checked 2 Dec 2026). Never client results.
const PROOF: [string, string, string][] = [
  ["19,547", "financial figures, each one linked to the document it came from", "Every number your controller signs can be traced."],
  ["11,360", "emails read and indexed in 57 minutes, with 0 errors, for $10.22 of AI", "Years of email become searchable in an afternoon."],
  ["$19.26", "for 15,595 AI calls in a day. Cheap models for routine work.", "AI cost you can see, per day, per task."],
  ["1,297", "project slips found in nearly 5 years of task history. Half gave a warning before the due date.", "Late projects show up while you can still act."],
  ["529,396", "passages of company documents searchable, each answer citing its source", "Built to grow from one team to the whole company."],
  ["149 s", "to restore a whole server from backup, in a timed drill", "If something breaks, you’re back in minutes."],
];

export default function KortexHomeV2() {
  return (
    <div className="kx2 kxv1">
      <div className="wrap">
        <section className="kx-hero" id="top">
          <svg className="mesh" viewBox="0 0 1280 620" preserveAspectRatio="none" aria-hidden="true">
            <g stroke="#F0A020" strokeWidth="1" fill="none" opacity=".35">
              <path d="M640 90 L820 40 L1010 120 L1240 60" /><path d="M820 40 L900 260 L1010 120" />
              <path d="M900 260 L1180 330 L1240 60" /><path d="M640 560 L900 260" />
            </g>
            <g fill="#F0A020"><circle cx="820" cy="40" r="3" /><circle cx="1010" cy="120" r="3" /><circle cx="900" cy="260" r="4" /><circle cx="1180" cy="330" r="3" /><circle cx="1240" cy="60" r="2.5" /></g>
          </svg>
          <div style={{ position: "relative" }}>
            <h1>AI + Automation that knows your business. <span>Built as a platform you own.</span></h1>
            <p className="lede">We build custom AI + Automation platforms around your documents, systems and teams. Every answer shows its source, so nobody re-checks the AI. It works inside the tools your people already use, risky steps wait for your approval, and the code and data are yours.</p>
            <div className="ctas">
              <Link className="btn solid" href={V2.fitCheck}>Take the AI + Automation Fit Check</Link>
              <Link className="btn" href={V2.book}>Book a Straight Talk call</Link>
            </div>
            <p className="note">Free. Pick your company size, answer eight questions. Your result shows on screen, no email needed.</p>
          </div>
          <figure style={{ margin: 0, position: "relative" }}>
            <span className="tag">SAMPLE DATA · ONE PLATFORM, A VIEW PER ROLE</span>
            <HeroAsk />
          </figure>
        </section>
      </div>

      <section className="client sec" id="work">
        <div className="wrap cgrid">
          <figure className="photo" style={{ margin: 0, minHeight: 600 }}>
            <div className="ph">[REAL PHOTO · Hot &amp; Cold technician in a mechanical room,<br />finishing a ticket on their phone]</div>
            <div className="phone" role="img" aria-label="Job ticket screen from the app we built for Hot and Cold">
              <div className="grab" />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 }}><b style={{ fontSize: 15 }}>Ticket 24-018</b><span className="pill">● Saved on phone</span></div>
              <div style={{ fontSize: 12, color: "var(--paper-ink2)" }}>No signal. Sends when you&rsquo;re back in range.</div>
              <div className="prow"><span>Pipefitter, journeyman</span><span>6.5 h</span></div>
              <div className="prow"><span>Overtime</span><span>1.0 h</span></div>
              <div className="prow"><span>Wage class</span><span>Set at entry</span></div>
              <div className="prow" style={{ border: 0 }}><span>Parts photos</span><span>2 attached</span></div>
            </div>
          </figure>
          <div>
            <p className="mono" style={{ color: "var(--paper-teal)", letterSpacing: ".08em", margin: 0 }}>LIVE TODAY · UNION MECHANICAL CONTRACTOR</p>
            <h2>Hot &amp; Cold ran the office on spreadsheets. Now each job is typed once.</h2>
            <p className="sub">One system for field tickets, union payroll and the books, built around how their crews already work.</p>
            <dl className="facts">
              <div><dt>Payroll</dt><dd>Union wage class applied as hours go in, not fixed at payroll time.</dd></div>
              <div><dt>Books</dt><dd>Fringe benefits reconciled to QuickBooks every month.</dd></div>
              <div><dt>Field</dt><dd>Tickets work offline and sync when the phone finds signal.</dd></div>
              <div><dt>Next</dt><dd>Fleet and fuel tracking: built, rolling out now.</dd></div>
            </dl>
            <blockquote className="q">&ldquo;We were running a multimillion dollar business on spreadsheets, which is insane.&rdquo;<span className="qby">COO, Hot &amp; Cold Corporation</span></blockquote>
            <p className="sub" style={{ marginTop: 24, fontSize: 15 }}><b style={{ color: "var(--paper-ink)" }}>More than $500,000 saved</b> for companies across Kortex engagements, through operational-efficiency improvements.</p>
            <Link className="more" href={V2.work}>Read the Hot &amp; Cold story →</Link>
            <Link className="more" href="/v1/work" style={{ marginLeft: 24 }}>See all six pieces of our work →</Link>
          </div>
        </div>
      </section>

      <section className="sec" id="problems">
        <div className="wrap">
          <p className="kx-eyebrow">Start with the problem, not the technology</p>
          <h2>Which one sounds like you?</h2>
          <p className="sub">Pick the one that stings. We&rsquo;ll show you what it costs and what fixing it looks like.</p>
          <div className="plist grid">
            {PROBLEMS.map(([d, s, href]) => (
              <Link className="prob" href={href} key={s}><span className="d">{d}</span><span className="s">{s}</span><span className="g">This is us →</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="dark2 sec" id="daytwo">
        <div className="wrap">
          <div className="dgrid">
            <div>
              <p className="kx-eyebrow">If you already tried AI</p>
              <h2>Your AI didn&rsquo;t fail. Nobody engineered day two.</h2>
              <p className="sub" style={{ fontSize: 18 }}>The demo worked. Then it met real customers, real data and a real Monday morning. What was missing was the engineering around the AI.</p>
              <p className="sub" style={{ fontSize: 18, color: "var(--ink)", marginTop: 14 }}><b>We build that part.</b> We build your AI to keep working on day 400, not just day one, and to grow with your business.</p>
            </div>
            <div>
              <p className="mono" style={{ margin: "0 0 10px" }}>THE QUESTIONS NOBODY ASKED</p>
              <div className="qs">
                <p><b>Does it work on our real data?</b>The demo used clean examples. Your business doesn&rsquo;t.</p>
                <p><b>What happens on day two?</b>When the data changes, or the person who built it moves on.</p>
                <p><b>Where did that answer come from?</b>Without a source you can check, nobody trusts it.</p>
                <p><b>What is it allowed to do?</b>Without rules, it does what it guesses you meant.</p>
                <p><b>Who looks after it?</b>Someone has to watch it, fix it and improve it next month.</p>
                <p><b>Is it worth what it costs?</b>Without a baseline, nobody can say what it saved.</p>
              </div>
            </div>
          </div>
          <div className="jr-head">
            <h3>How we make sure it solves the right problem, is worth what it costs, and keeps working.</h3>
            <p className="sub">No promises you can&rsquo;t check. Each step ends with something you can see.</p>
          </div>
          <Journey />
          <p style={{ marginTop: 18 }}><Link className="more" href="/v1/process">Our process, step by step, with what you receive at each →</Link></p>
        </div>
      </section>

      <section className="sec" id="decide">
        <div className="wrap">
          <p className="kx-eyebrow">Not everything needs AI</p>
          <h2>Automation where it works. AI where it earns its place. You where it matters.</h2>
          <div className="lanes">
            <div className="lane"><div className="kk" style={{ color: "var(--ink2)" }}>Automation</div><h3>Rules, maths, moving data</h3><p>Cheaper, faster, and it gives the same answer twice. Most of your work lands here.</p><ul><li>Each job typed once, used everywhere</li><li>Invoices raised the moment work is signed off</li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--teal)" }}>AI + Automation</div><h3>Your whole business, connected</h3><p>Contracts, emails, bills, messages and systems, read and linked, so you see how each one moves revenue, progress, productivity and cost. Every answer shows its source.</p><div className="outc"><span>Revenue</span><span>Progress</span><span>Productivity</span><span>Cost</span></div><ul><li>&ldquo;What did we agree to in contract 2207?&rdquo;</li><li>&ldquo;Which late invoices are holding up cash?&rdquo;</li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--amber)" }}>You stay in control</div><h3>Your rules, your approvals</h3><p>AI and automation prepare the work. Your rules decide who signs off on money, prices, contracts and anything hard to undo. Every step is logged.</p><ul><li>Supplier payment over your limit: owner approves</li><li>Quote below your margin floor: sales lead approves</li></ul></div>
          </div>
        </div>
      </section>

      <section className="sec" id="proof" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kx-eyebrow">Proof from systems we run ourselves</p>
          <h2>Numbers we measured, not numbers we hope for.</h2>
          <div className="pg pg6">
            {PROOF.map(([n, what, why]) => (
              <div key={n}><div className="n">{n}</div><p>{what}</p><p className="why">{why}</p></div>
            ))}
          </div>
          <p className="mono" style={{ margin: "6px 0 0" }}>Measured on systems we built and run ourselves, May to November 2026. Not client results.</p>
        </div>
      </section>

      <section style={{ paddingBottom: 96 }}>
        <div className="wrap field">
          <figure className="photo" style={{ margin: 0, aspectRatio: "4 / 3" }}><div className="ph">[REAL PHOTO · the office:<br />dispatcher with job board]</div></figure>
          <figure className="photo" style={{ margin: 0, aspectRatio: "4 / 3" }}><div className="ph">[REAL PHOTO · a service truck<br />on a job site]</div></figure>
          <figure className="photo" style={{ margin: 0, aspectRatio: "4 / 3" }}><div className="ph">[REAL PHOTO · walking a job<br />with the owner]</div></figure>
        </div>
        <p className="wrap mono" style={{ paddingTop: 14, margin: "0 auto" }}>Every system starts with a walk through the real work: the truck, the office, the month-end close.</p>
      </section>

      <section className="dark2 sec" id="start">
        <div className="wrap">
          <p className="kx-eyebrow">Not ready for a project? Don&rsquo;t start one.</p>
          <h2>Two free ways to get a straight answer.</h2>
          <div className="offer">
            <div className="o"><div className="p">Free · 2 minutes</div><h3>AI + Automation Fit Check</h3><p>Pick your company size and answer eight questions. See which parts of your business need AI, which need automation, and which to leave alone.</p><Link className="btn" href={V2.fitCheck}>Take the Fit Check</Link></div>
            <div className="o main"><div className="p">Free · 30 minutes</div><h3>Straight Talk call</h3><p>Talk it through with the person who would build it. Leave with the one fix worth doing first, whether or not you hire us.</p><Link className="btn solid" href={V2.book}>Book a Straight Talk call</Link></div>
          </div>
          <p className="sub" style={{ marginTop: 24 }}><b style={{ color: "var(--ink)" }}>Then, if it&rsquo;s worth it:</b> we quote the build, hand you the system to own, and keep it running for you only if you want us to.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap own">
          <div>
            <h2>Yours to own. Run by us if you want.</h2>
            <p className="sub">Your code, your data, no per-seat rent. If you ever leave us, you keep everything.</p>
            <p className="sub" style={{ marginTop: 14 }}>Small by design: the person who advises you is the person who builds it, and the person who answers when you call.</p>
          </div>
          <div>
            <p className="mono" style={{ margin: "0 0 10px" }}>FOR YOUR IT AND LEGAL TEAM</p>
            <ul className="check">
              <li>Code, data and architecture are yours, in writing</li>
              <li>AI answers show the source they came from</li>
              <li>Approval steps on anything risky or hard to undo</li>
              <li>Where your data lives, and whether any model may learn from it, is agreed in writing before we start</li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
