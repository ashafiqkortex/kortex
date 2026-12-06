"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { CLIENT_HOT_COLD_LABEL, HERO_IDEAS } from "./labels";

// The site's zoom lightbox (zoom-image.tsx), loaded only when someone asks to enlarge a screen (live-ready walk H8).
const ZoomLightbox = dynamic(() => import("./zoom-image").then((m) => m.ZoomLightbox), { ssr: false });

// Full-screen home hero (v5 "Data flow", chosen by Asim 4 Dec 2026). Streams of points flow in from the left, through a
// bright lens, and fan out toward four real screens floating as glass cards. What we already run orbits the screens.
// It tours itself (owner walk, 6 Dec 2026: it looked stopped at the first screen): each scene plays (input flies in,
// its two capabilities come out of the lens, the screen comes forward, turns flat and the camera pushes to the line
// that matters), holds ~2.4 s to read, and the next one starts. Labelled steps under it name each scene; a thin amber
// line under the active step fills over the scene's time. The tour pauses while the pointer is on the screens or
// controls, keyboard focus is on them, the lightbox is open, the tab is hidden or the hero is off screen, and with
// the pause toggle (WCAG 2.2.2). A manual pick (click, tap, arrow keys) holds that scene for 10 s, then touring resumes.
// The tour clock is the active step's CSS animation (animationend advances), so it costs no script per frame.
// 30 fps, DPR <= 1.5, stops off screen / hidden tab. Moving layers fade out below the menu bar.
// Phones (<900px): still, readable crop; the same steps, progress line and pause rules. Reduced motion: no
// auto-advance; stills, the steps switch scenes.
//
// Claims (checked 4 Dec against each system's code):
//  1 field-ops: labor lines with no customer rate are flagged before invoicing (a rule, no AI). Say "flagged".
//  2 finance: the bill is read against its document; the difference waits for a person to confirm or dismiss.
//  3 finance: approval authority check ("needs approval authority of 4850.00; yours is 2500.00").
//  4 legal: the AI only turns the question into filters; results come from the sealed copies (live vault: hosted model).
// Orbit: the owner's list of engineering ideas (HERO_IDEAS), each explained in plain words on /how-we-build, which
// the hero links to (the canvas labels are decorative; the link and a screen-reader list carry the meaning).
// Live-ready walk H1: labels keep 24px inside the hero, stay off the screen stack, and are hidden below 1100px.
// Live-ready walk H8: the screens are readable. A click on the screen in front (or "Enlarge", or Enter/Space on it)
// opens the site's zoom lightbox at full size; a click on any other screen still plays its scene. Phones crop each
// scene to its important region (`ph`, else `hot`) filling the width, and a tap opens the lightbox panned to it.

type Scene = {
  img: string; alt: string; tab: string; hot: [number, number, number, number]; ph?: [number, number, number, number]; chips: [string, string, string]; txt: string;
  lit: [string, string]; input: string; step: string; out: string;
};

const ORBIT = HERO_IDEAS;

const SCENES: Scene[] = [
  { img: "/hero/scene-1.webp", tab: "Job ticket", alt: "Job ticket warning: two labor lines have no customer rate yet",
    hot: [0.5, 0.195, 0.83, 0.245], chips: [CLIENT_HOT_COLD_LABEL.replace("Client work · ", "Client · "), "Automation · no AI", "Sample data"],
    lit: ["Plain automation", "Checks the numbers"], input: "Job ticket · 2 labor lines",
    step: "Checks each line has a customer rate", out: "Flagged before invoicing",
    txt: "Missing customer rates are flagged before invoicing. No AI needed." },
  { img: "/hero/scene-2.webp", tab: "Bill check", alt: "Finance finding: a bill disagrees with its document by 730.00",
    hot: [0.105, 0.83, 0.48, 0.95], chips: ["Client · name withheld", "AI reads the document", "Sample data"],
    lit: ["Reads documents", "Checks the numbers"], input: "Bill 1042 · PDF",
    step: "Reads the bill, compares it to the ledger", out: "$730 difference waits for a person",
    txt: "The bill is read against its document. The $730 difference waits for a person to confirm." },
  { img: "/hero/scene-3.webp", tab: "Approval limit", alt: "Approval packet: this step needs approval authority of 4,850; yours is 2,500",
    hot: [0.125, 0.775, 0.45, 0.835], chips: ["Client · name withheld", "Automation · approval limits", "Sample data"],
    lit: ["Approval limits", "Waits for a person"], input: "Bill 1042 · $4,850 to approve",
    step: "Checks the approver's limit", out: "Sent to the person who can sign",
    txt: "Approval limits are built in: a bill above yours goes to the person who can sign it." },
  { img: "/hero/scene-4.webp", tab: "Evidence search", alt: "Evidence search: a plain question turned into filters you can check",
    // The whole search panel is too wide to read at phone width; phones show its first part: the question and filters.
    hot: [0.06, 0.3, 0.94, 0.6], ph: [0.06, 0.3, 0.445, 0.5], chips: ["Built for a real legal matter", "AI sets the filters", "Sample data"],
    lit: ["Searches evidence", "Shows its sources"], input: "“Did he send company files to a personal email?”",
    step: "Turns the question into filters", out: "Results only from the sealed copies",
    txt: "A plain question becomes filters you can check. Results come only from the sealed copies." },
];

