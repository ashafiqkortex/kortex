import type { Metadata } from "next";
import Link from "next/link";
import { V2, CtaBand } from "@/components/v2/chrome";

// Claims rules for this page (SYNTHESIS.md, 1 Dec 2026):
//  - No absolutes ("every", "always", "never") about what our systems do.
//  - Own-system numbers carry their label: measured on systems we built and run, not client results.
//  - $500K+ is approved by Hot & Cold (Asim, 2 Dec 2026) and keeps its company-wide qualifier.
//  - Photo slots stay marked until real, permitted photos arrive. No stock, no AI images.
export const metadata: Metadata = {
  title: "Kortex | AI where it pays, plain software where it doesn't",
  description:
    "Most of your business doesn't need AI. The part that does needs it built right. Kortex decides what AI may do, what software must check and what stays your call, then builds it into the tools you use.",
  alternates: { canonical: "https://kortexconsulting.com/v2" },
  robots: { index: false, follow: false },
};

const PROBLEMS: [string, string, string][] = [
  ["Operations", "“Every job gets typed three times.”", V2.fitCheck],
  ["Finance", "“QuickBooks runs the office, and nothing talks to it.”", V2.fitCheck],
  ["Finance", "“We don’t trust our own receivables number.”", V2.fitCheck],
  ["Sales", "“Our CRM doesn’t match reality.”", V2.fitCheck],
  ["Leadership", "“When our ops manager leaves, the know-how walks out.”", V2.fitCheck],
  ["Already tried AI", "“We bought AI. Nothing changed.”", "#daytwo"],
];

const LOOP = [
  ["Decide", "software, AI or you"],
  ["Build", "into tools you use"],
  ["Guard", "rules and approvals"],
  ["Trace", "answers show sources"],
  ["Run", "watched, problems shown"],
  ["Evolve", "monthly, as you grow"],
];

