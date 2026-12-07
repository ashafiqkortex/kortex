"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import Link from "next/link";
import { contactWith } from "@/components/v1/home-v2-links";

// AI + Automation Fit Check (rewritten 2 Dec 2026 from Asim's brief): pick a company size,
// pick the business functions that matter, then eight questions, one per screen. The hints
// change with company size. The result is a starting point for a conversation, not a
// diagnosis, and the page says so. Nothing is sent anywhere; the result shows on screen.

type Size = "smb" | "mid" | "ent";
type Lane = "connect" | "automate" | "control" | "platform";

const SIZES: { id: Size; name: string; who: string; art: "shop" | "office" | "towers" }[] = [
  { id: "smb", name: "Small business", who: "Up to about 50 people. One location or a few crews.", art: "shop" },
  { id: "mid", name: "Mid-market", who: "About 50 to 500 people. Several teams and systems.", art: "office" },
  { id: "ent", name: "Enterprise", who: "500+ people. Several units, brands or regions.", art: "towers" },
];

const FUNCS = ["Finance", "Operations", "Sales", "Legal", "Customer service", "People", "Leadership"] as const;
type Func = (typeof FUNCS)[number];

// Questions the platform would answer for each function, shown in the result.
const EXAMPLES: Record<Func, string[]> = {
  Finance: ["What does my cash flow look like today?", "Which receivables are late, and why?", "What is EBITDA this month, and what moved it?"],
  Operations: ["What was in the scope for this contract?", "Which jobs are behind, and what is holding them?", "Who has the latest version of this document?"],
  Sales: ["Which deals have gone quiet?", "What did we quote this customer last time?", "What does the buyer actually say in their emails?"],
  Legal: ["What did we agree to in this contract?", "What is due before the next deadline?", "Where is the evidence for this claim?"],
  "Customer service": ["Where is my order, technician or ticket?", "What did we promise this customer?", "Which complaints keep coming back?"],
  People: ["How do I do this here?", "Who owns this process?", "What changed in our policies this month?"],
  Leadership: ["What needs my decision today?", "Which projects are slipping?", "Where are we losing money?"],
};

type Q = { id: string; q: string; hint: Record<Size, string>; lane: Lane; item: string; yn?: boolean };

const QUESTIONS: Q[] = [
  {
    id: "find",
    q: "How much time goes into finding information buried in documents, scopes, emails, messages, paper or another system?",
    hint: {
      smb: "A quote in an email, a scope in a PDF, a receipt in the truck.",
      mid: "Contract terms, project status, the latest price list, spread across drives and inboxes.",
      ent: "Across business units, regions and systems of record that don’t share a view.",
    },
    lane: "connect",
    item: "Put your documents, emails and systems behind one question box, with the source shown on its answers",
  },
  {
    id: "correlate",
    q: "Do you have to piece information together from several places before you can make a decision?",
    hint: {
      smb: "“What does my cash look like this month?” takes a spreadsheet and an afternoon.",
      mid: "Receivables, job costs and the pipeline live in different tools and never quite agree.",
      ent: "Getting EBITDA by unit, and what moved it, takes a team and a week.",
    },
    lane: "connect",
    item: "Join the numbers across systems so the answer comes back in one view, traced to its records",
  },
  {
    id: "repeat",
    q: "Do you and your staff do the same tasks over and over?",
    hint: {
      smb: "Typing the same job into the schedule, the timesheet and the invoice.",
      mid: "Weekly reports, reconciliations and status updates assembled by hand.",
      ent: "The same checks and handoffs repeated across teams, each done slightly differently.",
    },
    lane: "automate",
    item: "Automate the repeat work so each thing is entered once and flows where it needs to go",
  },
  {
    id: "handoff",
    q: "Does information someone needs wait until a person remembers to send it?",
    hint: {
      smb: "A customer waits for an update; a crew waits for the scope.",
      mid: "A contractor, a colleague or a customer waits on an email that never goes out.",
      ent: "Teams wait on other teams, and nobody can see where it is stuck.",
    },
    lane: "automate",
    item: "Send it automatically, following your rules, with a person approving anything sensitive",
  },
  {
    id: "friction",
    q: "Are you paying for software, consultants or services to bridge the gaps, and it still isn’t enough?",
    hint: {
      smb: "Five apps that don’t talk to each other, and one person holding them together.",
      mid: "Integrations that break, and consultants who leave a deck instead of a system.",
      ent: "Programs that run for months without a working result.",
    },
    lane: "platform",
    item: "Replace the patchwork with one platform built around how your business actually runs",
    yn: true,
  },
  {
    id: "aitools",
    q: "Are your people using several AI tools on their own, with answers nobody can check and no shared rules?",
    hint: {
      smb: "Everyone has their own chatbot, and client or customer data goes into personal accounts.",
      mid: "Different teams, different tools, made-up answers and no company policy built in.",
      ent: "Shadow AI across units: siloed, unaudited, and outside your guardrails.",
    },
    lane: "control",
    item: "Give everyone one AI with your rules, your data boundaries and sources shown on its answers",
    yn: true,
  },
  {
    id: "checking",
    q: "How much time goes into checking what AI or software gives you before you can trust it?",
    hint: {
      smb: "Re-reading a contract summary, re-adding a quote, double-checking a bill the system read.",
      mid: "Reviewing every draft, re-running reports, fixing numbers that came out wrong on real files.",
      ent: "Whole teams reviewing AI output, because nobody can see where an answer came from.",
    },
    lane: "control",
    item: "Make answers link to their source, so checking takes seconds instead of a redo",
  },
  {
    id: "oneplatform",
    q: "Would one platform across your business functions, with a view for each role, help people decide faster?",
    hint: {
      smb: "The owner, the office and the crew each see what they need, and nothing they don’t.",
      mid: "Finance, operations and sales on one set of facts, each with their own view.",
      ent: "Roles and permissions across units, with approvals and an audit trail built in.",
    },
    lane: "platform",
    item: "One platform with a view per role, built on one set of facts",
    yn: true,
  },
];

