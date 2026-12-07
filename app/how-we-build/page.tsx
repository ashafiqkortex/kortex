import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { CtaBand } from "@/components/v1/home-v2-links";
import { RealScreen, type ScreenSpec } from "@/components/v1/real-screen";
import { PROMISES } from "@/components/v1/promises";
import { IT_APPROVE, ROLLBACK_LIMIT } from "@/components/v1/answers";
import "../home-v2.css";
import "../security/security.css";
import "./how-we-build.css";
import { KX2 } from "@/components/v1/kx2";

// How we build (build-menu FINAL_PLAN, 6 Dec 2026): four promises, each with what we do today and a status label
// that matches the plan's status column word for word (owner decision 1: labels shown publicly). The nine
// engineering ideas from the home hero stay as the detail inside the four, under their original anchors
// (#context, #cost, #routing, #agents, #end-to-end, #autonomy, #memory, #dry-run, #access), so outside links land.
// Claims rules: no internal or competitor names, no new numbers, no absolutes, no "best"; never upgrade a status.
// The one number here ($19.26 for 15,595 AI calls in 24 h, 30 Aug 2026) was re-confirmed from its source record.
// Proof clips for the preview, a fresh sign-off, an allowance refusing a call, a refused release and a rollback do
// not exist yet: no placeholders; only real screens that honestly show a practice are used.
export const metadata: Metadata = withShare({
  title: "How We Build It | AI + Automation | Kortex",
  description:
    "Four promises behind every system we build: answers you can check, your rules and approvals, AI use you can see and limit, and releases checked with a way back. Each practice labelled with where it stands.",
  alternates: { canonical: "https://kortexconsulting.com/how-we-build" },
});

type Status = "use" | "build" | "rule" | "wip";
const STATUS: Record<Status, string> = {
  use: "In use on systems we run",
  build: "In use in how we build and release",
  rule: "Our rule",
  wip: "Being built",
};
const LEGEND: [Status, string][] = [
  ["use", "Running today on systems we built and run, names withheld."],
  ["build", "A check in how we build and release your system, not a screen inside it."],
  ["rule", "How we work. We hold ourselves to it; it is not an automatic feature."],
  ["wip", "In progress. Not yet something you can use."],
];

type Practice = { text: string; st: Status[] };
type Idea = { id: string; name: string; plain: string; links: [string, string][] };
type Section = { id: string; kind: string; practices: Practice[]; limits?: string; ask?: [string, string]; screen?: ScreenSpec; ideas: Idea[] };

const IDEA: Record<string, Idea> = {
  context: {
    id: "context", name: "Context optimization",
    plain: "The AI is handed the passages that answer the question, not whole folders, so answers stay on the question and show the source they came from.",
    links: [["/solutions/knowledge", "Team knowledge"], ["/#proof", "529,396 passages searchable"]],
  },
  memory: {
    id: "memory", name: "Company memory",
    plain: "Decisions are kept with who made them and why, so the reason is still there when people move on, and a newer proposal doesn't quietly override a ruling.",
    links: [["/solutions/knowledge", "Team knowledge"]],
  },
  access: {
    id: "access", name: "Role-based access",
    plain: "Access is set by role and checked by the server on each action, and the AI answers with the asker's own access, so joining a shared space doesn't widen what a person may see.",
    links: [["/security", "Security, hosting and data"], ["/solutions/knowledge#built", "Team knowledge"]],
  },
  "dry-run": {
    id: "dry-run", name: "Dry run before it runs",
    plain: "Before a workflow writes anything, a dry run shows what it will read, what it is allowed to do and its expected AI use.",
    links: [["/solutions/support", "Customer support"], ["/industries/contractors", "Contractors"], ["/industries/sales", "Sales organizations"]],
  },
  autonomy: {
    id: "autonomy", name: "Earned autonomy",
    plain: "Our method for deciding how much a system does on its own. It starts by suggesting, and it is given more room one kind of work at a time, only after measured results and your approval. Spending, deleting and permission changes stay behind a person.",
    links: [["/solutions/support", "Customer support"], ["/process", "Our process"]],
  },
  cost: {
    id: "cost", name: "Cost optimization",
    plain: "AI cost is measured per day and per task. On one system we built and run, the busiest routine check ran on a small model: $19.26 for 15,595 AI calls in a day, measured on 30 August 2026.",
    links: [["/#proof", "What we measure on systems we run"]],
  },
  routing: {
    id: "routing", name: "Multi-model routing",
    plain: "We choose the model for each step when we design it: a small model for routine work, a stronger one where judgment is needed, or an open model on hardware you control when documents must stay inside.",
    links: [["/security", "Security, hosting and data"], ["/#proof", "$19.26 for 15,595 AI calls in a day"]],
  },
  agents: {
    id: "agents", name: "Agent design",
    plain: "An agent gets one defined job and the tools for that job. A person stays in charge, and plain automation is used wherever AI isn't needed.",
    links: [["/ai-agents-for-business", "Where AI agents fit"]],
  },
  "end-to-end": {
    id: "end-to-end", name: "End-to-end operations automation",
    plain: "We automate the whole path of a piece of work, not one step of it. At Hot & Cold, each job is typed once, from the ticket to the invoice.",
    links: [["/case-studies/hot-and-cold", "Hot & Cold client story"], ["/solutions/operations#built", "Field and operations"]],
  },
};

