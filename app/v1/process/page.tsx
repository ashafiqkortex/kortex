import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import type { ReactNode } from "react";
import { HOME } from "@/components/v1/home-v2-links";
import { Journey } from "@/components/v1/journey";
import "../home-v2.css";
import "./process.css";
import { KX2 } from "@/components/v1/kx2";

// Our process (site v3, 3 Dec 2026; SITE_V3_PLAN.md §5). The seven steps of the journey
// (components/v1/journey.tsx) in full detail, with the artifact the client receives at each,
// drawn as coded panels labelled SAMPLE DATA until real screenshots replace them.
// Rules: no invented durations ("depends on scope" where unknown); every number in a panel is
// sample data and the panels add up (baseline 24.5 h/week -> plan 18 h back -> today 7.0 h).
// The independence ladder follows the unpublished earned-autonomy paper's shape (outcome record,
// error rate, a named person's yes, step-down on failure, hard ceilings) without its unvalidated
// thresholds, and is described as the rule we design to, not a shipped feature.
export const metadata: Metadata = withShare({
  title: "Our process | Kortex",
  description:
    "How a Kortex engagement runs, step by step: find the real problem, decide what needs automation, AI or a person, build, guard, trace, run and evolve. What we do, what you do, and what you receive at each step.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/process" },
});

/* ---------- artifact panels (SAMPLE DATA) ---------- */

function Doc({ title, meta, children, foot }: { title: string; meta: string; children: ReactNode; foot?: ReactNode }) {
  return (
    <div className="pr-doc">
      <div className="pr-doc-hd"><b>{title}</b><span>{meta}</span></div>
      <div className="pr-doc-bd">{children}</div>
      {foot && <div className="pr-doc-ft">{foot}</div>}
    </div>
  );
}

function Baseline() {
  const rows: [string, string, string, string, string][] = [
    ["Retyping field tickets into payroll and invoices", "9.0", "1.0", "6", "$1,169"],
    ["Chasing missing documents by email", "6.5", "0.5", "2", "$844"],
    ["Checking and fixing AI-drafted quotes", "4.0", "3.0", "3", "$520"],
    ["Answering “where is my job?” calls", "5.0", "0.0", "1", "$650"],
  ];
  return (
    <Doc
      title="Baseline sheet · Sample Services Co."
      meta="BEFORE ANYTHING IS BUILT"
      foot={<><span>Cost at a loaded rate of $30 per hour, 4.33 weeks a month.</span><span><b>Signed off:</b> Operations manager</span></>}
    >
      <div className="pr-scroll">
        {/* Live-ready walk R1: below 600px each row becomes a card (process.css, .pr-cards), so no column is cut off. */}
        <table className="pr-tbl pr-cards">
          <thead><tr><th>Task</th><th className="n">Hours / week</th><th className="n">Of which checking</th><th className="n">Errors / month</th><th className="n">Cost / month</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}><td>{r[0]}</td><td className="n" data-l="Hours / week">{r[1]}</td><td className="n hi" data-l="Of which checking">{r[2]}</td><td className="n" data-l="Errors / month">{r[3]}</td><td className="n" data-l="Cost / month">{r[4]}</td></tr>
            ))}
            <tr className="tot"><td>Total</td><td className="n" data-l="Hours / week">24.5</td><td className="n hi" data-l="Of which checking">4.5</td><td className="n" data-l="Errors / month">12</td><td className="n" data-l="Cost / month">$3,183</td></tr>
          </tbody>
        </table>
      </div>
    </Doc>
  );
}