const FREQ = [
  { label: "Every day", w: 2 },
  { label: "Sometimes", w: 1 },
  { label: "Rarely", w: 0 },
];
const YN = [
  { label: "Yes", w: 2 },
  { label: "Partly", w: 1 },
  { label: "No", w: 0 },
];

const LANE: Record<Lane, { name: string; color: string }> = {
  connect: { name: "AI + Automation: see it connected", color: "var(--teal)" },
  automate: { name: "Automation", color: "var(--ink2)" },
  control: { name: "Control: your rules, your approvals", color: "var(--amber)" },
  platform: { name: "One platform", color: "var(--teal)" },
};

const START: Record<Size, string> = {
  smb: "We start with the one workflow that eats the most hours, prove it on your own data, then add the next.",
  mid: "We start with the function that hurts most, build it on a platform the rest of the business can join, and measure it against today.",
  ent: "We start with one unit or process, with roles, approvals and audit logs from day one, then roll out unit by unit.",
};

function Art({ kind }: { kind: "shop" | "office" | "towers" }) {
  const s = { stroke: "currentColor", strokeWidth: 1.6, fill: "none", strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 120 72" width="120" height="72" aria-hidden="true">
      <path d="M4 66 H116" {...s} opacity=".5" />
      {kind === "shop" && (
        <g {...s}>
          <path d="M20 66 V34 H62 V66" /><path d="M16 34 L24 22 H58 L66 34" /><path d="M32 66 V48 H44 V66" /><path d="M50 42 H58 V50 H50 Z" />
          <path d="M74 66 V52 H96 L104 58 V66" /><circle cx="80" cy="66" r="4" /><circle cx="98" cy="66" r="4" />
        </g>
      )}
      {kind === "office" && (
        <g {...s}>
          <path d="M30 66 V20 H76 V66" /><path d="M40 30 H48 M58 30 H66 M40 40 H48 M58 40 H66 M40 50 H48 M58 50 H66" /><path d="M50 66 V58 H56 V66" />
          <path d="M84 66 V40 H100 V66" /><path d="M88 48 H96 M88 56 H96" />
        </g>
      )}
      {kind === "towers" && (
        <g {...s}>
          <path d="M14 66 V30 H32 V66" /><path d="M40 66 V10 H62 V66" /><path d="M70 66 V22 H90 V66" /><path d="M96 66 V40 H110 V66" />
          <path d="M46 20 H56 M46 30 H56 M46 40 H56 M46 50 H56 M76 32 H84 M76 42 H84 M76 52 H84 M19 40 H27 M19 50 H27" />
          <circle cx="51" cy="6" r="2" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

export function FitCheck() {
  const [size, setSize] = useState<Size | null>(null);
  const [funcs, setFuncs] = useState<Func[]>([]);
  const [step, setStep] = useState(0); // 0 size, 1 functions, 2..8 questions, 9 result
  const [a, setA] = useState<Record<string, number>>({});

  const total = QUESTIONS.length + 2;
  const qi = step - 2;
  const q = QUESTIONS[qi];
  const done = step >= total;
  useEffect(() => {
    // Only that it was finished: never the answers or the company size (live-ready walk K1).
    if (done) track("fit_check_complete", {});
  }, [done]);
  // Which step people reach, so drop-off can be seen (S12). The step number only.
  useEffect(() => { if (step > 0 && !done) track("fit_check_step", { step }); }, [step, done]);

  // A double tap must not skip a question (K5): ignore taps while the step change is pending.
  const pending = useRef(false);
  const pick = (w: number) => {
    if (pending.current) return;
    pending.current = true;
    setA({ ...a, [q.id]: w });
    window.setTimeout(() => { setStep((n) => n + 1); pending.current = false; }, 220);
  };
  const toggle = (f: Func) => setFuncs(funcs.includes(f) ? funcs.filter((x) => x !== f) : [...funcs, f]);
  const restart = () => { setSize(null); setFuncs([]); setA({}); setStep(0); };

  const hits = QUESTIONS.filter((x) => (a[x.id] ?? 0) > 0).sort((x, y) => (a[y.id] ?? 0) - (a[x.id] ?? 0));
  const lanes = (Object.keys(LANE) as Lane[]).filter((l) => hits.some((h) => h.lane === l));
  const shownFuncs: Func[] = funcs.length ? funcs : ["Leadership", "Finance", "Operations"];
  // "Talk it through" opens the contact form with this result filled in (editable; the visitor sends it).
  const sizeName = SIZES.find((s) => s.id === size)?.name ?? "";
  const resultMsg = [
    `From my AI + Automation Fit Check (${sizeName}):`,
    hits.length ? `Start with: ${hits[0].item.charAt(0).toLowerCase() + hits[0].item.slice(1)}.` : "Nothing looked urgent.",
    hits.length > 1 ? `Also flagged: ${hits.slice(1).map((h) => h.item.charAt(0).toLowerCase() + h.item.slice(1)).join("; ")}.` : "",
    funcs.length ? `Where to help first: ${funcs.join(", ")}.` : "",
  ].filter(Boolean).join("\n");

  return (
    <div className="fc2">
      <div className="fc2-prog" aria-hidden="true"><span style={{ width: `${(Math.min(step, total) / total) * 100}%` }} /></div>
      <p className="mono fc2-count" aria-live="polite">{done ? "Your result" : step === 0 ? "Before the questions · your company size" : step === 1 ? "Before the questions · where to help first (optional)" : `Question ${qi + 1} of ${QUESTIONS.length}`}</p>

      {step === 0 && (
        <div className="fc2-step" key="size">
          <h2>How big is your business?</h2>
          <p className="sub">The questions and examples change to fit.</p>
          <div className="fc2-sizes">
            {SIZES.map((s) => (
              <button type="button" key={s.id} className={size === s.id ? "on" : ""} onClick={() => { setSize(s.id); window.setTimeout(() => setStep(1), 220); }}>
                <Art kind={s.art} />
                <b>{s.name}</b>
                <span>{s.who}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="fc2-step" key="funcs">
          <h2>Where would you want AI + Automation to help first?</h2>
          <p className="sub">Pick any that apply. You can skip this.</p>
          <div className="fc2-chips">
            {FUNCS.map((f) => (
              <button type="button" key={f} className={funcs.includes(f) ? "on" : ""} aria-pressed={funcs.includes(f)} onClick={() => toggle(f)}>{f}</button>
            ))}
          </div>
          <div className="fc2-nav">
            <button type="button" className="btn" onClick={() => setStep(0)}>Back</button>
            <button type="button" className="btn solid" onClick={() => setStep(2)}>{funcs.length ? "Next" : "Skip"}</button>
          </div>
        </div>
      )}

      {q && size && !done && (
        <div className="fc2-step" key={q.id}>
          <h2>{q.q}</h2>
          <p className="sub fc2-hint">{q.hint[size]}</p>
          <div className="fc2-opts">
            {(q.yn ? YN : FREQ).map((o) => (
              <button type="button" key={o.label} className={a[q.id] === o.w ? "on" : ""} onClick={() => pick(o.w)}>{o.label}</button>
            ))}
          </div>
          <div className="fc2-nav">
            <button type="button" className="btn" onClick={() => setStep(step - 1)}>Back</button>
          </div>
        </div>
      )}

      {done && size && (
        <section className="res" aria-live="polite">
          <p className="kx-eyebrow">Your AI + Automation Fit Check · {SIZES.find((s) => s.id === size)?.name}</p>
          {hits.length === 0 ? (
            <>
              <h2 style={{ fontSize: 28 }}>Good news: nothing here looks urgent.</h2>
              <p className="sub">Your answers don&rsquo;t point to a problem worth a project. If something else stings, a Straight Talk call is free and short.</p>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: 28 }}>Start with: {hits[0].item.charAt(0).toLowerCase() + hits[0].item.slice(1)}.</h2>
              <p className="sub">{START[size]}</p>
              <div className="res3">
                {lanes.map((l) => (
                  <div key={l}>
                    <div className="mono" style={{ color: LANE[l].color }}>{LANE[l].name.toUpperCase()}</div>
                    <ul>{hits.filter((h) => h.lane === l).map((h) => <li key={h.id}>{h.item}</li>)}</ul>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="fc2-ex">
            <p className="mono" style={{ margin: "0 0 10px" }}>QUESTIONS YOUR PLATFORM WOULD ANSWER, WITH THE SOURCE</p>
            <div className="fc2-exg">
              {shownFuncs.map((f) => (
                <div key={f}>
                  <b>{f}</b>
                  <ul>{EXAMPLES[f].map((e) => <li key={e}>&ldquo;{e}&rdquo;</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <p className="note">A starting point from your answers, not a diagnosis. In a free 30-minute call we look at the real work and tell you what is worth fixing first, whether or not you hire us.</p>
          <div className="ctas" style={{ marginTop: 16 }}>
            <Link className="btn solid" href={contactWith(`From your Fit Check result · ${sizeName}`, resultMsg)}>Talk it through: request a Straight Talk call</Link>
            <button className="btn" type="button" onClick={restart}>Start again</button>
          </div>
        </section>
      )}
    </div>
  );
}
