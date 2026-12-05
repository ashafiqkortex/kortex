"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CLIENT_HOT_COLD_LABEL } from "./labels";

// Full-screen home hero (v4, 4 Dec 2026; reference look chosen by Asim: a particle burst with glass screens fanned in
// front). All four real screens float as glass cards out of an amber burst. Each scene: an INPUT flies into the burst,
// the CAPABILITY that handles it lights up and leaves its orbit, its SCREEN comes forward, turns flat and the camera
// pushes to the line that matters. Capabilities orbit in plain words. Glass cards are HTML (true 3D + blur).
// Labels, captions and the in -> step -> out line are HTML outside the image, except the orbit labels (canvas).
// One cycle, then the ring keeps turning with Replay. 30 fps, DPR <= 1.5, stops off screen / hidden tab.
// Phones (<900px): still, readable crop with Play. Reduced motion: stills, buttons step.
//
// Claims (checked 4 Dec against each system's code):
//  1 field-ops: labour lines with no customer rate are flagged before invoicing (a rule, no AI). Say "flagged".
//  2 finance: the bill is read against its document; the difference waits for a person to confirm or dismiss.
//  3 finance: approval authority check ("needs approval authority of 4850.00; yours is 2500.00").
//  4 legal: the AI only turns the question into filters; results come from the sealed copies (live vault: hosted model).
// Orbit labels: plain words, no absolutes (home claims rule). "Right model for each task" = routine work on cheaper models.

type Scene = {
  img: string; alt: string; hot: [number, number, number, number]; chips: [string, string, string]; txt: string;
  lit: [string, string]; input: string; step: string; out: string;
};

const LABELS = ["Reads documents", "Checks the numbers", "Plain automation", "Approval limits", "Waits for a person",
  "Searches evidence", "Keeps the right context", "Right model for each task", "Watches the AI at work", "Earns autonomy step by step"];

const SCENES: Scene[] = [
  { img: "/hero/scene-1.webp", alt: "Job ticket warning: two labour lines have no customer rate yet",
    hot: [0.5, 0.195, 0.83, 0.245], chips: [CLIENT_HOT_COLD_LABEL.replace("Client work · ", "Client · "), "Automation · no AI", "Sample data"],
    lit: ["Plain automation", "Checks the numbers"], input: "Job ticket · 2 labour lines",
    step: "Checks each line has a customer rate", out: "Flagged before invoicing",
    txt: "Missing customer rates are flagged before invoicing. No AI needed." },
  { img: "/hero/scene-2.webp", alt: "Finance finding: a bill disagrees with its document by 730.00",
    hot: [0.105, 0.83, 0.48, 0.95], chips: ["Client · name withheld", "AI reads the document", "Sample data"],
    lit: ["Reads documents", "Checks the numbers"], input: "Bill 1042 · PDF",
    step: "Reads the bill, compares it to the ledger", out: "$730 difference waits for a person",
    txt: "The bill is read against its document. The $730 difference waits for a person to confirm." },
  { img: "/hero/scene-3.webp", alt: "Approval packet: this step needs approval authority of 4,850; yours is 2,500",
    hot: [0.125, 0.775, 0.45, 0.835], chips: ["Client · name withheld", "Automation · approval limits", "Sample data"],
    lit: ["Approval limits", "Waits for a person"], input: "Bill 1042 · $4,850 to approve",
    step: "Checks the approver's limit", out: "Sent to the person who can sign",
    txt: "Approval limits are built in: a bill above yours goes to the person who can sign it." },
  { img: "/hero/scene-4.webp", alt: "Evidence search: a plain question turned into filters you can check",
    hot: [0.06, 0.3, 0.94, 0.6], chips: ["Built for a real legal matter", "AI sets the filters", "Sample data"],
    lit: ["Searches evidence", "Keeps the right context"], input: "“Did he send company files to a personal email?”",
    step: "Turns the question into filters", out: "Results only from the sealed copies",
    txt: "A plain question becomes filters you can check. Results come only from the sealed copies." },
];

const T = 8, INTRO = 1.6, CYCLE = INTRO + T * SCENES.length;
const pad2 = (k: number) => String(k + 1).padStart(2, "0");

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

// Fan order, back to front: scene 4, 3, 2, 1 (scene 1 sits in front at rest).
const FAN = [3, 2, 1, 0];