function Decision() {
  const rows: [string, string, string, string, string, string][] = [
    ["Field tickets into payroll and invoices", "auto", "Automation", "Rules and maths. Same answer twice.", "7.5", "$0"],
    ["Missing-document chasers", "ai", "AI + Automation", "Each email depends on what is missing. A person approves the send.", "4.5", "$12"],
    ["Quote drafts", "ai", "AI + Automation", "Reads the job notes. Below the margin floor goes to the sales lead.", "2.0", "$9"],
    ["“Where is my job?” calls", "auto", "Automation", "The status is already in the system. Send the customer a link.", "4.0", "$0"],
    ["Pricing exceptions", "person", "A person", "Judgment and relationships. Not worth automating.", "–", "$0"],
  ];
  return (
    <Doc
      title="Decision table · Sample Services Co."
      meta="ONE ROW PER PIECE OF THE BUILD"
      foot={<><span>Hours back are estimates, checked later against the baseline.</span><span><b>Monthly AI cost:</b> $21 · <b>Hours back:</b> 18 / week</span></>}
    >
      <div className="pr-scroll">
        <table className="pr-tbl">
          <thead><tr><th>Task</th><th>Answer</th><th>Why</th><th className="n">Hours back / week</th><th className="n">AI cost / month</th></tr></thead>
          <tbody>
            {rows.map(([t, c, a, w, h, cost]) => (
              <tr key={t}><td>{t}</td><td><span className={`pr-chip ${c}`}>{a}</span></td><td className="muted">{w}</td><td className="n">{h}</td><td className="n">{cost}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Doc>
  );
}

function TestReport() {
  const rows: [string, string, string, string, string][] = [
    ["Past field tickets", "1,240", "1,193", "41", "6"],
    ["Customer emails", "318", "301", "15", "2"],
    ["Quotes", "96", "90", "5", "1"],
  ];
  return (
    <Doc
      title="Test report · run on your own files"
      meta="BEFORE HAND-OFF"
      foot={<><span>Failures become tests that run again on each later change.</span><span><b>Open failures at hand-off:</b> 0</span></>}
    >
      <div className="pr-scroll">
        <table className="pr-tbl">
          <thead><tr><th>Your files</th><th className="n">Tested</th><th className="n">Passed</th><th className="n">Sent to a person</th><th className="n">Failed, then fixed</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="n">{r[1]}</td><td className="n">{r[2]}</td><td className="n">{r[3]}</td><td className="n">{r[4]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="pr-sub">Edge cases from your files</p>
      <div className="pr-scroll">
        <table className="pr-tbl">
          <tbody>
            <tr><td>Photo of a handwritten ticket</td><td><span className="pr-chip warn">Sent to a person</span></td></tr>
            <tr><td>Two jobs on one ticket</td><td><span className="pr-chip ok">Passed after fix</span></td></tr>
            <tr><td>Same invoice number used twice</td><td><span className="pr-chip ok">Caught and flagged</span></td></tr>
            <tr><td>Quote email in a reply thread with no job number</td><td><span className="pr-chip ok">Passed after fix</span></td></tr>
          </tbody>
        </table>
      </div>
    </Doc>
  );
}

function Guard() {
  const map: [string, string, string][] = [
    ["Customer email", "AI drafts", "Office manager approves each send"],
    ["Quote below the margin floor", "AI drafts", "Sales lead"],
    ["Supplier payment over $5,000", "Automation prepares", "Owner, with a fingerprint or face check"],
    ["Change to a workflow", "Your admin or us", "Owner. The previous version is kept for rollback"],
    ["Delete records", "–", "Not allowed on its own"],
  ];
  const log: [string, string][] = [
    ["09:12", "Quote Q-1182 drafted at 14% margin, below the 18% floor. Sent to Sales lead."],
    ["09:40", "Sales lead approved Q-1182 at 16%. Reason: repeat customer."],
    ["10:05", "Supplier payment of $7,450 prepared. Waiting on Owner."],
    ["10:31", "Owner approved the payment with a face check."],
    ["11:02", "Customer email held: it names a delivery date that is not in the job record."],
  ];
  return (
    <Doc title="Approval map and action log" meta="WHO APPROVES WHAT · WHAT HAPPENED">
      <div className="pr-scroll">
        <table className="pr-tbl">
          <thead><tr><th>Action</th><th>Prepared by</th><th>Who approves</th></tr></thead>
          <tbody>{map.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="muted">{r[1]}</td><td className={r[0] === "Delete records" ? "hi" : ""}>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="pr-sub">Action log · today</p>
      <ul className="pr-log">{log.map(([t, x]) => <li key={t}><span>{t}</span><span>{x}</span></li>)}</ul>
    </Doc>
  );
}

function Trace() {
  return (
    <Doc title="Source trail" meta="CLICK A NUMBER, LAND ON ITS SOURCE">
      <div className="pr-q">What did we agree to on retention in contract 2207?</div>
      <p className="pr-a">5% retention, released 30 days after final acceptance<sup>[1]</sup>. Change order 3 lowered it to 3% for phase two<sup>[2]</sup>.</p>
      <ul className="pr-srcs">
        <li><span>[1]</span><span>Contract 2207.pdf · page 14 · clause 9.2<em>&ldquo;Retention of five percent (5%) shall be released thirty (30) days after Final Acceptance.&rdquo;</em></span></li>
        <li><span>[2]</span><span>Email · Re: Change order 3 · from the client&rsquo;s project manager<em>&ldquo;Agreed, retention for phase two at 3%.&rdquo;</em></span></li>
      </ul>
      <div className="pr-q" style={{ marginTop: 18 }}>Did the client agree to weekend work on this job?</div>
      <p className="pr-none"><b>No source found.</b> Nothing in the contract, change orders or emails I can see says so. I won&rsquo;t guess. Ask the project manager, or add the document that covers it.</p>
    </Doc>
  );
}

function Monthly() {
  const tiles: [string, string, string][] = [
    ["Hours back, after checking", "76 h", "Plan: 78 h"],
    ["Time spent checking", "1.2 h / wk", "Baseline: 4.5 h / wk"],
    ["Wrong answers caught", "4", "Stopped before reaching anyone"],
    ["Stuck jobs found", "2", "Both cleared, with the cause"],
    ["AI cost", "$19.40", "Plan: $21.00"],
    ["Errors in the work", "3", "Baseline: 12 a month"],
  ];
  return (
    <Doc
      title="Monthly report · Sample Services Co."
      meta="MONTH 3 AFTER HAND-OFF"
      foot={<><span><b>What broke:</b> a supplier changed its invoice layout. 9 drafts were held for a person, then fixed and re-tested.</span></>}
    >
      <div className="pr-tiles">
        {tiles.map(([k, v, c]) => <div key={k}><div className="k">{k}</div><div className="v">{v}</div><div className="c">{c}</div></div>)}
      </div>
    </Doc>
  );
}

function Evolve() {
  const bars: [string, number, number][] = [
    ["Field tickets into payroll and invoices", 9.0, 1.5],
    ["Missing-document chasers", 6.5, 2.0],
    ["Quote drafts", 4.0, 2.5],
    ["“Where is my job?” calls", 5.0, 1.0],
  ];
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Doc
        title="Baseline against today"
        meta="HOURS PER WEEK, INCLUDING CHECKING"
        foot={<><span>Quote drafts are behind plan. Next: retrain on the new price list, or retire them.</span><span><b>24.5 h → 7.0 h</b></span></>}
      >
        <div className="pr-bars">
          {bars.map(([l, b, n]) => (
            <div className="pr-bar" key={l}>
              <div className="l"><span>{l}</span><span>{b.toFixed(1)} → {n.toFixed(1)}</span></div>
              <div className="t"><i className="b" style={{ width: `${(b / 9) * 100}%` }} /><i className="n" style={{ width: `${(n / 9) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="pr-key"><span>Baseline</span><span className="n">Today</span></div>
      </Doc>
      <Doc title="Independence ladder · Missing-document chasers" meta="EARNED, NOT SWITCHED ON">
        <ol className="pr-ladder">
          <li><span className="r">01</span><span><b>Suggest</b><em>It proposes. A person does the work.</em></span><span className="pr-chip ok">Passed</span></li>
          <li className="here"><span className="r">02</span><span><b>Draft for approval</b><em>It prepares each email. A person approves each send.</em></span><span className="pr-chip warn">Here now</span></li>
          <li><span className="r">03</span><span><b>Act on approval</b><em>It does the work once a person says yes to it.</em></span><span className="pr-chip">Next</span></li>
          <li className="cap"><span className="r">04</span><span><b>Act within limits, then report</b><em>Not for this task: it sends messages to clients.</em></span><span className="pr-chip no">Ceiling</span></li>
          <li className="cap"><span className="r">05</span><span><b>Act, report the exceptions</b><em>Not for this task.</em></span><span className="pr-chip no">Ceiling</span></li>
        </ol>
        <p className="pr-sub">Track record at this step</p>
        <p style={{ margin: 0, fontSize: 14 }}>212 drafts checked by a person · 1 sent back · named approver for the next step: Operations manager</p>
      </Doc>
    </div>
  );
}

/* ---------- the seven steps ---------- */

type Step = {
  id: string;
  k: string;
  title: string;
  lead: string;
  we: string[];
  you: string[];
  time: string;
  get: string;
  fig: ReactNode;
  figTag: string;
  extra?: ReactNode;
};

const STEPS: Step[] = [
  {
    id: "find",
    k: "Find",
    title: "Find the real problem, and measure it.",
    lead: "Before anything is built, we learn where the hours, errors and money actually go. Not where the org chart says they go.",
    we: [
      "Sit with the people who do the work: the office, the field, finance, whoever touches the process.",
      "Follow the work across documents, systems and handoffs, including the spreadsheets nobody mentions.",
      "Time each task, and the time spent checking it, which is often where the AI saving disappears.",
      "Count errors and put a cost on each task.",
    ],
    you: ["Give us time with the people doing the work.", "Share the documents and systems involved, read-only.", "Sign off the baseline, or tell us what we got wrong."],
    time: "Depends on scope. We fit around your people's day.",
    get: "A measured baseline you sign off: hours (including checking), errors and cost per task.",
    fig: <Baseline />,
    figTag: "SAMPLE DATA · THE BASELINE SHEET",
  },
  {
    id: "decide",
    k: "Decide",
    title: "Pick the cheapest thing that works, piece by piece.",
    lead: "Each task gets automation, AI or a person. Plain automation where rules do the job. AI only where it earns its place. A person where judgment matters.",
    we: [
      "Go through the baseline task by task and choose automation, AI + Automation, or a person.",
      "Say why, in plain words, for each choice.",
      "Estimate the hours each piece gives back, and what AI will cost to run each month.",
      "Turn it into a proposal: what we would build, the project fee, and the expected benefit.",
    ],
    you: ["Review the table and challenge any row.", "Decide which pieces are worth building, and which to leave alone.", "Say yes to the proposal, or don't."],
    time: "Depends on scope. At least one review of the table and the proposal.",
    get: "A cost and benefit for each piece of the build, including the monthly AI cost.",
    fig: <Decision />,
    figTag: "SAMPLE DATA · THE DECISION TABLE",
  },
  {
    id: "build",
    k: "Build",
    title: "Build it where your people already work, and test it on your files.",
    lead: "Not one more login to ignore. The platform shows up in the tools your people already use, and stands on its own where those tools fall short, with a view for each role.",
    we: [
      "Build the pieces you approved, connected to your existing systems.",
      "Put the work where people already are: email, phone, the tools they keep.",
      "Test on your own data and your own edge cases, not on a demo set.",
      "Fix the failures we find, and keep each one as a test.",
    ],
    you: ["Give us access to the systems involved, with the permissions you choose.", "Point us at real files, including the awkward ones.", "Answer questions when we hit an edge case only you can judge."],
    time: "Depends on scope. Mostly answering edge-case questions as they come up.",
    get: "A test report on your own files: what passed, what goes to a person, what failed and how it was fixed.",
    fig: <TestReport />,
    figTag: "SAMPLE DATA · THE TEST REPORT",
  },
  {
    id: "guard",
    k: "Guard",
    title: "Write your rules in.",
    lead: "AI and automation prepare the work. Your rules decide who signs off on money, prices, client messages and anything hard to undo.",
    we: [
      "Map who can see what, who approves what, and what the system may not do on its own.",
      "Build those rules into the platform, not into a policy document.",
      "Record every action: who did it, what changed and who approved it.",
      "Agree in writing where your data lives and whether any model may learn from it.",
    ],
    you: ["Decide the limits: amounts, margins, who signs.", "Name the approvers, and who stands in when they are away.", "Approve the map."],
    time: "Depends on scope. A working session on limits and approvers, then a review.",
    get: "An approval map and a log of every action.",
    fig: <Guard />,
    figTag: "SAMPLE DATA · APPROVAL MAP + ACTION LOG",
  },
  {
    id: "trace",
    k: "Trace",
    title: "Show where answers come from.",
    lead: "Checking the AI is what eats the saving. So answers link to the document, email or record they came from. If an answer can't be backed, it says so instead of guessing.",
    we: [
      "Connect answers to their sources: page, clause, email, record.",
      "Set the system to say “no source found” rather than fill a gap.",
      "Measure how much checking time is left, and keep pushing it down.",
    ],
    you: ["Spot-check answers against their sources while we test.", "Tell us which documents count as the truth when two disagree."],
    time: "Light. Spot-checks during testing.",
    get: "Click any number or answer and land on its source.",
    fig: <Trace />,
    figTag: "SAMPLE DATA · A SOURCE TRAIL",
  },
  {
    id: "run",
    k: "Run",
    title: "Watch it every day. Report every month.",
    lead: "Day two is where most AI projects quietly fail. The data changes, a supplier changes a format, a monitor says “all clear” when it isn't. Someone has to watch.",
    we: [
      "Train your team: the keys, the documentation, the operating manuals.",
      "Hand off the code, data and architecture. They are yours, in writing.",
      "Run daily checks for wrong answers, stuck jobs and checks that report “all clear” when they shouldn't.",
      "Send a monthly report against the baseline.",
    ],
    you: ["Read the monthly report.", "Decide whether we run it for you, or your team does."],
    time: "Reading one report a month. If your team runs it, we hand over the checks and the report.",
    get: "A monthly report: time saved after checking, what broke, what was caught, and AI cost against plan.",
    fig: <Monthly />,
    figTag: "SAMPLE DATA · THE MONTHLY REPORT",
  },
  {
    id: "evolve",
    k: "Evolve",
    title: "Improve what pays. Retire what doesn't.",
    lead: "Your business changes, so the system changes with it. Each month we compare today against the baseline you signed, and act on what the numbers say.",
    we: [
      "Compare each task against its baseline, in numbers you can check yourself.",
      "Propose what to improve, what to retire and what to build next.",
      "Let a step take on more only when it has earned it, and step it back when it slips.",
    ],
    you: ["Decide what to improve, retire or add.", "Be, or name, the person whose yes a step needs before it takes on more."],
    time: "A monthly review, if you keep us on. Otherwise your team runs the same review.",
    get: "Baseline against today, and a clear record of what each step is trusted to do.",
    fig: <Evolve />,
    figTag: "SAMPLE DATA · BASELINE VS TODAY + THE LADDER",
    extra: (
      <div className="pr-rules">
        <div className="up"><b>Moves up</b>A record of checked outcomes on that task, an error rate inside the bar agreed with you, and a named person&rsquo;s yes.</div>
        <div className="down"><b>Steps back</b>A serious mistake, a rising error rate, or a change to the model, instructions or tools it uses.</div>
        <div className="stay"><b>Stays with a person</b>Spending money, deleting, permissions, messages to customers, and anything that can&rsquo;t be undone.</div>
      </div>
    ),
  },
];

const PATH: { t: string; when: string; what: string; you: string }[] = [
  { t: "Straight Talk call", when: "Free · 30 minutes", what: "You talk it through with the person who would build it. You leave with the one fix worth doing first, whether or not you hire us.", you: "Bring the problem that costs you the most." },
  { t: "Design and proposal", when: "Steps 1 and 2: Find, Decide", what: "We measure the baseline and decide, piece by piece, what needs automation, AI or a person. The proposal gives the project fee and the expected benefit.", you: "Sign off the baseline. Then decide whether to go ahead." },
  { t: "Build", when: "Steps 3 to 5: Build, Guard, Trace", what: "We build the pieces you approved, where your people already work, with your rules and approvals written in and answers linked to their sources.", you: "Give access, real files and answers on edge cases." },
  { t: "Test on your real files", when: "Before anything goes live", what: "We run it on your own documents and history, including the awkward cases. Failures are fixed and kept as tests.", you: "Review the test report." },
  { t: "Training", when: "Before hand-off", what: "Your team gets the keys, the documentation and the operating manuals.", you: "Make the people who will use and own it available." },
  { t: "Hand-off: yours to own", when: "The system is yours", what: "Code, data and architecture are yours, in writing. No per-seat rent. If you ever leave us, you keep everything.", you: "Take ownership." },
  { t: "Optional support", when: "Steps 6 and 7: Run, Evolve", what: "If you want us to, we run the daily checks, send the monthly report and keep improving it. Scoped to what you need, billed separately.", you: "Choose: we run it, or your team does." },
];

export default function ProcessPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec pr-top">
        <p className="kx-eyebrow">Our process</p>
        <h1>Seven steps. Each one ends in something you can check.</h1>
        <p className="lede">No promises you can&rsquo;t verify. Here is exactly what we do at each step, what we need from you, and what you get to keep.</p>
        <div className="ctas">
          <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
          <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
        </div>
      </div>

      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">The seven steps at a glance</p>
          <h2>How we make sure it solves the right problem, is worth what it costs, and keeps working.</h2>
          <Journey />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kx-eyebrow">How an engagement runs</p>
          <h2>From a free call to a system you own.</h2>
          <p className="sub">The seven steps sit inside a simple path. You can stop after any stage.</p>
          <ol className="pr-path">
            {PATH.map((p) => (
              <li key={p.t}>
                <div><h3>{p.t}</h3><span className="when">{p.when}</span></div>
                <div><p>{p.what}</p><p><b>You:</b> {p.you}</p></div>
              </li>
            ))}
          </ol>
          <div className="pr-fee">
            <div><b>One per-project fee</b><span>Quoted after design and proposal, based on the actual scope. Covers build through hand-off.</span></div>
            <div><b>No retainer, no per-seat pricing</b><span>You pay for the system once. It doesn&rsquo;t charge you per person who uses it.</span></div>
            <div><b>Support only if you want it</b><span>Scoped to what you need and billed separately. Never bundled in by default.</span></div>
            <div><b>Security and data</b><span>Where it runs, who owns it, and what is agreed in writing about your data. <Link href="/v1/security" style={{ color: "var(--teal)" }}>Security, hosting and data</Link>.</span></div>
            <div><b>Timeline, piece by piece</b><span>Each piece goes live on its own and is used on real work for a few weeks, fixed where it is wrong, before the next one starts. The proposal names the first piece and when it is expected to go live.</span></div>
          </div>
        </div>
      </section>

      <section className="dark2">
        <div className="wrap">
          <div style={{ paddingTop: "clamp(56px,7vw,88px)" }}>
            <p className="kx-eyebrow">Each step in detail</p>
            <h2>What we do, what you do, and what you receive.</h2>
            <p className="sub">The panels show the real artifact you get at each step, filled with sample data for a made-up services company.</p>
            <nav className="pr-index" aria-label="Steps">
              {STEPS.map((s, n) => <a href={`#${s.id}`} key={s.id}><span>{String(n + 1).padStart(2, "0")}</span>{s.k}</a>)}
            </nav>
          </div>
          {STEPS.map((s, n) => (
            <article className="pr-step" id={s.id} key={s.id}>
              <div>
                <p className="pr-num">Step {String(n + 1).padStart(2, "0")} · {s.k}</p>
                <h2>{s.title}</h2>
                <p className="sub">{s.lead}</p>
                <dl className="pr-meta">
                  <div><dt>What we do</dt><dd><ul>{s.we.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
                  <div><dt>What you do</dt><dd><ul>{s.you.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
                  <div><dt>Your time</dt><dd>{s.time}</dd></div>
                  <div><dt>What you receive</dt><dd>{s.get}</dd></div>
                </dl>
                {s.extra}
              </div>
              <figure className="pr-fig">
                <span className="tag">{s.figTag}</span>
                {s.fig}
              </figure>
            </article>
          ))}
          <p className="mono" style={{ margin: 0, paddingBottom: "clamp(56px,7vw,88px)" }}>↺ Then it starts again from Find: new problems, new baseline.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kx-eyebrow">Not ready for a project? Don&rsquo;t start one.</p>
          <h2>Two free ways to get a straight answer.</h2>
          <div className="offer">
            <div className="o"><div className="p">Free · 2 minutes</div><h3>AI + Automation Fit Check</h3><p>Pick your company size and answer eight questions. See which parts of your business need AI, which need automation, and which to leave alone.</p><Link className="btn" href={HOME.fitCheck}>Take the Fit Check</Link></div>
            <div className="o main"><div className="p">Free · 30 minutes</div><h3>Straight Talk call</h3><p>Talk it through with the person who would build it. Leave with the one fix worth doing first, whether or not you hire us.</p><Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link></div>
          </div>
          <p className="sub" style={{ marginTop: 18 }}>See how this looks in your world: <Link href="/v1/industries" style={{ color: "var(--teal)" }}>industries</Link>.</p>
        </div>
      </section>
    </div>
  );
}