const INTRO = 1.8, FAN = [3, 2, 1, 0];
// Tour timing (seconds). A desktop scene's motion ends at 4.2 s (see state()); DWELL leaves ~2.4 s to read it.
// Phone stills have no motion. A manual pick holds for HOLD seconds of un-paused time.
const DWELL = 6.6, DWELL_PHONE = 6, HOLD = 10;
const mid = (h: Scene["hot"]): [number, number] => [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2];

function Chips({ s }: { s: Scene }) {
  return <div className="hm-chips">{s.chips.map((c, j) => <span key={c} className={j === 1 ? "k" : undefined}>{c}</span>)}</div>;
}
function Story({ s }: { s: Scene }) {
  return (
    <div className="hm-story">
      <span>IN</span><b>{s.input}</b><span className="ar">→</span><b>{s.step}</b><span className="ar">→</span><b>{s.out}</b>
    </div>
  );
}

type Bar = { seq: number; held: boolean };

// Browser facts the tour reads (false on the server, so the first paint never tours): motion allowed (not reduced
// motion, not the screenshot test mode that pins a frame with window.__T), and whether the tab is hidden.
const RM = "(prefers-reduced-motion: reduce)";
const onRm = (cb: () => void) => { const m = matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const motionOk = () => !matchMedia(RM).matches && typeof (window as unknown as { __T?: number }).__T !== "number";
const onVis = (cb: () => void) => { document.addEventListener("visibilitychange", cb); return () => document.removeEventListener("visibilitychange", cb); };
const no = () => false;

// The labelled steps (tabs). The active one carries the progress line; its animation's end advances the tour.
function Steps({ id, panel, active, bar, dur, delay, run, onPick, onDone }: {
  id: string; panel: string; active: number; bar: Bar; dur: number; delay: number; run: boolean | null;
  onPick: (k: number) => void; onDone: () => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = SCENES.length;
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); const k = (to + n) % n; onPick(k); refs.current[k]?.focus();
  };
  return (
    <div className={`hm-tabs${run === false ? " paused" : ""}${run === null ? " still" : ""}`} role="tablist" aria-label="Real screens" onKeyDown={key}>
      {SCENES.map((s, k) => (
        <button key={k} ref={(b) => { refs.current[k] = b; }} type="button" role="tab" id={`${id}-${k}`} aria-controls={panel}
          aria-selected={k === active} tabIndex={k === active ? 0 : -1} className="hm-tab" onClick={() => onPick(k)}>
          {s.tab}
          <span className="tr" aria-hidden="true">
            {k === active && <i key={bar.seq} className="hm-fill" style={{ animationDuration: `${bar.held ? HOLD : dur}s`, animationDelay: `${delay}s` }}
              onAnimationEnd={onDone} />}
          </span>
        </button>
      ))}
    </div>
  );
}

function PauseToggle({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="hm-pause" aria-label="Pause tour" aria-pressed={paused} title={paused ? "Play tour" : "Pause tour"} onClick={onToggle}>
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        {paused ? <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />}
      </svg>
    </button>
  );
}