const SECTIONS: Section[] = [
  {
    id: "answers", kind: "Controls in the system you receive, and one check in how we build it",
    practices: [
      { text: "Answers show the source they came from.", st: ["use"] },
      { text: "Our rule: when an answer cannot be supported, the system says so instead of guessing. As a product feature, this is being built.", st: ["rule", "wip"] },
      { text: "Our build process re-checks factual claims, such as files, numbers and test results, before they are shown.", st: ["build"] },
    ],
    screen: { shot: "/work/legal-case-vault/04_ask_the_evidence.png", alt: "Ask the evidence: a plain question turned into filters you can check, with results from the sealed copies", note: "The question becomes filters you can check, and each result opens on the email it came from." },
    ideas: [IDEA.context, IDEA.memory],
  },
  {
    id: "approvals", kind: "Controls in the system you receive",
    practices: [
      { text: "Access is set by role and checked on the server for each action.", st: ["use"] },
      { text: "Approvals for money, permissions and releases need a fresh face or fingerprint sign-off.", st: ["use"] },
      { text: "A preview shows a workflow's steps, what it reads, what it may do and its expected use, and writes nothing.", st: ["use"] },
      { text: "A model may recommend a next step. It cannot approve one.", st: ["use"] },
      { text: "More independence only after measured results and your approval. Our rule today; the automatic version is being built.", st: ["rule", "wip"] },
    ],
    screen: { shot: "/work/finance-approvals/02_approval_packet.png", alt: "Approval packet: the step needs more approval authority than this person has, so it waits for the person who can sign", note: "This step needs more approval authority than the person looking at it has, so it waits for the person who can sign." },
    ideas: [IDEA.access, IDEA["dry-run"], IDEA.autonomy],
  },
  {
    id: "ai-use", kind: "Controls in the system you receive",
    practices: [
      { text: "Model use runs against an allowance only the owner can raise.", st: ["use"] },
      { text: "The preview estimates calls and time from past runs.", st: ["use"] },
    ],
    limits: "The estimate is an estimate, not a guaranteed bill, and calls outside the allowance are listed. We do not claim a per-task dollar cap or automatic cheapest-model routing.",
    ideas: [IDEA.cost, IDEA.routing],
  },
  {
    id: "releases", kind: "Checks in how we build and release, not a screen in your system",
    practices: [
      { text: "Important work starts from two plans written without seeing each other, then compared, with the disagreements kept.", st: ["build"] },
      { text: "A model from a different provider reviews finished engineering work.", st: ["build"] },
      { text: "A higher-risk release goes ahead only if the exact version being released passed its tests. No evidence means “not yet”.", st: ["build"] },
      { text: "Workflow versions and releases can be rolled back.", st: ["build"] },
    ],
    limits: ROLLBACK_LIMIT,
    ask: IT_APPROVE,
    ideas: [],
  },
];

const BASICS: Practice[] = [
  { text: "Workflow first: we look at how the work moves before choosing any technology.", st: ["rule"] },
  { text: "Plain automation where AI isn't needed.", st: ["rule"] },
  { text: "Monitoring of how the system behaves once it is live.", st: ["rule"] },
  { text: "Code, data and architecture are yours, in writing.", st: ["rule"] },
  { text: "Optional support after hand-off, scoped separately, only if you want it.", st: ["rule"] },
];

const REVIEWED: [string, string][] = [
  ["Answers", "Citing sources is now common. Showing when an answer is unsupported is rarer. We show sources and are building the second part."],
  ["Approvals", "Human oversight is promised widely. We show the preview and the sign-off themselves."],
  ["AI use", "Most firms report cost afterwards. We set the allowance before work runs."],
  ["Releases", "Testing is common. We tie the result to the exact version released, and keep a way back."],
];

