"use client";

import { useEffect, useState } from "react";

// Hero card: one person asks the platform a question; the answer comes back with its sources
// and, where something is hard to undo, waits for a person. Rotates through roles so a
// contractor, a CFO and a general counsel each see their own question within ~20 seconds.
// All figures are SAMPLE DATA for a fictional company and the card says so.
type Ask = { role: string; q: string; a: string; src: string[]; act: string; who: string };

const ASKS: Ask[] = [
  {
    role: "Owner",
    q: "Why did margin drop this month?",
    a: "Down 3.1 points. Overtime on the Harbor job added $22,400, and a supplier credit of $16,100 hasn’t been applied yet.",
    src: ["payroll · week 47", "ledger 6100", "credit-memo-118.pdf"],
    act: "Apply the $16,100 credit",
    who: "Controller approves",
  },
  {
    role: "Operations",
    q: "What did we agree to in contract 2207?",
    a: "Quarterly service on 14 rooftop units. Filters and belts are included. Compressor repairs are billed separately, at the rates in change order 3.",
    src: ["contract-2207.pdf · p.4", "change-order-3.pdf"],
    act: "Send the scope to the crew lead",
    who: "Sends on its own",
  },
  {
    role: "Finance",
    q: "Which late invoices are holding up cash?",
    a: "$186,400 across 9 invoices over 60 days. Three customers make up 71%. One says payment is waiting on a signed delivery note.",
    src: ["receivables · 1 Dec", "email from Lakeview, 24 Nov"],
    act: "Draft 9 reminders",
    who: "You approve before they go",
  },
  {
    role: "Legal",
    q: "What’s due before the 9 December hearing?",
    a: "Three exhibits. Two are filed. The signed delivery note is missing, and it was last seen in an email on 12 October.",
    src: ["case register", "exhibit list v3", "email · 12 Oct"],
    act: "Ask the sender for the original",
    who: "Counsel approves",
  },
  {
    role: "Sales",
    q: "Which deals say “closing this month” but have gone quiet?",
    a: "4 deals worth $310,000. On each, the buyer last replied more than 14 days ago. One asked for revised pricing that was never sent.",
    src: ["CRM pipeline", "4 email threads"],
    act: "Send the revised pricing",
    who: "Sales lead approves",
  },
];

export function HeroAsk() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % ASKS.length), 6500);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  const k = ASKS[i];
  return (
    <div
      className="ask"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ask-roles" role="tablist" aria-label="Pick a role">
        {ASKS.map((x, n) => (
          <button
            key={x.role}
            role="tab"
            aria-selected={n === i}
            className={n === i ? "on" : ""}
            onClick={() => setI(n)}
            type="button"
          >
            {x.role}
          </button>
        ))}
      </div>
      <div className="ask-body" key={i} aria-live="polite">
        <p className="ask-q"><span className="mono">{k.role.toUpperCase()} ASKS</span>{k.q}</p>
        <p className="ask-a">{k.a}</p>
        <div className="ask-src">
          {k.src.map((s) => (
            <span key={s}>↗ {s}</span>
          ))}
        </div>
        <div className="ask-act">
          <span className="ok">{k.act}</span>
          <span className="who">{k.who}</span>
        </div>
      </div>
      <div className="ask-bar" aria-hidden="true">
        <span key={`${i}-${paused}`} className={paused ? "" : "run"} />
      </div>
    </div>
  );
}
