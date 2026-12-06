"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { HOLD, PauseToggle, useCanTour, useTabHidden, type Bar } from "./tour";

// The day-two journey (Asim, 2 Dec 2026): not a static bar. A visitor watches one system move
// from "find the real problem" to "evolve", and at every stop sees the proof they get, so
// solving the right problem, cost and day-two upkeep are each shown, not promised.
// It tours itself in the hero's motion language (tour.tsx, 6 Dec 2026: the owner read the old jumping dot as static):
// within each step the amber rail and its dot glide toward the next stop and the active step's thin line fills, both
// CSS animations whose end advances the tour (no script per frame). It pauses only while the pointer is on the card
// or the step controls, while keyboard focus is inside, off screen, in a hidden tab, or with the pause toggle
// (WCAG 2.2.2). A manual pick holds that step for 10 s of un-paused time. Reduced motion: no touring, no glide.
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
    d: "Answers link to the document, email or record they came from. Our rule: if an answer can’t be backed, it says so.",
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

// Seconds per step: about 6 s, longer for longer cards (3.5 s plus 0.08 s a word; the longest card, Build, gets 7.4 s).
const words = (x: (typeof STOPS)[number]) => `${x.t} ${x.d} ${x.p}`.split(/\s+/).length;
const DUR = STOPS.map((x) => +(3.5 + 0.08 * words(x)).toFixed(2));
const N = STOPS.length;
const at = (n: number) => n / (N - 1);
// Where the pointer or keyboard focus pauses the tour: the card and the step controls (not the whole section).
const ZONE = ".jr-card,.jr-ctl";
const inZone = (t: EventTarget | null) => t instanceof Element && !!t.closest(ZONE);

export function Journey() {
  const id = useId();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [bar, setBar] = useState<Bar>({ seq: 0, held: false });
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [kbd, setKbd] = useState(false);
  const [seen, setSeen] = useState(false);
  const canTour = useCanTour();
  const hidden = useTabHidden();
  const run = canTour ? !(paused || hover || kbd || !seen || hidden) : null;
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Phones: the step pills scroll inside their own row; keep the active one in view without moving the page.
  useEffect(() => {
    const r = row.current, b = tabs.current[i];
    if (!r || !b || r.scrollWidth <= r.clientWidth) return;
    const left = b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2;
    r.scrollTo({ left: Math.max(0, left), behavior: canTour ? "smooth" : "auto" });
  }, [i, canTour]);

  const go = (k: number, held: boolean) => {
    setDir(k > i || (i === N - 1 && k === 0 && !held) ? 1 : -1);
    setI(k);
    setBar((b) => ({ seq: b.seq + 1, held }));
  };
  const pick = (k: number) => go(k, true);
  const next = () => { if (canTour) go((i + 1) % N, false); };
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: N - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const k = (to + N) % N;
    pick(k);
    tabs.current[k]?.focus();
  };

  const s = STOPS[i];
  const dur = bar.held ? HOLD : DUR[i];
  // The glide runs from this stop toward the next; the last stop (Evolve) holds full while its line fills.
  const glide = { "--a": at(i), "--b": i === N - 1 ? 1 : at(i + 1), animationDuration: `${dur}s` } as React.CSSProperties;

  return (
    <div
      className={`jr${run === false ? " tour-paused" : ""}${run === null ? " tour-still" : ""}`}
      ref={ref}
      onPointerMove={(e) => { if (e.pointerType === "mouse") setHover(inZone(e.target)); }}
      onPointerLeave={() => setHover(false)}
      onPointerDown={(e) => { if (e.pointerType !== "mouse" && inZone(e.target) && !(e.target as Element).closest("button")) setBar((b) => ({ seq: b.seq + 1, held: true })); }}
      onFocus={(e) => setKbd((e.target as Element).matches(":focus-visible"))}
      onBlur={(e) => { if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) setKbd(false); }}
    >
      <div className="jr-ctl">
        <div className="jr-track">
          <div className="jr-rail" aria-hidden="true">
            <span key={`f${bar.seq}`} className="jr-fill tour-glide" style={glide} />
            <span key={`d${bar.seq}`} className="jr-dot tour-glide" style={glide} />
          </div>
          <div className="jr-stops" ref={row} role="tablist" onKeyDown={key}>
            {STOPS.map((x, n) => (
              <button
                key={x.k}
                ref={(b) => { tabs.current[n] = b; }}
                type="button"
                role="tab"
                id={`${id}-t${n}`}
                aria-controls={`${id}-p`}
                aria-selected={n === i}
                tabIndex={n === i ? 0 : -1}
                className={n === i ? "on" : n < i ? "done" : ""}
                onClick={() => pick(n)}
              >
                <span className="jr-n">{String(n + 1).padStart(2, "0")}</span>
                {x.k}
                {n === i && (
                  <span className="tr" aria-hidden="true">
                    <i key={bar.seq} className="tour-fill" style={{ animationDuration: `${dur}s` }} onAnimationEnd={next} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        {canTour && <PauseToggle label="Pause steps" paused={paused} onToggle={() => setPaused((v) => !v)} />}
      </div>
      <div className="jr-card" key={i} id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${i}`} tabIndex={0}
        aria-live={run ? "off" : "polite"} style={{ "--dx": `${dir * 16}px` } as React.CSSProperties}>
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