export function HeroMotion({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const api = useRef<{ go: (k: number) => void; toggle: () => void } | null>(null);
  const [scene, setScene] = useState(0);
  const [cardOn, setCardOn] = useState(false);
  const [mode, setMode] = useState<"PLAY" | "PAUSE" | "REPLAY">("PAUSE");

  const crop = useRef<HTMLDivElement>(null);
  const [pk, setPk] = useState(0);
  const [pPlaying, setPPlaying] = useState(false);
  const [place, setPlace] = useState<{ img: React.CSSProperties; hl: React.CSSProperties } | null>(null);

  useEffect(() => {
    const el = hero.current, cv = back.current, cv2 = front.current, deck = deckRef.current, cardEl = cardRef.current;
    if (!el || !cv || !cv2 || !deck || !cardEl) return;
    const c0 = cv.getContext("2d"), c1 = cv2.getContext("2d");
    if (!c0 || !c1) return;
    const ctx = c0, fx = c1;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = () => innerWidth < 900;
    const testT = (window as unknown as { __T?: number }).__T;
    const MONO = (getComputedStyle(el).getPropertyValue("--font-geist-mono").trim() || "") + ", ui-monospace, Menlo, monospace";
    const G = SCENES.map((_, k) => {
      const g = deck.querySelector<HTMLDivElement>(`[data-k="${k}"]`)!;
      return { el: g, vp: g.querySelector<HTMLDivElement>(".vp")!, zm: g.querySelector<HTMLDivElement>(".zm")!,
        img: g.querySelector<HTMLImageElement>("img")!, hl: g.querySelector<HTMLDivElement>(".hl")! };
    });

    let clock = typeof testT === "number" ? testT : 0;
    let paused = reduce || typeof testT === "number", done = false;
    if (reduce && typeof testT !== "number") clock = INTRO + 4.5;
    const syncMode = () => setMode(done ? "REPLAY" : paused ? "PLAY" : "PAUSE");
    syncMode();

    // the burst: points on a sphere drawn as short radial streaks
    const PB: { x: number; y: number; z: number; r: number; len: number; warm: boolean; a: number }[] = [];
    for (let i = 0; i < 2600; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * 6.2832, sq = Math.sqrt(1 - u * u);
      PB.push({ x: sq * Math.cos(th), y: u, z: sq * Math.sin(th), r: 0.35 + 0.65 * Math.pow(Math.random(), 0.35),
        len: 0.02 + Math.random() * 0.07, warm: Math.random() < 0.5, a: 0.4 + Math.random() * 0.6 });
    }

    let W = 0, H = 0, TOP = 80, LEFT = 0;
    const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const ramp = (t: number, a: number, b: number) => ease((t - a) / (b - a));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const win = () => {
      const x = Math.max(W * 0.46, LEFT + 40), y = TOP + 20, w = W - x - 28, h = H - y - (cardEl.offsetHeight + 84 + 20);
      return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
    };

    let amb = 0, curSpin = 1, shown = -1, visible = true, last = performance.now(), raf = 0, lastDraw = 0, card = false;
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    function size() {
      const r = el!.getBoundingClientRect(), DPR = Math.min(1.5, devicePixelRatio || 1);
      W = r.width; H = r.height; TOP = innerWidth <= 600 ? 68 : 80;
      const copy = el!.querySelector(".hm-copy"); LEFT = copy ? copy.getBoundingClientRect().right - r.left : 0;
      for (const [cvs, c] of [[cv!, ctx], [cv2!, fx]] as const) { cvs.width = W * DPR; cvs.height = H * DPR; c.setTransform(DPR, 0, 0, DPR, 0, 0); }
      if (narrow()) drawRingOnly(); else { lastDraw = 0; draw(); kick(); }
    }

    function state() {
      if (clock < INTRO || done) return { k: done ? SCENES.length - 1 : 0, t: -1, inp: 0, lit: 0, f: 0, z: 0 };
      const tt = clock - INTRO, k = Math.min(SCENES.length - 1, Math.floor(tt / T)), t = tt - k * T;
      return { k, t,
        inp: t < 1.4 ? ramp(t, 0.1, 1.3) : 1,
        lit: ramp(t, 1.0, 1.8) * (1 - ramp(t, 7.4, 8.0)),
        f: ramp(t, 1.7, 2.8) * (1 - ramp(t, 7.2, 8.0)),
        z: ramp(t, 2.9, 4.2) * (1 - ramp(t, 6.8, 7.4)) };
    }

    function pill(c: CanvasRenderingContext2D, x: number, y: number, text: string, on: boolean, alpha: number) {
      c.save(); c.globalAlpha = alpha; c.font = `${on ? 600 : 500} ${on ? 13 : 12}px ${MONO}`; c.textBaseline = "middle";
      const w = c.measureText(text).width + (on ? 22 : 0), h = on ? 24 : 16;
      const x0 = Math.max(8, Math.min(W - w - 12, x - w / 2));
      if (on) {
        c.fillStyle = "rgba(36,28,14,.92)"; c.strokeStyle = "rgba(240,160,32,.95)"; c.lineWidth = 1;
        c.shadowColor = "rgba(240,160,32,.6)"; c.shadowBlur = 14; c.beginPath(); c.roundRect(x0, y - h / 2, w, h, 12); c.fill(); c.stroke(); c.shadowBlur = 0;
      }
      c.fillStyle = on ? "#FFC567" : "rgba(242,238,230,.9)"; c.textAlign = "left"; c.fillText(text, x0 + (on ? 11 : 0), y + 0.5);
      c.restore();
    }

    function draw() {
      const st = state(), S = SCENES[st.k];
      if (st.k !== shown) { shown = st.k; setScene(st.k); }
      const on = st.z > 0.6; if (on !== card) { card = on; setCardOn(on); }
      const Wn = win(), intro = clamp(clock / INTRO);
      curSpin = 1 - 0.7 * st.lit;
      const rot = amb * 0.12 + (typeof testT === "number" ? clock * 0.12 : 0);
      const bx = Wn.cx - Wn.w * 0.06, by = Wn.cy - Wn.h * 0.02, R = Math.min(Wn.w * 0.4, Wn.h * 0.56);
      const pulse = st.t >= 0 ? Math.exp(-Math.pow((st.t - 1.35) / 0.28, 2)) : 0;

      // 1. the burst (back canvas)
      ctx.clearRect(0, 0, W, H);
      const cr = Math.cos(rot), sr = Math.sin(rot), ctl = Math.cos(0.35), stl = Math.sin(0.35);
      const g = R * (0.5 + 0.5 * ease(intro)) * (1 + 0.08 * pulse), dimBurst = 1 - 0.45 * st.f;
      const glow = ctx.createRadialGradient(bx, by, 0, bx, by, R * 0.9);
      glow.addColorStop(0, `rgba(255,200,120,${0.16 * intro + 0.15 * pulse})`); glow.addColorStop(1, "rgba(240,160,32,0)");
      ctx.fillStyle = glow; ctx.fillRect(bx - R, by - R, 2 * R, 2 * R);
      ctx.lineCap = "round";
      for (const p of PB) {
        const x = p.x * cr - p.z * sr, z1 = p.x * sr + p.z * cr, y = p.y * ctl - z1 * stl, z = p.y * stl + z1 * ctl;
        const f = 3 / (3 + z), r0 = p.r * g * f, r1 = (p.r + p.len * (1 + 2 * pulse)) * g * f;
        const depth = clamp((1 - z) / 2 + 0.2, 0.15, 1), al = p.a * depth * intro * dimBurst * (0.55 + 0.45 * p.r);
        ctx.strokeStyle = p.warm ? `rgba(240,160,32,${al})` : `rgba(250,236,214,${al * 0.85})`;
        ctx.lineWidth = 0.6 + depth * 0.9;
        ctx.beginPath(); ctx.moveTo(bx + x * r0, by + y * r0); ctx.lineTo(bx + x * r1, by + y * r1); ctx.stroke();
      }
      const LR = 1.12, slots = LABELS.map((name, i) => {
        const ang = (i / LABELS.length) * 6.2832 + rot * 0.8, lx = Math.cos(ang) * LR, lz = Math.sin(ang) * LR;
        const y2 = -lz * Math.sin(1.1), z2 = lz * Math.cos(1.1), f = 3 / (3 + z2);
        return { name, ox: bx + lx * R * f, oy: by + y2 * R * f * 0.85, depth: clamp((1 - z2 / LR) / 2 + 0.15, 0.12, 1), on: S.lit.indexOf(name) };
      }).sort((a, b) => a.depth - b.depth);
      for (const s of slots) {
        if (s.on >= 0 && st.lit > 0.01) continue;
        const fade = (0.3 + 0.7 * s.depth) * intro * (1 - 0.6 * st.f) * (1 - 0.4 * st.lit);
        if (fade > 0.03) pill(ctx, s.ox, s.oy, s.name, false, fade);
      }

      // 2. the glass deck (HTML, 3D)
      const cw = Math.min(Wn.w * 0.58, Wn.h * 0.62 * 1.6), ch = cw / 1.6, vpW = cw, vpH = ch - 26;
      const S2 = Math.min((Wn.w * 0.97) / cw, (Wn.h * 0.97) / ch);
      deck!.style.perspectiveOrigin = `${bx}px ${by}px`;
      FAN.forEach((k, i) => {
        const c = G[k], active = k === st.k, fa = active ? st.f : 0, other = !active ? st.f : 0;
        const ii = i - 1.5, appear = ramp(intro * 1.8 - i * 0.18, 0, 1);
        const dx = lerp(ii * Wn.w * 0.075 - Wn.w * 0.03, 0, fa), dy = lerp(ii * Wn.h * 0.06 + Wn.h * 0.02, 0, fa);
        const dz = lerp(ii * 80, 0, fa) - other * 160 - (1 - appear) * 300;
        const ry = lerp(-26, 0, fa), rx = lerp(5, 0, fa), sc = lerp(0.84, S2, fa) * (0.7 + 0.3 * appear);
        c.el.style.width = cw + "px"; c.el.style.height = ch + "px";
        c.el.style.transform = `translate3d(${Wn.cx - cw / 2 + dx}px,${Wn.cy - ch / 2 + dy}px,${dz}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${sc})`;
        c.el.style.opacity = (appear * (0.62 + 0.12 * i) * (1 - 0.6 * other) + (active ? 0.38 * fa : 0)).toFixed(3);
        c.el.style.zIndex = String(active && st.f > 0.01 ? 10 : i);
        c.vp.style.height = vpH + "px";
        const im = c.img, iw = im.naturalWidth || 16, ih = im.naturalHeight || 10, b = vpW / iw, H0 = ih * b, s = SCENES[k];
        const [h0, v0, h1, v1] = s.hot, hx = ((h0 + h1) / 2) * iw * b, hy = ((v0 + v1) / 2) * ih * b, hw = (h1 - h0) * iw * b, hh = (v1 - v0) * ih * b;
        const ty0 = H0 <= vpH ? (vpH - H0) / 2 : clamp(vpH / 2 - hy, vpH - H0, 0);
        const zz = active ? st.z : 0, smax = Math.max(1, Math.min((vpW * 0.92) / hw, (vpH * 0.5) / hh, 3.4)), sz = 1 + (smax - 1) * zz;
        const tx = lerp(0, vpW / 2 - hx * smax, zz), ty = lerp(ty0, vpH / 2 - hy * smax, zz);
        c.zm.style.width = vpW + "px"; c.zm.style.height = H0 + "px";
        c.zm.style.transform = `translate(${tx}px,${ty}px) scale(${sz})`;
        c.hl.style.left = tx + h0 * iw * b * sz - 6 + "px"; c.hl.style.top = ty + v0 * ih * b * sz - 6 + "px";
        c.hl.style.width = hw * sz + 12 + "px"; c.hl.style.height = hh * sz + 12 + "px";
        c.hl.style.opacity = String(zz); c.hl.style.setProperty("--dim", (0.55 * zz).toFixed(3));
      });

      // 3. front canvas: the input, and the lit capabilities that ride onto the card
      fx.clearRect(0, 0, W, H);
      if (st.t >= 0 && st.inp < 1) {
        const sx = Wn.x + 10, sy = Wn.y + Wn.h + 10, e = ease(st.inp);
        const x = lerp(sx, bx, e), y = lerp(sy, by, e) - Math.sin(e * Math.PI) * 50;
        const sc = 1 - 0.75 * ramp(st.inp, 0.7, 1), al = ramp(st.t, 0.05, 0.3) * (1 - ramp(st.inp, 0.85, 1));
        fx.save(); fx.globalAlpha = al; fx.translate(x, y); fx.scale(sc, sc);
        fx.font = `500 12px ${MONO}`; fx.textBaseline = "middle";
        const w = Math.min(fx.measureText(S.input).width + 40, 340), h = 30;
        fx.fillStyle = "rgba(20,21,23,.94)"; fx.strokeStyle = "rgba(255,208,140,.7)"; fx.lineWidth = 1; fx.shadowColor = "rgba(240,160,32,.5)"; fx.shadowBlur = 12;
        fx.beginPath(); fx.roundRect(-w / 2, -h / 2, w, h, 6); fx.fill(); fx.stroke(); fx.shadowBlur = 0;
        fx.fillStyle = "#F0A020"; fx.fillRect(-w / 2 + 10, -6, 9, 12); fx.fillStyle = "#141517"; fx.fillRect(-w / 2 + 12, -3, 5, 1); fx.fillRect(-w / 2 + 12, 0, 5, 1);
        fx.fillStyle = "#F2EEE6"; fx.textAlign = "left"; fx.fillText(S.input, -w / 2 + 28, 0.5, w - 36); fx.restore();
        for (let j = 0; j < 24; j++) {
          const tj = clamp(e - j * 0.025); if (tj <= 0) break;
          fx.fillStyle = `rgba(240,160,32,${0.55 * (1 - j / 24) * al})`;
          fx.fillRect(lerp(sx, bx, tj), lerp(sy, by, tj) - Math.sin(tj * Math.PI) * 50, 2, 2);
        }
      }
      if (st.lit > 0.01) {
        const fw = cw * S2, fh = ch * S2, top = Wn.cy - fh / 2, right = Wn.cx + fw / 2 - 12 * S2;
        const lits = slots.filter((s) => s.on >= 0).sort((a, b) => a.on - b.on);
        fx.save(); fx.font = `600 13px ${MONO}`;
        const widths = lits.map((s) => fx.measureText(s.name).width + 22); fx.restore();
        let px = right - widths.reduce((a, b) => a + b + 8, -8);
        lits.forEach((s, j) => {
          const core = { x: bx + (j ? 34 : -34), y: by - 20 + j * 36 }, pin = { x: px + widths[j] / 2, y: top + 13 * S2 };
          const toCore = ramp(st.t, 1.0 + j * 0.22, 1.7 + j * 0.22), toPin = ramp(st.t, 2.4 + j * 0.12, 3.1 + j * 0.12);
          const x = lerp(lerp(s.ox, core.x, toCore), pin.x, toPin), y = lerp(lerp(s.oy, core.y, toCore), pin.y, toPin);
          if (toCore > 0.05 && toPin < 0.95) {
            fx.save(); fx.globalAlpha = 0.4 * st.lit * (1 - toPin); fx.strokeStyle = "#F0A020"; fx.setLineDash([2, 4]);
            fx.beginPath(); fx.moveTo(bx, by); fx.lineTo(x, y); fx.stroke(); fx.restore();
          }
          pill(fx, x, y, s.name, true, st.lit);
          px += widths[j] + 8;
        });
      }
    }

    function drawRingOnly() { // phones: one still burst behind the text, no loop
      ctx.clearRect(0, 0, W, H); fx.clearRect(0, 0, W, H);
      const bx = W * 0.7, by = Math.min(H * 0.28, 240), R = Math.min(W * 0.5, 240);
      ctx.lineCap = "round";
      for (const p of PB) {
        const depth = clamp((1 - p.z) / 2 + 0.2, 0.15, 1), al = 0.35 * p.a * depth, f = 3 / (3 + p.z);
        ctx.strokeStyle = p.warm ? `rgba(240,160,32,${al})` : `rgba(250,236,214,${al * 0.8})`; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(bx + p.x * p.r * R * f, by + p.y * p.r * R * f); ctx.lineTo(bx + p.x * (p.r + p.len) * R * f, by + p.y * (p.r + p.len) * R * f); ctx.stroke();
      }
    }

    function loop(now: number) {
      raf = 0;
      if (narrow()) { drawRingOnly(); return; }
      if (!visible || document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!paused) amb += dt * curSpin;
      if (!paused && !done) { clock += dt; if (clock >= CYCLE) { clock = CYCLE; done = true; syncMode(); } }
      if (now - lastDraw >= 33 || paused) { draw(); lastDraw = now; }
      if (!reduce && !paused) raf = requestAnimationFrame(loop); // after the cycle the burst keeps turning
    }

    api.current = {
      go: (k) => { done = false; clock = INTRO + k * T + (paused || reduce ? 4.5 : 0.05); syncMode(); lastDraw = 0; kick(); },
      toggle: () => { if (done) { done = false; clock = 0; paused = false; } else paused = !paused; syncMode(); kick(); },
    };

    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; kick(); }); io.observe(el);
    const vis = () => kick(); document.addEventListener("visibilitychange", vis);
    const onImg = () => { if (!narrow()) { lastDraw = 0; kick(); } };
    G.forEach((g) => g.img.addEventListener("load", onImg));
    size();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis);
      G.forEach((g) => g.img.removeEventListener("load", onImg)); api.current = null;
    };
  }, []);

  useEffect(() => {
    const box = crop.current; if (!box) return;
    const S = SCENES[pk], img = new Image(); img.src = S.img;
    const doPlace = () => {
      const cw = box.clientWidth, ch = box.clientHeight - 24, iw = img.naturalWidth, ih = img.naturalHeight; if (!iw || !cw) return;
      const [h0, v0, h1, v1] = S.hot, hw = (h1 - h0) * iw, hh = (v1 - v0) * ih, sc = Math.min((cw * 0.92) / hw, (ch * 0.5) / hh);
      const w = iw * sc, h = ih * sc, left = cw / 2 - ((h0 + h1) / 2) * w, top = 24 + ch / 2 - ((v0 + v1) / 2) * h;
      setPlace({ img: { width: w, height: h, left, top },
        hl: { left: left + h0 * w - 5, top: top + v0 * h - 5, width: hw * sc + 10, height: hh * sc + 10 } });
    };
    if (img.complete) doPlace(); else img.onload = doPlace;
    const ro = new ResizeObserver(doPlace); ro.observe(box);
    return () => ro.disconnect();
  }, [pk]);

  useEffect(() => {
    if (!pPlaying) return;
    const t = setInterval(() => setPk((k) => (k + 1) % SCENES.length), 6000);
    return () => clearInterval(t);
  }, [pPlaying]);

  const S = SCENES[scene], PS = SCENES[pk];
  return (
    <section className="hm" id="top" ref={hero}>
      <canvas ref={back} className="hm-back" aria-hidden="true" />
      <div className="hm-scrim" aria-hidden="true" />
      <div className="hm-deck" ref={deckRef} aria-hidden="true">
        {SCENES.map((s, k) => (
          <div className="hm-g" data-k={k} key={s.img}>
            <div className="gb"><i /><i /><i />&nbsp;SAMPLE DATA</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="vp"><div className="zm"><img alt="" src={s.img} /></div><div className="hl" /></div>
          </div>
        ))}
      </div>
      <canvas ref={front} className="hm-front" aria-hidden="true" />
      <div className="wrap hm-wrap">
        <div className="hm-copy">
          {children}
          <div className="hm-phone">
            <div className="hm-crop" ref={crop}>
              <div className="hm-bar"><i /><i /><i />&nbsp;REAL SCREEN · SAMPLE DATA</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PS.img} alt={PS.alt} style={place?.img} />
              <div className="hm-hl" style={place?.hl} />
            </div>
            <Chips s={PS} />
            <p className="hm-txt">{PS.txt}</p>
            <Story s={PS} />
            <div className="hm-ctrl">
              {SCENES.map((_, k) => (
                <button key={k} type="button" aria-label={`Scene ${k + 1}`} aria-current={k === pk}
                  onClick={() => { setPPlaying(false); setPk(k); }}>{pad2(k)}</button>
              ))}
              <button type="button" onClick={() => setPPlaying((v) => !v)}>{pPlaying ? "PAUSE" : "PLAY"}</button>
            </div>
          </div>
        </div>
      </div>
      <div ref={cardRef} className={`hm-card${cardOn ? "" : " off"}`} aria-live="polite">
        <Chips s={S} />
        <p className="hm-txt">{S.txt}</p>
        <Story s={S} />
        <span className="sr-only">{S.alt}</span>
      </div>
      <div className="hm-ctrl hm-dctrl">
        {SCENES.map((_, k) => (
          <button key={k} type="button" aria-label={`Scene ${k + 1}`} aria-current={k === scene} onClick={() => api.current?.go(k)}>{pad2(k)}</button>
        ))}
        <button type="button" onClick={() => api.current?.toggle()}>{mode}</button>
      </div>
    </section>
  );
}
