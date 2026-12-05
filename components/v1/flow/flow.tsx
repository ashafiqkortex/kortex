import type { CSSProperties } from "react";
import { FlowPlay } from "./flow-play";
import "./flow.css";

// The site-wide "Data flow" theme (owner-approved render, 4-5 Dec 2026; strategy/2026-12-reposition/flow-theme).
// One server-rendered diagram: INPUT -> AUTOMATION (rules, matching, moving; no AI) -> AI (reading, extracting,
// drafting) -> CHECKPOINT (a person or a rule, the lens taken from the home hero) -> OUTCOME, ready or held.
// Plain SVG + CSS; FlowPlay only arms, queues and plays each diagram once. Without JS, on phones, with reduced
// motion or Save-Data the complete still is what shows. Every visitor-facing word comes from the page's own claims.

export type FlowIcon = "mail" | "doc" | "box" | "phone";

export type FlowSpec = {
  /** Stable key, also the test hook (?t=1.2&k=<id>). */
  id: string;
  /** Visible label, e.g. "Workflow diagram · sample data". */
  tag: string;
  /** Short label over the inputs. */
  inLabel?: string;
  inputs: (string | [string, FlowIcon])[];
  /** A paper "before" ticket in place of input chips (Hot & Cold). */
  ticket?: { k: string; t: string; miss: string };
  auto: string[];
  /** AI operations. Empty = the page says no AI is needed for this step; `aiNone` says why. */
  ai: string[];
  aiNone?: string;
  /** Who or what decides, e.g. "A person" or "A rule"; and what the check is, in the page's words. */
  check: { by: string; cap: string };
  ready: { pill: string; out: string; gain?: string };
  held?: { pill: string; out?: string };
  /** Paper ground (light sections). */
  paper?: boolean;
  /** Accessible summary; defaults to a sentence built from the parts. */
  label?: string;
};

const W = 1000;
const IX = 160; // inputs end
const A0 = 240, A1 = 400; // automation card
const B0 = 425, B1 = 585; // AI card
const LX = 680, R = 24; // checkpoint lens
const OX = 830; // outcomes
const STEP = 56;

type V = CSSProperties & Record<`--${string}`, string>;
const pc = (x: number, y: number, h: number): V => ({ left: `${(x / W) * 100}%`, top: `${((y / h) * 100).toFixed(2)}%` });
const r = (n: number) => Math.round(n);
const curve = (x0: number, y0: number, x1: number, y1: number, b = 0.5) => {
  const dx = (x1 - x0) * b;
  return `M${r(x0)} ${r(y0)}C${r(x0 + dx)} ${r(y0)} ${r(x1 - dx)} ${r(y1)} ${r(x1)} ${r(y1)}`;
};
const dl = (d: number): V => ({ "--d": `${d.toFixed(2)}s` });

/** Hero-style bundle: faint strands, one bright strand carrying a train of dots. */
function Bundle({ x0, y0, x1, y1, d, k = 0.25, cream = true, out = false }: { x0: number; y0: number; x1: number; y1: number; d: number; k?: number; cream?: boolean; out?: boolean }) {
  const o = out ? " xu" : "";
  const main = curve(x0, y0, x1, y1, out ? 0.45 : 0.5);
  return (
    <g style={dl(d)}>
      {(out ? [-5, 5] : [-6, 6]).map((s) => (
        <path key={s} className={`xs xf${o}`} pathLength={1} d={curve(x0, y0 + s, x1, y1 + s * (out ? 1.6 : k), out ? 0.45 : 0.5)} />
      ))}
      <path className={`xs xm${o}`} pathLength={1} d={main} />
      <path className="xd" pathLength={1} d={main} />
      {cream && <path className="xd xc" pathLength={1} d={curve(x0, y0 - 3, x1, y1 - 3 * k)} />}
    </g>
  );
}

function Lens({ id }: { id: string }) {
  const h = `kfh-${id}`, c = `kfc-${id}`;
  return (
    <span className="kf-lens" aria-hidden="true">
      <svg className="xl" viewBox="-50 -50 100 100">
        <defs>
          <radialGradient id={h}><stop offset="0" stopColor="#F0A020" stopOpacity=".42" /><stop offset=".55" stopColor="#F0A020" stopOpacity=".12" /><stop offset="1" stopColor="#F0A020" stopOpacity="0" /></radialGradient>
          <radialGradient id={c}><stop offset="0" stopColor="#FFF4DE" /><stop offset=".3" stopColor="#FFD696" /><stop offset=".72" stopColor="#F0A020" stopOpacity=".75" /><stop offset="1" stopColor="#F0A020" stopOpacity=".08" /></radialGradient>
        </defs>
        <circle r="49" fill={`url(#${h})`} /><circle r="27" fill="#141517" /><circle r="21" fill={`url(#${c})`} />
        <circle r="27" fill="none" stroke="#F0A020" strokeWidth="1.6" />
        <path d="M0-27v-8M0 27v8M-27 0h-8M27 0h8" stroke="#F0A020" strokeWidth="1.6" />
        <circle r="3.2" fill="#FFF8EA" />
      </svg>
    </span>
  );
}