export default function V2Home() {
  return (
    <div>
      <div className="wrap">
        <section className="hero" id="top">
          <svg className="mesh" viewBox="0 0 1280 620" preserveAspectRatio="none" aria-hidden="true">
            <g stroke="#F0A020" strokeWidth="1" fill="none" opacity=".35">
              <path d="M640 90 L820 40 L1010 120 L1240 60" /><path d="M820 40 L900 260 L1010 120" />
              <path d="M900 260 L1180 330 L1240 60" /><path d="M640 560 L900 260" />
            </g>
            <g fill="#F0A020"><circle cx="820" cy="40" r="3" /><circle cx="1010" cy="120" r="3" /><circle cx="900" cy="260" r="4" /><circle cx="1180" cy="330" r="3" /><circle cx="1240" cy="60" r="2.5" /></g>
          </svg>
          <div style={{ position: "relative" }}>
            <h1>Most of your business doesn&rsquo;t need AI. <span>The part that does needs it built right.</span></h1>
            <p className="lede">We decide what AI may do, what plain software must check, and what stays your call. Then we build it into the tools you already use.</p>
            <div className="ctas">
              <Link className="btn solid" href={V2.fitCheck}>Take the 2-minute AI Fit Check</Link>
              <Link className="btn" href={V2.book}>Book a Straight Talk call</Link>
            </div>
            <p className="note">Free. Six questions. Your result shows on screen, no email needed.</p>
          </div>
          <figure style={{ margin: 0, position: "relative" }}>
            <span className="tag">SAMPLE DATA · A SYSTEM WE BUILT</span>
            <div className="app" role="img" aria-label="A supplier bill checked against the books: AI read the bill, software found a 730 dollar difference, a person decides">
              <div className="apphd"><b>Supplier bill 1042 · Velvet Comet Supplies</b><span className="mono">checked 2 min ago</span></div>
              <div className="steps">
                <div><b style={{ color: "var(--teal)" }}>AI</b>Read the PDF bill</div>
                <div><b>Software</b>Compared it to the books</div>
                <div><b style={{ color: "var(--amber)" }}>You</b>Decide what to pay</div>
              </div>
              <div className="cmp">
                <div className="box"><div className="mono">THE BOOKS SAY</div><div className="big">$4,850.00</div></div>
                <div className="box"><div className="mono">THE BILL SAYS</div><div className="big">$4,120.00</div><span className="src">↗ bill-1042.pdf · line 6</span></div>
              </div>
              <div className="diff"><b>$730.00 apart.</b> Freight is on the books but not on the bill.</div>
              <div className="act"><span>Ask the supplier</span><span className="ok">Pay $4,120.00</span></div>
            </div>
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
            <blockquote className="q">&ldquo;We were running a multimillion dollar business on spreadsheets, which is insane.&rdquo;<footer>COO, Hot &amp; Cold Corporation</footer></blockquote>
            <p className="sub" style={{ marginTop: 24, fontSize: 15 }}><b style={{ color: "var(--paper-ink)" }}>More than $500,000 saved</b> for companies across Kortex engagements, through operational-efficiency improvements.</p>
            <Link className="more" href={V2.work}>Read the Hot &amp; Cold story →</Link>
          </div>
        </div>
      </section>

      <section className="sec" id="problems">
        <div className="wrap">
          <p className="eyebrow">Start with the problem, not the technology</p>
          <h2>Which one sounds like you?</h2>
          <p className="sub">Pick the one that stings. We&rsquo;ll show you what it costs and what fixing it looks like.</p>
          <div className="plist">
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
              <p className="eyebrow">If you already tried AI</p>
              <h2>Your AI didn&rsquo;t fail. Nobody engineered day two.</h2>
              <p className="sub" style={{ fontSize: 18 }}>The demo worked. Then it met real customers, real data and a real Monday morning. What was missing was the engineering around the AI.</p>
              <p className="sub" style={{ fontSize: 18, color: "var(--ink)", marginTop: 14 }}><b>We build that part.</b> We build your AI to keep working on day 400, not just day one, and to grow with your business.</p>
            </div>
            <div>
              <p className="mono" style={{ margin: "0 0 10px" }}>THE QUESTIONS NOBODY ASKED</p>
              <div className="qs">
                <p><b>What happens on day two?</b>When the data changes, or the person who built it moves on.</p>
                <p><b>Where did that answer come from?</b>Without a source you can check, nobody trusts it.</p>
                <p><b>What is it allowed to do?</b>Without rules, it does what it guesses you meant.</p>
                <p><b>Who looks after it?</b>Someone has to watch it, fix it and improve it next month.</p>
              </div>
            </div>
          </div>
          <div className="loop">
            <svg viewBox="0 0 1216 120" role="img" aria-label="Six steps: decide, build, guard, trace, run, then evolve, which loops back to decide">
              <path d="M40 50 H1176" stroke="#33353A" strokeWidth="2" />
              <path d="M1176 50 C1210 50 1210 108 1176 108 H40 C6 108 6 50 40 50" stroke="#F0A020" strokeWidth="1.5" fill="none" strokeDasharray="4 5" opacity=".6" />
              {LOOP.map(([t, s], i) => {
                const x = 40 + i * 227.2;
                const last = i === LOOP.length - 1;
                const anchor = i === 0 ? "start" : last ? "end" : "middle";
                return (
                  <g key={t} fontFamily="var(--font-geist-sans), system-ui, sans-serif">
                    {last && <circle cx={x} cy={50} r={12} fill="#F0A020" opacity=".25" />}
                    <circle cx={x} cy={50} r={7} fill={last ? "#F0A020" : "#E8E6E1"} />
                    <text x={x} y={26} textAnchor="middle" fontSize="17" fontWeight="600" fill={last ? "#F0A020" : "#E8E6E1"}>{t}</text>
                    <text x={x} y={82} textAnchor={anchor} fontSize="13" fill="#A8A7A3">{s}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      <section className="sec" id="decide">
        <div className="wrap">
          <p className="eyebrow">How we decide</p>
          <h2>Plain software where it works. AI where it earns its place. You where it matters.</h2>
          <div className="lanes">
            <div className="lane"><div className="kk" style={{ color: "var(--ink2)" }}>Plain software</div><h3>Maths, rules, moving data</h3><p>Cheaper, faster, and it gives the same answer twice. Most of your work lands here.</p><ul><li>Job typed once, used everywhere</li><li>Fringe totals checked</li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--teal)" }}>AI, built right</div><h3>Messy documents, questions</h3><p>Reading bills, explaining numbers, answering questions. Each answer shows its source.</p><ul><li>Reading supplier invoices</li><li>&ldquo;Where&rsquo;s my tech?&rdquo;</li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--amber)" }}>Your sign-off</div><h3>Money out, promises</h3><p>Anything hard to undo. The system prepares it, and a person approves it.</p><ul><li>Paying a supplier</li><li>Quoting a customer</li></ul></div>
          </div>
          <div className="pg">
            <div><div className="n">19,547</div><p>financial figures, each one linked to the document it came from</p></div>
            <div><div className="n">$19.26</div><p>for 15,595 AI calls in a day. Cheap models for routine work.</p></div>
            <div><div className="n">15, not 0</div><p>backups found after a safeguard caught a monitor&rsquo;s false &ldquo;nothing here&rdquo;</p></div>
          </div>
          <p className="mono" style={{ margin: "6px 0 0" }}>Measured on systems we built and run ourselves, August to December 2026. Not client results.</p>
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
          <p className="eyebrow">Not ready for a project? Don&rsquo;t start one.</p>
          <h2>Two free ways to get a straight answer.</h2>
          <div className="offer">
            <div className="o"><div className="p">Free · 2 minutes</div><h3>AI Fit Check</h3><p>Six questions. See which parts of your business need AI, which need plain software, and which to leave alone.</p><Link className="btn" href={V2.fitCheck}>Take the Fit Check</Link></div>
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
