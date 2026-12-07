import Link from "next/link";
import { HOME as V2, CtaBand } from "./home-v2-links";
import { HeroAsk } from "./hero-ask";
import { HeroMotion } from "./hero-motion";
import { Journey } from "./journey";
import { Day400 } from "./day-400";
import { CostBlock } from "./cost-block";
import { HOW_LONG, OWNER_IT } from "./answers";
import { WhereFromToggle, type WhereFrom } from "./where-from";
import { KX2 } from "@/components/v1/kx2";
import { HERO_IDEAS } from "./labels";
import { PROMISES, promiseHref } from "./promises";
import { ROLE_PATHS } from "./nav-data";
import { RealScreen, HOT_COLD_CAPTION } from "./real-screen";

// Home page (merged from the /v2 preview, 2 Dec 2026). Claims rules (SYNTHESIS.md, 1 Dec 2026):
//  - No absolutes ("every", "always", "never") about what our systems do.
//  - Own-system numbers carry their label: measured on systems we built and run, names withheld; most are not yet
//    released, so the footnote says so and points to /work, where each system carries its status (buyer walks, 5 Dec).
//  - $500K+ is approved by Hot & Cold (Asim, 2 Dec 2026) and keeps its company-wide qualifier.
//  - Photo slots stay marked until real, permitted photos arrive. No stock, no AI images.

// Unquoted cards: cross-industry frictions from research-2026-12-03/industries/SYNTHESIS.md §2 (plain statements).
const PROBLEMS: [string, string, string][] = [
  ["Operations", "“Every job gets typed three times.”", "/solutions/operations"],
  ["Operations", "“The answer is in there somewhere: an email, a PDF, a drawer.”", "/solutions/operations"],
  ["Owner", "“I’m back to quoting and invoicing in the evenings and weekends.”", "/solutions/operations"],
  ["Calls", "Calls ring out after hours or while everyone’s on a job, and the caller tries the next company.", "/ai-receptionist"],
  ["Finance", "“QuickBooks runs the office, and nothing talks to it.”", "/solutions/finance"],
  ["Finance", "“We don’t trust our own receivables number.”", "/solutions/finance"],
  ["Finance", "Finished work doesn’t always get billed, or paid.", "/solutions/finance"],
  ["Sales", "“It just became four different CRMs, and I’m the one updating them.”", "/solutions/revenue"],
  ["Legal", "“Nobody can find what we agreed to in that contract.”", "/solutions/legal"],
  ["Legal", "“Our evidence is spread across mailboxes and drives.”", "/solutions/legal"],
  ["Operations", "Work stalls on a missing document, and nobody owns the chase.", "/solutions/operations"],
  ["Office", "Every request lands on one overloaded person, and small promises slip.", "/solutions/operations"],
  ["Leadership", "“Projects slip, and we find out when it’s too late.”", "/solutions/operations"],
  ["Leadership", "“When our ops manager leaves, the know-how walks out.”", "/solutions/knowledge"],
  ["Customer service", "“Customers ask the same five questions all day.”", "/solutions/support"],
  ["People", "“New hires take months to learn where everything is.”", "/solutions/knowledge"],
  ["Already tried AI", "“We spend more time checking the AI’s work than doing it ourselves.”", "#daytwo"],
  ["Already tried AI", "“It was fine on the sample files. On our real files, it made numbers up.”", "#daytwo"],
  ["Already tried AI", "“Everyone uses a different AI tool, and nobody knows what’s true.”", "#daytwo"],
];