function Chips({ st }: { st: Status[] }) {
  return <span className="hb-chips">{st.map((s) => <span key={s} className={`hb-st hb-st-${s}`}>{STATUS[s]}</span>)}</span>;
}

function PracticeList({ items }: { items: Practice[] }) {
  return (
    <ul className="hb-pr">
      {items.map((p) => <li key={p.text}><span className="hb-pr-t">{p.text}</span><Chips st={p.st} /></li>)}
    </ul>
  );
}

function IdeaCard({ x }: { x: Idea }) {
  return (
    <li className="sc-card hb-item" id={x.id}>
      <h3>{x.name}</h3>
      <p className="hb-plain">{x.plain}</p>
      <p className="hb-see">
        <span className="mono">See it:</span>
        {x.links.map(([href, label]) => <Link key={href + label} href={href}>{label} →</Link>)}
      </p>
    </li>
  );
}

export default function HowWeBuildPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">How we build</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>Four promises, and where each one stands today.</h1>
        <p className="lede" style={{ maxWidth: "64ch" }}>
          Two kinds of practice sit under them: controls in the system you receive, and checks in how we build and release
          it. Each practice carries a label that says how far it has gone.
        </p>
        <nav className="hb-jump" aria-label="The four promises">
          {PROMISES.map((p, i) => (
            <a key={p.id} href={`#${p.id}`}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{p.name}</a>
          ))}
        </nav>
        <p className="mono hb-label" style={{ marginTop: 32 }}>How to read the labels</p>
        <dl className="hb-legend">
          {LEGEND.map(([s, d]) => (
            <div key={s}><dt><span className={`hb-st hb-st-${s}`}>{STATUS[s]}</span></dt><dd>{d}</dd></div>
          ))}
        </dl>
      </div>

      {SECTIONS.map((sec, i) => {
        const p = PROMISES.find((x) => x.id === sec.id)!;
        return (
          <section className={`sec hb-promise${i % 2 ? " dark2" : ""}`} id={sec.id} key={sec.id}>
            <div className="wrap">
              <p className="kx-eyebrow">Promise {String(i + 1).padStart(2, "0")} · {sec.kind}</p>
              <h2>{p.name}</h2>
              <div className={sec.screen ? "hb-two" : undefined}>
                <div>
                  <p className="mono hb-label">What we do today</p>
                  <PracticeList items={sec.practices} />
                  {sec.limits && <p className="hb-limits"><span className="mono">Where it stops</span>{sec.limits}</p>}
                  {sec.ask && <p className="hb-limits hb-ask"><span className="mono">{sec.ask[0]}</span>{sec.ask[1]}</p>}
                </div>
                {sec.screen && <RealScreen {...sec.screen} />}
              </div>
              {sec.ideas.length > 0 && (
                <>
                  <p className="mono hb-label" style={{ marginTop: 36 }}>The ideas behind it</p>
                  <ul className="hb-list">{sec.ideas.map((x) => <IdeaCard x={x} key={x.id} />)}</ul>
                </>
              )}
            </div>
          </section>
        );
      })}

      <section className="sec" id="basics">
        <div className="wrap">
          <p className="kx-eyebrow">The basics we start from</p>
          <h2>Built around your work, and yours to keep.</h2>
          <p className="hb-basics-st"><Chips st={["rule"]} /><span>Applies to all five below.</span></p>
          <ul className="hb-basics">{BASICS.map((p) => <li key={p.text}>{p.text}</li>)}</ul>
          <ul className="hb-list" style={{ marginTop: 28 }}>{[IDEA.agents, IDEA["end-to-end"]].map((x) => <IdeaCard x={x} key={x.id} />)}</ul>
        </div>
      </section>

      <section className="dark2 sec" id="reviewed">
        <div className="wrap">
          <p className="kx-eyebrow">Practices we follow, reviewed December 2026</p>
          <h2>Where we stand against current practice.</h2>
          <dl className="hb-rev">
            {REVIEWED.map(([k, t]) => <div key={k}><dt className="mono">{k}</dt><dd>{t}</dd></div>)}
          </dl>
          <p className="sub hb-notclaimed" style={{ maxWidth: "70ch" }}>
            <b>What we do not claim:</b> a certification, zero errors, a blanket privacy guarantee, protection against hidden
            instructions inside documents (that needs a threat model and a test first), or being ahead of any named firm.
          </p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href="/process">Our process, step by step</Link>
            <Link className="btn" href="/security">Security, hosting and data</Link>
            <Link className="btn" href="/work">See our work</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