const OK = <svg className="xg" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.4l2.6 2.4L10 3.4" /></svg>;
const HOLD = <svg className="xg" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5v7M8 2.5v7" /></svg>;
const ICON: Record<FlowIcon, string> = {
  mail: "M2 3.5h10v7H2zM2 3.5l5 4 5-4",
  doc: "M3.5 1.5h5l2.5 2.5v8.5h-7.5zM8.5 1.5V4H11",
  box: "M2 2.5h10v9H2zM2 7h10M5.5 4.7h3M5.5 9.2h3",
  phone: "M4 1.5h6v11H4zM6.3 10.5h1.4",
};

/** The small checkpoint mark, CSS only, for lists and lanes that sit beside a diagram. */
export function FlowMark() {
  return <i className="kf-dot" aria-hidden="true" />;
}

export function Flow({ spec }: { spec: FlowSpec }) {
  const { id, inputs, ticket, auto, ai, check, ready, held } = spec;
  const n = ticket ? 1 : inputs.length;
  const H = Math.max(380, n * STEP + 120);
  const ly = H / 2 + 12;
  const ys = ticket ? [ly] : inputs.map((_, i) => ly + (i - (n - 1) / 2) * STEP);
  const yr = ly - 78, yh = ly + 84;
  const lbl =
    spec.label ??
    `${spec.tag}. ${ticket ? `${ticket.k}: ${ticket.t}, ${ticket.miss}` : inputs.map((x) => (typeof x === "string" ? x : x[0])).join(", ")}. ` +
      `Automation: ${auto.join("; ")}. AI: ${ai.length ? ai.join("; ") : spec.aiNone ?? "not used here"}. ` +
      `Checkpoint, ${check.by}: ${check.cap}. Ready: ${ready.out}${held ? `. Held: ${held.pill}` : ""}.`;
  return (
    <figure className={`kf${spec.paper ? " xp" : ""}`} data-k={id} role="img" aria-label={lbl}>
      <FlowPlay />
      <div className="kf-d" style={{ aspectRatio: `${W}/${H}` }} aria-hidden="true">
        <svg className="kf-w" viewBox={`0 0 ${W} ${H}`}>
          {ys.map((y, i) => (
            <Bundle key={i} x0={ticket ? IX + 8 : IX + 6} y0={y} x1={A0} y1={ly} d={i * 0.06} k={ticket ? 0.2 : 0.3} />
          ))}
          <Bundle x0={A1} y0={ly} x1={B0} y1={ly} d={0.7} cream={false} />
          <Bundle x0={B1} y0={ly} x1={LX - R} y1={ly} d={1.0} />
          <Bundle x0={LX + R} y0={ly} x1={OX - 12} y1={yr} d={1.5} out cream={false} />
          {held && (
            <g style={dl(1.55)}>
              <path className="xs xh" pathLength={1} style={{ "--u": ".6s" } as V} d={curve(LX + R, ly, OX - 20, yh, 0.45)} />
              <path className="xe" pathLength={1} d={curve(LX + R, ly, OX - 20, yh, 0.45)} />
              <path className="xs xt" pathLength={1} style={{ "--d": "2s", "--u": ".2s" } as V} d={`M${OX - 13} ${yh - 13}V${yh + 13}`} />
            </g>
          )}
        </svg>
        <p className="kf-tag">{spec.tag}</p>
        {spec.inLabel && <p className="kf-n kf-k" style={pc(0, 12, H)}>{spec.inLabel}</p>}
        {ticket ? (
          <div className="kf-n kf-ticket" style={pc(IX, ly, H)}><span>{ticket.k}</span><p>{ticket.t}</p><em>{ticket.miss}</em></div>
        ) : (
          inputs.map((x, i) => {
            const [t, ic] = typeof x === "string" ? [x] : x;
            return (
              <p key={t} className="kf-n kf-in" style={pc(IX, ys[i], H)}>
                {ic ? <svg viewBox="0 0 14 14"><path d={ICON[ic]} /></svg> : <i />}
                {t}
              </p>
            );
          })
        )}
        <div className="kf-n kf-st xo" style={{ ...pc(A0, ly, H), width: `${((A1 - A0) / W) * 100}%`, ...dl(0.55) }}>
          <b>Automation</b>
          <ul>{auto.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className={`kf-n kf-st xa xo${ai.length ? "" : " xn"}`} style={{ ...pc(B0, ly, H), width: `${((B1 - B0) / W) * 100}%`, ...dl(0.9) }}>
          <b>AI</b>
          {ai.length ? <ul>{ai.map((t) => <li key={t}>{t}</li>)}</ul> : <p>{spec.aiNone ?? "Not needed in this step. Rules do it."}</p>}
        </div>
        <div className="kf-n kf-c" style={{ ...pc(LX, ly, H), ...dl(1.25) }}>
          <p className="kf-cap"><span>Checkpoint · {check.by}</span>{check.cap}</p>
          <Lens id={id} />
        </div>
        <div className="kf-n kf-out xo" style={{ ...pc(OX, yr, H), ...dl(1.85) }}>
          <span className="kf-ok">{OK}{ready.pill}</span>
          <b>{ready.out}</b>
          {ready.gain && <small>{ready.gain}</small>}
        </div>
        {held && (
          <div className="kf-n kf-out xo" style={{ ...pc(OX, yh, H), ...dl(2) }}>
            <span className="kf-hold">{HOLD}{held.pill}</span>
            {held.out && <small>{held.out}</small>}
          </div>
        )}
      </div>
    </figure>
  );
}