// Measured on systems we built and run, names withheld (sources checked 2 Dec 2026). The 4th field names the
// system and its status where the work page cites the figure (19,547: /solutions/finance#built).
const PROOF: [string, string, string, [string, string]?, WhereFrom?][] = [
  ["19,547", "financial figures, each one linked to the document it came from", "Figures link back to the document they came from, so a controller can check before signing.", ["/solutions/finance#built", "Finance & approvals · built and tested"]],
  ["$19.26", "for 15,595 AI calls in a day.", "AI cost you can see, per day, per task.", undefined,
    { rows: [["Date", "24 h to 30 Aug 2026"], ["Status", "Platform record, on a system we built and run"], ["Limit", "One day on one system"]], more: ["/how-we-build#ai-use", "AI use you can see and limit"] }],
  ["1,297", "date slips in nearly 5 years of task history. In 137 of 272 repeatedly delayed projects, the first move came before the original due date.", "Late projects show up while you can still act.", undefined,
    { rows: [["Date", "Validation report, 20 Aug 2026"], ["Status", "Measured on a system we built and run, names withheld"], ["Limit", "Task history from Oct 2021 to Aug 2026; measures the system, not client savings"]], more: ["/solutions/operations", "Field and operations"] }],
  ["529,396", "passages of company documents searchable", "Built to grow from one team to the whole company.", undefined,
    { rows: [["Date", "Platform record, 29 Aug 2026"], ["Status", "On a system we built and run"], ["Limit", "A count of what is searchable, not of answers"]], more: ["/solutions/knowledge", "Team knowledge"] }],
  ["149 s", "to restore a whole server from backup, in a timed drill; a second drill took 177 s", "", undefined,
    { rows: [["Date", "Late Nov 2026, two timed drills"], ["Status", "On a system we built and run"], ["Limit", "Our own server, not your recovery time"]], more: ["/security", "Security, hosting and data"] }],
];

