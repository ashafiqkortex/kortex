"use client";

import { useId, useState } from "react";

// The Trace panel's answer (SAMPLE DATA). The [1] and [2] marks open the line each figure is quoted from, so
// "each number links to its source" is something a visitor can do here, not only read (interactive plan, 6 Dec 2026).
const SRC: [string, string][] = [
  ["Contract 2207.pdf · page 14 · clause 9.2", "“Retention of five percent (5%) shall be released thirty (30) days after Final Acceptance.”"],
  ["Email · Re: Change order 3 · from the client’s project manager", "“Agreed, retention for phase two at 3%.”"],
];

export function SourceTrail() {
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);
  const mark = (n: number) => (
    <button type="button" className={`pr-mark${open === n ? " on" : ""}`} aria-expanded={open === n} aria-controls={`${id}-s${n}`}
      aria-label={`Source ${n + 1}: ${SRC[n][0]}`} onClick={() => setOpen(open === n ? null : n)}>[{n + 1}]</button>
  );
  return (
    <>
      <div className="pr-q">What did we agree to on retention in contract 2207?</div>
      <p className="pr-a">5% retention, released 30 days after final acceptance{mark(0)}. Change order 3 lowered it to 3% for phase two{mark(1)}.</p>
      <ul className="pr-srcs">
        {SRC.map(([s, q], n) => (
          <li key={s} id={`${id}-s${n}`} className={open === n ? "on" : ""}>
            <span>[{n + 1}]</span>
            <span>{s}{open === n ? <em>{q}</em> : <small className="pr-tap">Tap [{n + 1}] above to see the quoted line</small>}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
