import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { HOME, CtaBand, contactWith } from "@/components/v1/home-v2-links";
import { Scenario } from "./scenarios";
import { PROMISES, promiseHref } from "@/components/v1/promises";
import { Flow, type FlowSpec } from "@/components/v1/flow/flow";
import { COST, FALLS_ON_US, IT_APPROVE, OWNER_IT } from "@/components/v1/answers";
import "../home-v2.css";
import { KX2 } from "@/components/v1/kx2";

// "See how we work" (2 Dec 2026, Asim: replaces "No deck, no demo" on the contact page). Build-menu plan (6 Dec 2026):
// the size tabs became three ordinary sections, one per role path (#owners, #operations-finance, #it-security-risk),
// each opening with the questions that role asks first. Role answers use only facts already on the site (home,
// process, security) or the plan's status table, with its labels. Each path repeats the four promises and ends in
// an action.
// One walk-through per company size. Only Hot & Cold is a named client result; the
// mid-market and enterprise walk-throughs are scenarios with sample data and say so.
// No video slot until real screen recordings exist (VIDEO_PLAN.md); the proof card sits beside the steps instead.
export const metadata: Metadata = withShare({
  title: "A Path for Each Role | How We Work | Kortex",
  description:
    "How Kortex works with owners, COOs and CFOs, and IT, security and risk leaders: the questions each asks first, then a small business, mid-market and enterprise build, step by step.",
  alternates: { canonical: "https://kortexconsulting.com/how-we-work" },
});

// Flow theme: each walk-through's Decide / Build / Guard steps, drawn. Hot & Cold is a real client build and is
// labelled as such; the other two are scenarios with sample data.
const SMB: FlowSpec = {
  id: "hw-smb",
  tag: "Workflow diagram · Hot & Cold build",
  inLabel: "A ticket from the field",
  inputs: [["a phone ticket", "phone"], "spoken notes", "photos"],
  auto: ["Sets the wage class as hours go in", "Keeps original values through each change"],
  ai: ["Turns spoken notes and photos into clean entries"],
  check: { by: "the office", cap: "The office reviews each ticket before it becomes an invoice" },
  ready: { pill: "approved", out: "The invoice goes to QuickBooks", gain: "From the reviewed ticket, without re-typing." },
};
const MID: FlowSpec = {
  id: "hw-mid",
  tag: "Workflow diagram · sample data",
  inLabel: "Three systems, one set of facts",
  inputs: [["buyers' emails", "mail"], ["contracts", "doc"], "receivables and projects"],
  auto: ["Joins the systems", "Opens each figure on its source document", "Shows each role only its own view"],
  ai: ["Reads the emails and contracts", "Drafts what it would post"],
  check: { by: "a person", cap: "Anything posted to the books waits for a person" },
  ready: { pill: "approved", out: "One set of facts for finance, sales and operations" },
  held: { pill: "to a person", out: "Anything that touches money or customers." },
};
const ENT: FlowSpec = {
  id: "hw-ent",
  tag: "Workflow diagram · sample data",
  inLabel: "Many brands",
  inputs: ["brand content", "guest questions", "each brand's look"],
  auto: ["Publishes from one shared set of building blocks", "Rolls out in batches"],
  ai: ["Drafts content and guest answers in each language, from approved content"],
  check: { by: "the brand team", cap: "New AI-written content is approved before it goes live; each batch is measured before the next" },
  ready: { pill: "next batch", out: "Brand teams keep their own look", gain: "Changes made once, not hundreds of times." },
  held: { pill: "rolled back", out: "Per property, in minutes." },
};

type Role = {
  id: string; size: "smb" | "mid" | "ent"; who: string; h: string;
  qa: [string, string][];
  actions: [string, string, boolean][];
};