export default function KortexHomeV2() {
  return (
    <div className={KX2}>
      <HeroMotion>
        <h1>AI + Automation that knows your business. <span>Yours to own.</span></h1>
        <p className="lede">Built around your documents, systems and teams. Answers show their sources, risky steps wait for your approval, and the code and data are yours.</p>
        <div className="ctas">
          <Link className="btn solid" href={V2.fitCheck}>Take the AI + Automation Fit Check</Link>
          <Link className="btn" href={V2.book}>Request a Straight Talk call</Link>
        </div>
        <p className="note">Free. Pick your company size, answer eight questions. Your result shows on screen, no email needed.</p>
        <p className="hm-behind">Real screens from systems we built, filled with sample data.</p>
        {/* Owner decision 2 (6 Dec 2026): the nine idea names stay in the moving picture; the four promises sit
            beneath as words, each linking to its section on /how-we-build. */}
        <div className="hm-how">
          <Link className="hm-how-k" href="/how-we-build">How we build →</Link>
          <span className="sr-only">: {HERO_IDEAS.join(", ")}.</span>
          <ul className="hm-promises" aria-label="Four promises">
            {PROMISES.map((p) => <li key={p.id}><Link href={promiseHref(p.id)}>{p.name}</Link></li>)}
          </ul>
        </div>
      </HeroMotion>

      <section className="sec hm-try" id="try">
        <div className="wrap hm-try-grid">
          <div>
            <p className="kx-eyebrow">Ask it like your team would</p>
            <h2>Try a sample question.</h2>
            <p className="lede">Pick a role. Each answer shows the documents behind it and who signs off on the next step. Sample data.</p>
          </div>
          <figure style={{ margin: 0, position: "relative" }}>
            <span className="tag">SAMPLE DATA · ONE PLATFORM, A VIEW PER ROLE</span>
            <HeroAsk />
          </figure>
        </div>
      </section>

      <section className="client sec" id="work">
        <div className="wrap cgrid">
          {/* Live-ready walk B.1: a real screen from the Hot & Cold system with the phone ticket on top (was an empty photo box). */}
          <div className="hc-shot">
            <RealScreen shot="/work/field-operations/01_service_calls.png" alt="Service calls list in the system we built for Hot & Cold, filled with sample data" caption={HOT_COLD_CAPTION} />
            <div className="phone" role="img" aria-label="Job ticket screen from the app we built for Hot and Cold">
              <div className="grab" />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 }}><b style={{ fontSize: 15, whiteSpace: "nowrap" }}>Ticket 24-018</b><span className="pill" style={{ minWidth: 0, whiteSpace: "nowrap" }}>● Sent 2:14 pm</span></div>
              <div style={{ fontSize: 12, color: "var(--paper-ink2)" }}>Work performed: spoken in Spanish, written in English.</div>
              <div className="prow"><span>Pipefitter, journeyman</span><span>6.5 h</span></div>
              <div className="prow"><span>Night shift</span><span>1.0 h</span></div>
              <div className="prow"><span>Wage class</span><span>Set at entry</span></div>
              <div className="prow" style={{ border: 0 }}><span>Parts photos</span><span>2 attached</span></div>
            </div>
          </div>
          <div>
            <p className="mono" style={{ color: "var(--paper-teal)", letterSpacing: ".08em", margin: 0 }}>UNION MECHANICAL CONTRACTOR · IN USE</p>
            <h2>Hot &amp; Cold ran the office on spreadsheets. Now each job is typed once.</h2>
            <p className="sub">One system for field tickets, union payroll and the books, built around how their crews already work.</p>
            <dl className="facts">
              <div><dt>Payroll</dt><dd>Union wage class applied as hours go in, not fixed at payroll time.</dd></div>
              <div><dt>Books</dt><dd>Fringe benefits reconciled to QuickBooks every month: rolling out.</dd></div>
              <div><dt>Field</dt><dd>Technicians speak the description in their own language; the ticket is written in English.</dd></div>
              <div><dt>Next</dt><dd>Fleet and fuel tracking: rolling out.</dd></div>
            </dl>
            <blockquote className="q">&ldquo;We were running a multimillion dollar business on spreadsheets, which is insane.&rdquo;<span className="qby">COO, Hot &amp; Cold Corporation</span></blockquote>
            <p className="sub" style={{ marginTop: 24, fontSize: 15 }}>Across Kortex engagements: <b style={{ color: "var(--paper-ink)" }}>more than $500,000 saved</b> for companies through operational-efficiency improvements. A firm-wide figure, not a Hot &amp; Cold result.</p>
            <p className="more-row">
              <Link className="more" href={V2.work}>Read the Hot &amp; Cold story →</Link>
              <Link className="more" href="/work">See all six pieces of our work →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="sec" id="problems">
        <div className="wrap">
          <p className="kx-eyebrow">Start with the problem, not the technology</p>
          <h2>Which one sounds like you?</h2>
          <p className="sub">Pick the one that stings. See what fixing it looks like.</p>
          <div className="plist grid">
            {PROBLEMS.map(([d, s, href]) => (
              <Link className="prob" href={href} key={s}><span className="d">{d}</span><span className="s">{s}</span><span className="g">This is us →</span></Link>
            ))}
          </div>
          <p className="hm-roles"><span className="mono">Or start from your role</span>
            {ROLE_PATHS.map((r) => <Link key={r.href} href={r.href}>{r.label} →</Link>)}
          </p>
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
              <Day400 />
            </div>
          </div>
          <div className="jr-head">
            <h3>What happens, and what you receive at each step.</h3>
            <p className="sub">No promises you can&rsquo;t check. Each step ends with something you can see.</p>
          </div>
          <Journey />
          <p className="jr-long"><b>{HOW_LONG[0]}</b>{HOW_LONG[1]}</p>
          <p style={{ marginTop: 18 }}><Link className="more" href="/process">Our process, step by step, with what you receive at each →</Link></p>
        </div>
      </section>

      <section className="sec" id="decide">
        <div className="wrap">
          <p className="kx-eyebrow">Not everything needs AI</p>
          <h2>Automation where it works. AI where it earns its place. You where it matters.</h2>
          <div className="lanes">
            <div className="lane"><div className="kk" style={{ color: "var(--ink2)" }}>Automation</div><h3>Rules, maths, moving data</h3><p>Cheaper, faster, and it gives the same answer twice. Most of your work lands here.</p><ul><li>Each job typed once, used everywhere</li><li>Invoices raised the moment work is signed off</li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--teal)" }}>AI + Automation</div><h3>Your whole business, connected</h3><p>Contracts, emails, bills, messages and systems, read and linked, so you see how each one moves revenue, progress, productivity and cost. Answers show the source they came from.</p><div className="outc"><span>Revenue</span><span>Progress</span><span>Productivity</span><span>Cost</span></div><ul className="lane-ask"><li><a href="#ask-operations">&ldquo;What did we agree to in contract 2207?&rdquo;<span>Try it in the sample ↑</span></a></li><li><a href="#ask-finance">&ldquo;Which late invoices are holding up cash?&rdquo;<span>Try it in the sample ↑</span></a></li></ul></div>
            <div className="lane"><div className="kk" style={{ color: "var(--amber)" }}>You stay in control</div><h3>Your rules, your approvals</h3><p>AI and automation prepare the work. Your rules decide who signs off on money, prices, contracts and anything hard to undo. Steps are logged: who did it, what changed, who approved it.</p><ul><li>Supplier payment over your limit: owner approves</li><li>Quote below your margin floor: sales lead approves</li></ul></div>
          </div>
        </div>
      </section>

      <section className="sec" id="proof" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kx-eyebrow">Proof from systems we built and run</p>
          <h2>Numbers we measured, not numbers we hope for.</h2>
          <div className="pg pg6">
            {PROOF.map(([n, what, why, src, wf]) => (
              <div key={n}><div className="n">{n}</div><p>{what}</p>{why && <p className="why">{why}</p>}{src && <Link className="pg-src mono" href={src[0]}>{src[1]} →</Link>}{wf && <WhereFromToggle w={wf} />}</div>
            ))}
          </div>
          <p className="mono" style={{ margin: "6px 0 0" }}>Measured on systems we built and run, names withheld, May to November 2026. These measure the systems themselves, not client savings. <Link href="/work" style={{ color: "var(--teal)" }}>Our work page</Link> shows where each one stands.</p>
        </div>
      </section>


      <section className="dark2 sec" id="start">
        <div className="wrap">
          <p className="kx-eyebrow">Not ready for a project? Don&rsquo;t start one.</p>
          <h2>Two free ways to get a straight answer.</h2>
          <div className="offer">
            <div className="o"><div className="p">Free · 2 minutes</div><h3>AI + Automation Fit Check</h3><p>Pick your company size and answer eight questions. See which parts of your business need AI, which need automation, and which to leave alone.</p><Link className="btn" href={V2.fitCheck}>Take the Fit Check</Link></div>
            <div className="o main"><div className="p">Free · 30 minutes</div><h3>Straight Talk call</h3><p>Talk it through with the person who would build it. Leave with the one fix worth doing first, whether or not you hire us.</p><Link className="btn solid" href={V2.book}>Request a Straight Talk call</Link></div>
          </div>
          <p className="sub" style={{ marginTop: 24 }}><b style={{ color: "var(--ink)" }}>Then, if it&rsquo;s worth it:</b> we quote the build, hand you the system to own, and keep it running for you only if you want us to.</p>
          <CostBlock extra={[OWNER_IT]} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap own">
          <div>
            <h2>Yours to own. Run by us if you want.</h2>
            <p className="sub">Your code, your data, no per-seat rent. If you ever leave us, you keep everything.</p>
            <p className="sub" style={{ marginTop: 14 }}>Small by design: advice and build come from the same hands. The engineer you talk to on the call is the one who builds your system. You get the code, the documentation and the operating manual at hand-off; optional support is scoped separately.</p>
          </div>
          <div>
            <p className="mono" style={{ margin: "0 0 10px" }}>FOR YOUR IT AND LEGAL TEAM</p>
            <ul className="check">
              <li>Code, data and architecture are yours, in writing</li>
              <li>AI answers show the source they came from</li>
              <li>Approval steps on anything risky or hard to undo</li>
              <li>Where your data lives, and whether any model may learn from it, is agreed in writing before we start</li>
            </ul>
            <Link className="more" href="/security" style={{ display: "inline-block", marginTop: 16, color: "var(--teal)", fontWeight: 600, textDecoration: "none" }}>Security, hosting and data →</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
