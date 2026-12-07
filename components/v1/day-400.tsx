"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { DAY_400 } from "./answers";
import { AskInChat } from "./ask-in-chat";

// The day-400 questions (interactive plan, 6 Dec 2026): each opens to its answer and the step or promise behind it.
// The first is open by default. Plain disclosure buttons, so keyboard and screen readers get them for free.
// The data-change answer opens the sample monthly report line (SAMPLE DATA, from the process page's Run panel).
export function Day400() {
  const id = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  // The chat link asks the question opened last (the first one until another is opened).
  const [last, setLast] = useState(0);
  const flip = (n: number) => {
    if (!open.has(n)) setLast(n);
    setOpen((s) => { const t = new Set(s); if (t.has(n)) t.delete(n); else t.add(n); return t; });
  };
  const lq = DAY_400[last];
  return (
    <div className="qa4">
      {DAY_400.map((x, n) => {
        const on = open.has(n);
        return (
          <div className={`it${on ? " open" : ""}`} key={x.q}>
            <h3 className="qh">
              <button className="q" type="button" aria-expanded={on} aria-controls={`${id}-a${n}`} onClick={() => flip(n)}>
                {x.q}<span className="pm" aria-hidden="true">{on ? "−" : "+"}</span>
              </button>
            </h3>
            <div className="a" id={`${id}-a${n}`} hidden={!on}>
              {x.a && <p>{x.a}</p>}
              {x.report && (
                <div className="rep">
                  <div className="rh"><span>SAMPLE MONTHLY REPORT · WHAT BROKE</span><b>SAMPLE DATA</b></div>
                  <p>{x.report}</p>
                </div>
              )}
              {x.label && <span className="lbl">{x.label}</span>}
              <Link className="go" href={x.go[0]}>{x.go[1]} →</Link>
            </div>
          </div>
        );
      })}
      <AskInChat className="qa4-chat" q={lq.q} fallback={lq.a || lq.report} />
    </div>
  );
}