const ROLES: Role[] = [
  {
    id: "owners", size: "smb", who: "Owners of smaller businesses",
    h: "What you own, how long it takes, and what support is optional.",
    qa: [
      ["What do I own?", "The code, the data and the architecture, in writing. No per-seat rent. If you ever leave us, you keep everything."],
      ["How long does it take?", "Each piece goes live on its own and is used on real work for a few weeks, fixed where it is wrong, before the next one starts. The proposal names the first piece and when it is expected to go live."],
      COST,
      OWNER_IT,
      ["Is support optional?", "Yes. You get the code, the documentation and the operating manual at hand-off. Ongoing support is scoped separately, only if you want it."],
    ],
    actions: [[HOME.fitCheck, "Take the AI + Automation Fit Check", true], [HOME.book, "Request a Straight Talk call", false]],
  },
  {
    id: "operations-finance", size: "mid", who: "COOs and CFOs",
    h: "Who runs it, how much checking it takes, and what the AI uses.",
    qa: [
      ["Who operates it?", "Your team, inside the tools they already use, with a view for each role. Optional support after hand-off, only if you want it."],
      ["How much checking does it take?", "Figures link back to the document they came from, so a controller checks by opening the source, not by redoing the work."],
      ["Who approves what?", "Your rules decide who signs off on money, prices, contracts and anything hard to undo. A bill above someone's limit goes to the person who can sign it."],
      FALLS_ON_US,
      ["What will the AI use?", "Model use runs against an allowance only the owner can raise, and a preview estimates calls and time from past runs. In use on systems we run. It is an estimate, not a guaranteed bill."],
    ],
    actions: [[HOME.book, "Request a Straight Talk call", true], ["/solutions/finance", "See Finance and approvals", false]],
  },
  {
    id: "it-security-risk", size: "ent", who: "IT, security and risk leaders",
    h: "Who approves, how changes are tested and undone, and where data lives.",
    qa: [
      IT_APPROVE,
      ["Who approves?", "Access is set by role and checked on the server for each action. Approvals for money, permissions and releases need a fresh face or fingerprint sign-off, and a model may recommend a next step but cannot approve one. In use on systems we run."],
      ["How are changes tested and undone?", "A higher-risk release goes ahead only if the exact version being released passed its tests, and releases can be rolled back. In use in how we build and release. A rollback cannot unsend an email or reverse a payment."],
      ["Where does our data live?", "Where your data lives, and whether any model may learn from it, is agreed in writing before we start."],
      ["How far has each practice gone?", "Each one on How we build carries its label: in use on systems we run, in use in how we build and release, our rule, or being built."],
    ],
    actions: [[contactWith("Your security questions", "We have security questions for the design. Our questionnaire covers: "), "Send us your security questions", true], ["/security", "Security, hosting and data", false]],
  },
];

const FLOWS = { smb: <Flow spec={SMB} />, mid: <Flow spec={MID} />, ent: <Flow spec={ENT} /> };

export default function HowWeWorkPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">Working with us</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>One way of working. A path for each role.</h1>
        <p className="lede">Pick the role closest to yours. Each path starts with the questions that role asks first, then walks through a build step by step, with the proof at each step: a small business, a mid-market company and an enterprise.</p>
        <nav className="hw-jump" aria-label="Your path">
          {ROLES.map((r) => <a key={r.id} href={`#${r.id}`}>{r.who} <span aria-hidden="true">↓</span></a>)}
        </nav>
      </div>
      {ROLES.map((r, i) => (
        <section className={`sec hw-role${i % 2 ? "" : " dark2"}`} id={r.id} key={r.id}>
          <div className="wrap">
            <p className="kx-eyebrow">Your path · {r.who}</p>
            <h2>{r.h}</h2>
            <div className="hw-rgrid">
              <dl className="hw-qa">
                {r.qa.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
              </dl>
              <div className="hw-rside">
                <p className="mono hw-rlabel">The four promises</p>
                <ul className="hw-promises">
                  {PROMISES.map((p) => <li key={p.id}><Link href={promiseHref(p.id)}><b>{p.name}</b><span>{p.short}</span></Link></li>)}
                </ul>
                <div className="ctas hw-ractions">
                  {r.actions.map(([href, label, solid]) => <Link key={label} className={`btn${solid ? " solid" : ""}`} href={href}>{label}</Link>)}
                </div>
                {r.id === "it-security-risk" && <p className="hw-rnote">Bring your security questionnaire; the answers go into the proposal.</p>}
              </div>
            </div>
            <Scenario id={r.size} flow={FLOWS[r.size]} />
          </div>
        </section>
      ))}
      <section className="sec">
        <div className="wrap">
          <p className="kx-eyebrow">The same seven steps, every time</p>
          <p className="sub" style={{ maxWidth: "62ch" }}>How we make sure it solves the right problem, is worth what it costs, and keeps working: <Link href="/process" style={{ color: "var(--teal)", fontWeight: 600 }}>see Our process, step by step →</Link></p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
            <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
