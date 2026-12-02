"use client";

import { useState } from "react";
import Link from "next/link";
import { HOME as V2 } from "@/components/v1/home-v2-links";

type Lane = "software" | "ai" | "you" | "daytwo";

// Six questions. Each answer adds weight to one lane. The result is a starting point
// for a conversation, not a diagnosis, and the page says so.
const QUESTIONS: { id: string; q: string; hint: string; lane: Lane; item: string; yesNo?: boolean }[] = [
  { id: "retype", q: "How often does the same information get typed into more than one place?", hint: "A job into the schedule, the timesheet and the invoice, for example.", lane: "software", item: "Type each job once and let it flow to payroll and billing" },
  { id: "reconcile", q: "How often does someone reconcile numbers by hand?", hint: "Receivables, job costs, fringe totals, inventory counts.", lane: "software", item: "Check the totals automatically against the books" },
  { id: "documents", q: "How often does your team read messy documents to pull out the details?", hint: "Supplier bills, PDFs, emails, scanned forms.", lane: "ai", item: "Let AI read the documents, with software checking what it read" },
  { id: "questions", q: "How often do customers or staff ask the same questions?", hint: "“Where’s my tech?”, “What’s the status?”, “What did we quote?”", lane: "ai", item: "Answer routine questions from your own records, with the source shown" },
  { id: "money", q: "How often does money go out, or a promise get made, without a second look?", hint: "Paying a supplier, approving overtime, quoting a price.", lane: "you", item: "Have the system prepare it and a person approve it" },
  { id: "tried", q: "Have you already paid for an AI tool that didn’t change much?", hint: "A chatbot, an AI add-on to your software, a pilot that stalled.", lane: "daytwo", item: "Engineer the part around your AI: sources, rules and upkeep", yesNo: true },
];

const YESNO = [
  { label: "Yes", w: 2 },
  { label: "Partly", w: 1 },
  { label: "No", w: 0 },
];

const ANSWERS = [
  { label: "Every day", w: 2 },
  { label: "Sometimes", w: 1 },
  { label: "Rarely", w: 0 },
];

const LANE_NAME: Record<Lane, string> = {
  software: "Plain software",
  ai: "AI, built right",
  you: "Your sign-off",
  daytwo: "Fix what you already bought",
};

export function FitCheck() {
  const [a, setA] = useState<Record<string, number>>({});
  const answered = Object.keys(a).length;
  const done = answered === QUESTIONS.length;

  const hits = QUESTIONS.filter((q) => (a[q.id] ?? 0) > 0).sort((x, y) => (a[y.id] ?? 0) - (a[x.id] ?? 0));
  const first = hits[0];
  const lanes: Lane[] = ["software", "ai", "you", "daytwo"];
  const aiCount = hits.filter((q) => q.lane === "ai").length;

  return (
    <div className="fc">
      <p className="progress" aria-live="polite">{answered} of {QUESTIONS.length} answered</p>
      {QUESTIONS.map((q, i) => (
        <fieldset className="fcq" key={q.id}>
          <legend>{i + 1}. {q.q}</legend>
          <p className="hint">{q.hint}</p>
          <div className="opts">
            {(q.yesNo ? YESNO : ANSWERS).map((o) => (
              <label key={o.label}>
                <input type="radio" name={q.id} id={`${q.id}-${o.w}`} checked={a[q.id] === o.w} onChange={() => setA({ ...a, [q.id]: o.w })} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {done && (
        <section className="res" aria-live="polite">
          <p className="eyebrow">Your AI Fit Check</p>
          {hits.length === 0 ? (
            <>
              <h2 style={{ fontSize: 28 }}>Good news: nothing here is urgent.</h2>
              <p className="sub">Your answers don&rsquo;t point to a problem worth a project. If something else stings, a Straight Talk call is free and short.</p>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: 28 }}>
                {aiCount === 0 ? "Your first fixes don’t need AI at all." : `${aiCount} of your ${hits.length} problem areas need AI. The rest is plain software or your sign-off.`}
              </h2>
              <p className="sub"><b style={{ color: "var(--ink)" }}>Start with:</b> {first.item.toLowerCase()}.</p>
              <div className="res3">
                {lanes.map((l) => {
                  const items = hits.filter((q) => q.lane === l);
                  if (!items.length) return null;
                  return (
                    <div key={l}>
                      <div className="mono" style={{ color: l === "ai" ? "var(--teal)" : l === "you" ? "var(--amber)" : "var(--ink2)" }}>{LANE_NAME[l].toUpperCase()}</div>
                      <ul>{items.map((q) => <li key={q.id}>{q.item}</li>)}</ul>
                    </div>
                  );
                })}
              </div>
            </>
          )}
          <p className="note">A starting point from six answers, not a diagnosis. In a free 30-minute call we look at the real work and tell you what is worth fixing first.</p>
          <div className="ctas" style={{ marginTop: 16 }}>
            <Link className="btn solid" href={V2.book}>Talk it through: book a Straight Talk call</Link>
            <button className="btn" type="button" onClick={() => setA({})}>Start again</button>
          </div>
        </section>
      )}
    </div>
  );
}
