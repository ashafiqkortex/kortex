"use client";

import { useEffect, useRef, useState } from "react";

// The day-two journey (Asim, 2 Dec 2026): not a static bar. A visitor watches one system move
// from "find the real problem" to "evolve", and at every stop sees the proof they get, so
// solving the right problem, cost and day-two upkeep are each shown, not promised.
// Auto-plays only while on screen; pauses on hover or focus; respects reduced motion.
const STOPS = [
  {
    k: "Find",
    t: "Find the real problem",
    d: "We sit with the people doing the work and map where the hours, errors and money actually go, across documents, systems and handoffs.",
    p: "A measured baseline you sign off: hours (including time spent checking), errors and cost per task, before anything is built.",
  },
  {
    k: "Decide",
    t: "Pick the cheapest thing that works",
    d: "Each task gets automation, AI or a person. Plain automation where rules do the job, AI only where it earns its place.",
    p: "A cost and benefit for every piece of the build, including what AI will cost to run each month.",
  },
  {
    k: "Build",
    t: "Build your platform",
    d: "It shows up where your people already work, so it isn’t one more login to ignore. It stands on its own where your tools fall short, with a view for each role.",
    p: "Tested on your own data and your own edge cases, not on a demo.",
  },
  {
    k: "Guard",
    t: "Write your rules in",
    d: "Who can see what, who approves what, and what the system may never do on its own.",
    p: "A log of every action: who did it, what changed and who approved it.",
  },
  {
    k: "Trace",
    t: "Show where answers come from",
    d: "Every answer links to the document, email or record it came from. If it can’t be backed, it says so.",
    p: "Click any number and land on its source.",
  },
  {
    k: "Run",
    t: "Watch it every day",
    d: "Checks that catch a wrong answer, a stuck job or a monitor that says “all clear” when it isn’t.",
    p: "A monthly report: time saved after checking, what broke, what was caught, and AI cost against plan.",
  },
  {
    k: "Evolve",
    t: "Improve what pays, retire what doesn’t",
    d: "As your business changes, the system changes with it. Each month we compare today against the baseline.",
    p: "Baseline against today, in numbers you can check yourself.",
  },
];

export function Journey() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hold || !seen || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % STOPS.length), 5200);
    return () => window.clearTimeout(t);
  }, [i, hold, seen]);

  const s = STOPS[i];
  const pct = (i / (STOPS.length - 1)) * 100;

  return (
    <div
      className="jr"
      ref={ref}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="jr-track">
        <div className="jr-rail" aria-hidden="true">
          <span className="jr-fill" style={{ width: `${pct}%` }} />
          <span className="jr-dot" style={{ left: `${pct}%` }} />
        </div>
        <ol className="jr-stops">
          {STOPS.map((x, n) => (
            <li key={x.k}>
              <button
                type="button"
                className={n === i ? "on" : n < i ? "done" : ""}
                aria-current={n === i ? "step" : undefined}
                onClick={() => setI(n)}
              >
                <span className="jr-n">{String(n + 1).padStart(2, "0")}</span>
                {x.k}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="jr-card" key={i} aria-live="polite">
        <div>
          <p className="mono">STEP {i + 1} OF {STOPS.length} · WHAT WE DO</p>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </div>
        <div className="jr-proof">
          <p className="mono">THE PROOF YOU GET</p>
          <p>{s.p}</p>
        </div>
      </div>
      <p className="jr-loop mono">{i === STOPS.length - 1 ? "↺ Then it starts again from Find: new problems, new baseline." : " "}</p>
    </div>
  );
}