export function HeroMotion({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const api = useRef<{ go: (k: number) => void; over: (x: number, y: number) => boolean } | null>(null);
  const [scene, setScene] = useState(0);
  const [cardOn, setCardOn] = useState(false);
  // The enlarged screen; null when the lightbox is closed. `at` centres the important region on phones.
  const [zoom, setZoom] = useState<{ k: number; pan: boolean; at: [number, number] } | null>(null);

  const crop = useRef<HTMLButtonElement>(null);
  const [pk, setPk] = useState(0);
  const [place, setPlace] = useState<{ img: React.CSSProperties; hl: React.CSSProperties } | null>(null);

  // Tour state. canTour: motion allowed (not reduced motion, not the screenshot test mode). bar.seq restarts the
  // progress line; bar.held makes it the 10 s hold after a manual pick. The rest are the pause reasons.
  const canTour = useSyncExternalStore(onRm, motionOk, no);
  const hidden = useSyncExternalStore(onVis, () => document.hidden, no);
  const [bar, setBar] = useState<Bar>({ seq: 0, held: false });
  const [pbar, setPbar] = useState<Bar>({ seq: 0, held: false });
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [kbd, setKbd] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const run = canTour ? !(paused || hover || kbd || zoom || !onScreen || hidden) : null;
  const hold = () => { setBar((b) => ({ seq: b.seq + 1, held: true })); setPbar((b) => ({ seq: b.seq + 1, held: true })); };

  useEffect(() => {
    const el = hero.current, cv = back.current, cv2 = front.current, deck = deckRef.current, cardEl = cardRef.current;
    if (!el || !cv || !cv2 || !deck || !cardEl) return;
    const c0 = cv.getContext("2d"), c1 = cv2.getContext("2d");
    if (!c0 || !c1) return;
    const ctx = c0, fx = c1;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = () => innerWidth < 900;
    const w = window as unknown as { __T?: number; __K?: number };
    const testing = typeof w.__T === "number";
    const MONO = (getComputedStyle(el).getPropertyValue("--font-geist-mono").trim() || "") + ", ui-monospace, Menlo, monospace";
    const G = SCENES.map((_, k) => {
      const g = deck.querySelector<HTMLDivElement>(`[data-k="${k}"]`)!;
      return { el: g, vp: g.querySelector<HTMLDivElement>(".vp")!, zm: g.querySelector<HTMLDivElement>(".zm")!,
        img: g.querySelector<HTMLImageElement>("img")!, hl: g.querySelector<HTMLDivElement>(".hl")! };
    });

    // scene clock: scene 1 starts after the intro; afterwards only a click starts a scene
    let clock = 0, cur = 0, prev = -1, start = INTRO;
    if (testing) { cur = w.__K || 0; prev = cur > 0 ? cur - 1 : -1; clock = 100; start = clock - (w.__T as number); }
    if (reduce && !testing) { clock = 100; start = clock - 6; }

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const STREAMS = Array.from({ length: 70 }, () => ({ y0: (rnd() - 0.5) * 1.6, y2: (rnd() - 0.5) * 1.8, bend: (rnd() - 0.5) * 0.5,
      pts: Array.from({ length: 6 }, () => ({ t: rnd(), v: 0.08 + rnd() * 0.12 })), warm: rnd() < 0.5 }));

    let W = 0, H = 0, TOP = 80, LEFT = 0;
    const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const ramp = (t: number, a: number, b: number) => ease((t - a) / (b - a));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const win = () => {
      const x = Math.max(W * 0.46, LEFT + 40), y = TOP + 26, ww = W - x - 28, h = H - y - (cardEl.offsetHeight + 84 + 20);
      return { x, y, w: ww, h, cx: x + ww / 2, cy: y + h / 2 };
    };

    let amb = 0, shown = -1, visible = true, last = performance.now(), raf = 0, lastDraw = 0, card = false;
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    function size() {
      const r = el!.getBoundingClientRect(), DPR = Math.min(1.5, devicePixelRatio || 1);
      W = r.width; H = r.height; TOP = innerWidth <= 600 ? 68 : 80;
      const copy = el!.querySelector(".hm-copy"); LEFT = copy ? copy.getBoundingClientRect().right - r.left : 0;
      for (const [cvs, c] of [[cv!, ctx], [cv2!, fx]] as const) { cvs.width = W * DPR; cvs.height = H * DPR; c.setTransform(DPR, 0, 0, DPR, 0, 0); }
      if (narrow()) drawStill(); else { lastDraw = 0; draw(0); kick(); }
    }

    function state() {
      const intro = clamp(clock / INTRO), t = clock - start;
      if (clock < INTRO) return { intro, t: -1, inp: 0, lit: 0, f: 0, z: 0, pf: 0, pz: 0 };
      return { intro, t, inp: t < 1.4 ? ramp(t, 0.1, 1.3) : 1, lit: ramp(t, 1.0, 1.8), f: ramp(t, 1.7, 2.8), z: ramp(t, 2.9, 4.2),
        pf: 1 - ramp(t, 0, 0.8), pz: 1 - ramp(t, 0, 0.45) };
    }

    // lo: leftmost x a label may start at. Orbit labels pass the text column's right edge so they never sit behind the copy.
    type Box = { l: number; t: number; r: number; b: number };
    const hit = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    function pill(c: CanvasRenderingContext2D, x: number, y: number, text: string, on: boolean, alpha: number, lo = 8,
      avoid?: Box, placed?: Box[]) {
      c.save(); c.globalAlpha = alpha; c.font = `${on ? 600 : 500} ${on ? 13 : 12.5}px ${MONO}`; c.textBaseline = "middle";
      const wd = c.measureText(text).width + (on ? 22 : 0), h = on ? 24 : 16, edge = on ? 12 : 24;
      if (lo + wd > W - edge) { c.restore(); return; } // no room beside the copy: skip rather than clip
      const x0 = Math.max(lo, Math.min(W - wd - edge, x - wd / 2));
      if (avoid || placed) {
        // Live-ready walk H1: a label never sits on the screen stack or on another label. One that would is hidden
        // while it passes behind (it reads as going behind the screens), so nothing is ever clipped or overprinted.
        const bx: Box = { l: x0 - 6, t: y - h / 2 - 4, r: x0 + wd + 6, b: y + h / 2 + 4 };
        if (y < TOP + h || y > H - 12 || (avoid && hit(bx, avoid)) || (placed && placed.some((p) => hit(bx, p)))) { c.restore(); return; }
        placed?.push(bx);
      }
      if (on) {
        c.fillStyle = "rgba(36,28,14,.92)"; c.strokeStyle = "rgba(240,160,32,.95)"; c.lineWidth = 1;
        c.shadowColor = "rgba(240,160,32,.6)"; c.shadowBlur = 14; c.beginPath(); c.roundRect(x0, y - h / 2, wd, h, 12); c.fill(); c.stroke(); c.shadowBlur = 0;
      }
      c.fillStyle = on ? "#FFC567" : "rgba(255,214,150,.95)"; c.textAlign = "left"; c.fillText(text, x0 + (on ? 11 : 0), y + 0.5);
      c.restore();
    }

    function flow(st: ReturnType<typeof state>, bx: number, by: number, R: number, pulse: number, dt: number, dim: number) {
      const L = bx - R * 1.6, Rr = bx + R * 1.5;
      const pt = (s: (typeof STREAMS)[number], t: number) => {
        const p0y = by + s.y0 * R * 0.9, p1y = by + s.bend * R * 0.25, p2y = by + s.y2 * R * 0.95;
        const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
        return [a * L + b * bx + c * Rr, a * p0y + b * p1y + c * p2y];
      };
      ctx.lineWidth = 1;
      for (const s of STREAMS) {
        ctx.strokeStyle = `rgba(240,160,32,${0.13 * st.intro * dim})`; ctx.beginPath();
        for (let i = 0; i <= 24; i++) { const [x, y] = pt(s, i / 24); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
        for (const p of s.pts) {
          p.t = (p.t + dt * p.v * (1 + 4 * pulse)) % 1;
          for (let tl = 0; tl < 8; tl++) {
            const tt = p.t - tl * 0.008; if (tt < 0) break;
            const [x, y] = pt(s, tt), fade = Math.sin(Math.PI * tt);
            ctx.fillStyle = s.warm ? `rgba(240,160,32,${(1 - tl / 8) * 0.85 * fade * st.intro * dim})` : `rgba(242,238,230,${(1 - tl / 8) * 0.6 * fade * st.intro * dim})`;
            ctx.fillRect(x, y, tl ? 1.8 : 3, tl ? 1.8 : 3);
          }
        }
      }
      const lens = ctx.createRadialGradient(bx, by, 0, bx, by, R * 0.45);
      lens.addColorStop(0, `rgba(255,214,150,${(0.28 + 0.4 * pulse) * st.intro})`); lens.addColorStop(1, "rgba(240,160,32,0)");
      ctx.fillStyle = lens; ctx.fillRect(bx - R, by - R, 2 * R, 2 * R);
    }

    function draw(dt: number) {
      const st = state(), S = SCENES[cur];
      if (cur !== shown) { shown = cur; setScene(cur); }
      const on = st.z > 0.6; if (on !== card) { card = on; setCardOn(on); }
      const Wn = win();
      const rot = amb * 0.1 + (testing ? 1.3 : 0);
      const bx = Wn.cx - Wn.w * 0.04, by = Wn.cy, R = Math.min(Wn.w * 0.5, Wn.h * 0.62);
      const pulse = st.t >= 0 ? Math.exp(-Math.pow((st.t - 1.35) / 0.3, 2)) : 0, dim = 1 - 0.3 * st.f;
      ctx.clearRect(0, 0, W, H);
      flow(st, bx, by, R * (0.55 + 0.45 * ease(st.intro)), pulse, testing ? 0.016 : dt, dim);

      // what we already run, orbiting the screens
      const slots = ORBIT.map((name, i) => {
        const ang = (i / ORBIT.length) * 6.2832 + rot * 0.8, lx = Math.cos(ang), lz = Math.sin(ang);
        const y2 = -lz * Math.sin(1.15), z2 = lz * Math.cos(1.15), f = 3 / (3 + z2);
        return { name, ox: bx + lx * R * f, oy: by + y2 * R * f * 0.78, depth: clamp((1 - z2) / 2 + 0.15, 0.12, 1) };
      }).sort((a, b) => a.depth - b.depth);
      // the glass deck
      const cw = Math.min(Wn.w * 0.58, Wn.h * 0.62 * 1.6), ch = cw / 1.6, vpW = cw, vpH = ch - 26;
      if (innerWidth >= 1100) {
        // The fanned deck's outer edge (cards are offset by up to 1.5 steps each way and drawn at 0.84 scale).
        const hx = cw * 0.42 + Wn.w * 0.1125 + 12, hy = ch * 0.42 + Wn.h * 0.11 + 12;
        const box = { l: Wn.cx - hx, r: Wn.cx + hx, t: Wn.cy - hy, b: Wn.cy + hy };
        const placed: Box[] = [];
        for (const s of [...slots].reverse()) { // front labels claim their place first
          const fade = (0.3 + 0.7 * s.depth) * st.intro * (1 - 0.35 * st.f) * (1 - 0.9 * st.z);
          if (fade > 0.03) pill(ctx, s.ox, s.oy, s.name, false, fade, LEFT + 24, box, placed);
        }
      }
      const S2 = Math.min((Wn.w * 0.97) / cw, (Wn.h * 0.97) / ch);
      deck!.style.perspectiveOrigin = `${bx}px ${by}px`;
      FAN.forEach((k, i) => {
        const c = G[k], isCur = k === cur, isPrev = k === prev;
        const fa = isCur ? st.f : isPrev ? Math.max(0, st.pf) : 0, other = isCur || isPrev ? 0 : st.f;
        const ii = i - 1.5, appear = ramp(st.intro * 1.8 - i * 0.18, 0, 1);
        const dx = lerp(ii * Wn.w * 0.075 - Wn.w * 0.03, 0, fa), dy = lerp(ii * Wn.h * 0.06 + Wn.h * 0.02, 0, fa);
        const dz = lerp(ii * 80, 0, fa) - other * 160 - (1 - appear) * 300;
        const ry = lerp(-26, 0, fa), rx = lerp(5, 0, fa), sc = lerp(0.84, S2, fa) * (0.7 + 0.3 * appear);
        c.el.style.width = cw + "px"; c.el.style.height = ch + "px";
        c.el.style.transform = `translate3d(${Wn.cx - cw / 2 + dx}px,${Wn.cy - ch / 2 + dy}px,${dz}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${sc})`;
        c.el.style.opacity = (appear * (0.62 + 0.12 * i) * (1 - 0.6 * other) + 0.38 * fa).toFixed(3);
        c.el.style.zIndex = String(isCur && st.f > 0.01 ? 10 : isPrev ? 9 : i);
        c.vp.style.height = vpH + "px";
        const im = c.img, iw = im.naturalWidth || 16, ih = im.naturalHeight || 10, b = vpW / iw, H0 = ih * b, s = SCENES[k];
        const [h0, v0, h1, v1] = s.hot, hx = ((h0 + h1) / 2) * iw * b, hy = ((v0 + v1) / 2) * ih * b, hw = (h1 - h0) * iw * b, hh = (v1 - v0) * ih * b;
        const ty0 = H0 <= vpH ? (vpH - H0) / 2 : clamp(vpH / 2 - hy, vpH - H0, 0);
        const zz = isCur ? st.z : isPrev ? Math.max(0, st.pz) : 0;
        const smax = Math.max(1, Math.min((vpW * 0.92) / hw, (vpH * 0.5) / hh, 3.4)), sz = 1 + (smax - 1) * zz;
        const tx = lerp(0, vpW / 2 - hx * smax, zz), ty = lerp(ty0, vpH / 2 - hy * smax, zz);
        c.zm.style.width = vpW + "px"; c.zm.style.height = H0 + "px"; c.zm.style.transform = `translate(${tx}px,${ty}px) scale(${sz})`;
        c.hl.style.left = tx + h0 * iw * b * sz - 6 + "px"; c.hl.style.top = ty + v0 * ih * b * sz - 6 + "px";
        c.hl.style.width = hw * sz + 12 + "px"; c.hl.style.height = hh * sz + 12 + "px";
        c.hl.style.opacity = String(zz); c.hl.style.setProperty("--dim", (0.55 * zz).toFixed(3));
        const front = isCur && fa > 0.9; // the screen in front: a click enlarges it
        if (front !== c.el.classList.contains("on")) { // only the front screen is a keyboard stop, and it enlarges
          c.el.classList.toggle("on", front); c.el.tabIndex = front ? 0 : -1; c.el.title = front ? "Enlarge" : `Play scene ${k + 1}`;
          if (front) { c.el.setAttribute("role", "button"); c.el.setAttribute("aria-label", `Enlarge screen: ${SCENES[k].alt}`); }
          else { c.el.removeAttribute("role"); c.el.removeAttribute("aria-label"); }
        }
      });

      // front: the input flies into the lens; the scene's two capabilities come out and sit on the screen
      fx.clearRect(0, 0, W, H);
      if (st.t >= 0 && st.inp < 1) {
        const sx = Wn.x + 10, sy = Wn.y + Wn.h + 10, e = ease(st.inp);
        const x = lerp(sx, bx, e), y = lerp(sy, by, e) - Math.sin(e * Math.PI) * 50;
        const sc = 1 - 0.75 * ramp(st.inp, 0.7, 1), al = ramp(st.t, 0.05, 0.3) * (1 - ramp(st.inp, 0.85, 1));
        fx.save(); fx.globalAlpha = al; fx.translate(x, y); fx.scale(sc, sc); fx.font = `500 12px ${MONO}`; fx.textBaseline = "middle";
        const wd = Math.min(fx.measureText(S.input).width + 40, 340), h = 30;
        fx.fillStyle = "rgba(20,21,23,.94)"; fx.strokeStyle = "rgba(255,208,140,.7)"; fx.lineWidth = 1; fx.shadowColor = "rgba(240,160,32,.5)"; fx.shadowBlur = 12;
        fx.beginPath(); fx.roundRect(-wd / 2, -h / 2, wd, h, 6); fx.fill(); fx.stroke(); fx.shadowBlur = 0;
        fx.fillStyle = "#F0A020"; fx.fillRect(-wd / 2 + 10, -6, 9, 12); fx.fillStyle = "#141517"; fx.fillRect(-wd / 2 + 12, -3, 5, 1); fx.fillRect(-wd / 2 + 12, 0, 5, 1);
        fx.fillStyle = "#F2EEE6"; fx.textAlign = "left"; fx.fillText(S.input, -wd / 2 + 28, 0.5, wd - 36); fx.restore();
        for (let j = 0; j < 24; j++) {
          const tj = clamp(e - j * 0.025); if (tj <= 0) break;
          fx.fillStyle = `rgba(240,160,32,${0.55 * (1 - j / 24) * al})`;
          fx.fillRect(lerp(sx, bx, tj), lerp(sy, by, tj) - Math.sin(tj * Math.PI) * 50, 2, 2);
        }
      }
      if (st.lit > 0.01) {
        const fw = cw * S2, fh = ch * S2, top = Wn.cy - fh / 2, right = Wn.cx + fw / 2 - 12 * S2;
        fx.save(); fx.font = `600 13px ${MONO}`; const widths = S.lit.map((n) => fx.measureText(n).width + 22); fx.restore();
        let px = right - widths.reduce((a, b) => a + b + 8, -8);
        // The title bar carries the "SAMPLE DATA" label (dots + label, ~160px at full size). On narrower decks the
        // pills would cover it, so they sit just under the bar instead: the provenance label is never hidden.
        const barLabelEnd = Wn.cx - fw / 2 + 160 * S2, pinY = px < barLabelEnd ? top + 13 * S2 + 34 : top + 13 * S2;
        S.lit.forEach((name, j) => {
          const core = { x: bx + (j ? 34 : -34), y: by - 20 + j * 36 }, pin = { x: px + widths[j] / 2, y: pinY };
          const toCore = ramp(st.t, 1.0 + j * 0.22, 1.7 + j * 0.22), toPin = ramp(st.t, 2.4 + j * 0.12, 3.1 + j * 0.12);
          const x = lerp(lerp(bx, core.x, toCore), pin.x, toPin), y = lerp(lerp(by, core.y, toCore), pin.y, toPin);
          pill(fx, x, y, name, true, st.lit);
          px += widths[j] + 8;
        });
      }
    }

    function drawStill() { // phones: a still flow behind the text, no loop
      ctx.clearRect(0, 0, W, H); fx.clearRect(0, 0, W, H);
      flow({ intro: 0.6, t: -1, inp: 0, lit: 0, f: 0, z: 0, pf: 0, pz: 0 }, W * 0.6, Math.min(H * 0.28, 240), Math.min(W * 0.45, 220), 0, 0, 1);
    }

    function loop(now: number) {
      raf = 0;
      if (narrow()) { drawStill(); return; }
      if (!visible || document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!testing) { clock += dt; amb += dt; }
      if (now - lastDraw >= 33 || testing) { draw(dt); lastDraw = now; }
      if (!reduce && !testing) raf = requestAnimationFrame(loop);
    }

    api.current = {
      // the screen area (the window the deck lives in), in hero coordinates: the pointer here pauses the tour
      over: (x, y) => { if (narrow()) return false; const Wn = win(); return x >= Wn.x - 20 && y >= Wn.y && y <= Wn.y + Wn.h + 20; },
      go: (k) => {
        if (k === cur && clock - start < 4.4) return;
        prev = cur === k ? -1 : cur; cur = k; start = Math.max(clock, INTRO); if (reduce) start = clock - 6;
        lastDraw = 0; kick();
      },
    };
    const enlarge = (k: number) => setZoom({ k, pan: false, at: mid(SCENES[k].hot) });
    G.forEach((g, k) => {
      g.el.onclick = () => { setBar((b) => ({ seq: b.seq + 1, held: true })); if (g.el.classList.contains("on")) enlarge(k); else api.current?.go(k); };
      g.el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enlarge(k); } };
    });

    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; kick(); }); io.observe(el);
    const vis = () => kick(); document.addEventListener("visibilitychange", vis);
    const onImg = () => { if (!narrow()) { lastDraw = 0; kick(); } };
    G.forEach((g) => g.img.addEventListener("load", onImg));
    size();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis);
      G.forEach((g) => { g.img.removeEventListener("load", onImg); g.el.onclick = null; g.el.onkeydown = null; }); api.current = null;
    };
  }, []);

  // Only scene 1 is needed for the first paint (and is the only image preloaded). The other
  // three glass screens load lazily (never on phones, where the deck is hidden); after the
  // page has loaded they are fetched in idle time so the phone's arrows still switch instantly.
  useEffect(() => {
    const warm = () => SCENES.slice(1).forEach((s) => { new Image().src = s.img; });
    const idle = () => { if ("requestIdleCallback" in window) requestIdleCallback(warm); else setTimeout(warm, 200); };
    if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
    return () => removeEventListener("load", idle);
  }, []);

  // The tour also pauses while the hero is off screen. (The canvas loop keeps its own stop.)
  useEffect(() => {
    const el = hero.current; if (!el) return;
    const io = new IntersectionObserver((e) => setOnScreen(e[0].isIntersecting)); io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const box = crop.current; if (!box) return;
    const S = SCENES[pk], img = new Image(); img.src = S.img;
    const doPlace = () => {
      const cw = box.clientWidth, ch = box.clientHeight - 24, iw = img.naturalWidth, ih = img.naturalHeight; if (!iw || !cw) return;
      // H8: the important region fills the width (it was 92% of the width or half the height, whichever was smaller),
      // and the screen never leaves an empty edge inside the frame.
      const [h0, v0, h1, v1] = S.ph ?? S.hot, hw = (h1 - h0) * iw, hh = (v1 - v0) * ih, sc = Math.min((cw * 0.94) / hw, (ch * 0.8) / hh);
      const w = iw * sc, h = ih * sc;
      const fit = (p: number, size: number, room: number, off: number) => (size <= room ? off + (room - size) / 2 : Math.max(off + room - size, Math.min(off, p)));
      const left = fit(cw / 2 - ((h0 + h1) / 2) * w, w, cw, 0), top = fit(24 + ch / 2 - ((v0 + v1) / 2) * h, h, ch, 24);
      setPlace({ img: { width: w, height: h, left, top },
        hl: { left: left + h0 * w - 5, top: top + v0 * h - 5, width: hw * sc + 10, height: hh * sc + 10 } });
    };
    if (img.complete) doPlace(); else img.onload = doPlace;
    const ro = new ResizeObserver(doPlace); ro.observe(box);
    return () => ro.disconnect();
  }, [pk]);

  const n = SCENES.length, S = SCENES[scene], PS = SCENES[pk];
  // Where the pointer or keyboard focus pauses the tour: the screens, the caption card, the steps, the phone crop.
  const ZONE = ".hm-g,.hm-card,.hm-ctrl,.hm-crop";
  const inZone = (t: EventTarget | null) => t instanceof Element && !!t.closest(ZONE);
  const pick = (k: number) => { hold(); api.current?.go(k); };
  const ppick = (k: number) => { setPbar((b) => ({ seq: b.seq + 1, held: true })); setPk(k); };
  const next = () => { if (!canTour) return; setBar((b) => ({ seq: b.seq + 1, held: false })); api.current?.go((scene + 1) % n); };
  const pnext = () => { if (!canTour) return; setPbar((b) => ({ seq: b.seq + 1, held: false })); setPk((k) => (k + 1) % n); };
  return (
    <section className="hm" id="top" ref={hero}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        setHover(inZone(e.target) || !!api.current?.over(e.clientX - r.left, e.clientY - r.top));
      }}
      onPointerLeave={() => setHover(false)}
      onPointerDown={(e) => { if (e.pointerType !== "mouse" && inZone(e.target)) hold(); }}
      onFocus={(e) => setKbd(inZone(e.target) && (e.target as Element).matches(":focus-visible"))}
      onBlur={(e) => { if (!inZone(e.relatedTarget)) setKbd(false); }}>
      <canvas ref={back} className="hm-back" aria-hidden="true" />
      <div className="hm-scrim" aria-hidden="true" />
      <div className="hm-deck" ref={deckRef}>
        {SCENES.map((s, k) => (
          <div className="hm-g" data-k={k} key={s.img} tabIndex={-1} title={`Play scene ${k + 1}`}>
            <div className="gb" aria-hidden="true"><i /><i /><i />&nbsp;SAMPLE DATA</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="vp"><div className="zm"><img alt={`Real screen, sample data. ${s.alt}`} src={s.img} loading={k ? "lazy" : undefined} /></div><div className="hl" aria-hidden="true" /></div>
            <span className="zh" aria-hidden="true">⤢ Click to enlarge</span>
          </div>
        ))}
      </div>
      <canvas ref={front} className="hm-front" aria-hidden="true" />
      <div className="wrap hm-wrap">
        <div className="hm-copy">
          {children}
          <div className="hm-phone">
            <div id="hm-ppanel" role="tabpanel" aria-labelledby={`hm-pt-${pk}`}>
            <button type="button" className="hm-crop" ref={crop} aria-label={`Enlarge screen: ${PS.alt}`}
              onClick={() => setZoom({ k: pk, pan: true, at: mid(PS.ph ?? PS.hot) })}>
              <span className="hm-bar" aria-hidden="true"><i /><i /><i />&nbsp;REAL SCREEN · SAMPLE DATA</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PS.img} alt="" style={place?.img} />
              <span className="hm-hl" style={place?.hl} />
              <span className="hm-zh" aria-hidden="true">⤢ Tap to enlarge</span>
            </button>
            <Chips s={PS} />
            <p className="hm-txt">{PS.txt}</p>
            <Story s={PS} />
            </div>
            <div className="hm-ctrl">
              <Steps id="hm-pt" panel="hm-ppanel" active={pk} bar={pbar} dur={DWELL_PHONE} delay={0} run={run} onPick={ppick} onDone={pnext} />
              {canTour && <PauseToggle paused={paused} onToggle={() => setPaused((v) => !v)} />}
            </div>
          </div>
        </div>
      </div>
      <div ref={cardRef} className={`hm-card${cardOn ? "" : " off"}`} id="hm-panel" role="tabpanel" aria-labelledby={`hm-t-${scene}`}
        aria-live={run ? "off" : "polite"}>
        <Chips s={S} />
        <p className="hm-txt">{S.txt}</p>
        <Story s={S} />
        <span className="sr-only">{S.alt}</span>
      </div>
      <div className="hm-ctrl hm-dctrl">
        <Steps id="hm-t" panel="hm-panel" active={scene} bar={bar} dur={DWELL} delay={bar.seq === 0 && scene === 0 ? INTRO : 0} run={run}
          onPick={pick} onDone={next} />
        {canTour && <PauseToggle paused={paused} onToggle={() => setPaused((v) => !v)} />}
        <button type="button" className="hm-zoom" aria-label={`Enlarge screen ${scene + 1}`}
          onClick={() => setZoom({ k: scene, pan: false, at: mid(SCENES[scene].hot) })}>⤢ Enlarge</button>
      </div>
      {zoom && <ZoomLightbox src={SCENES[zoom.k].img} alt={`Real screen, sample data. ${SCENES[zoom.k].alt}`} pan={zoom.pan} at={zoom.at}
        onClose={() => { setZoom(null); hold(); }} />}
    </section>
  );
}
