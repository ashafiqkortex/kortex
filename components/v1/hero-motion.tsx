"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CLIENT_HOT_COLD_LABEL } from "./labels";

// Full-screen home hero (4 Dec 2026, plan: strategy/2026-12-reposition/hero-loop/FINAL_PLAN.md).
// An amber particle ring runs behind the messaging; each scene forms a screen frame on the right and the camera
// pushes to one real line of a real screen (sample data). Labels and captions are HTML, never inside the image.
// Plays one cycle then rests on the ring. 30 fps, DPR <= 1.5, stops off screen / hidden tab. Phones (<900px) get a
// still, readable crop with Play. Reduced motion: stills, buttons step.
//
// Claims (verified 4 Dec against the code of each system):
//  1 field-ops: the app flags labour lines with no customer rate before invoicing (a rule, no AI). Say "flagged".
//  2 finance: the bill is read against its document; differences wait for a person to confirm or dismiss.
//  3 finance: approval authority check ("this step needs approval authority of 4850.00; yours is 2500.00").
//  4 legal: question -> filters, answers only from the sealed copies, the AI only sets the filters (live vault still uses a hosted model).

type Scene = { img: string; alt: string; hot: [number, number, number, number]; chips: [string, string, string]; txt: string };

const SCENES: Scene[] = [
  { img: "/hero/scene-1.webp", alt: "Job ticket warning: two labour lines have no customer rate yet",
    hot: [0.5, 0.195, 0.83, 0.245], chips: [CLIENT_HOT_COLD_LABEL.replace("Client work · ", "Client · "), "Automation · no AI", "Sample data"],
    txt: "Missing customer rates are flagged before invoicing. No AI needed." },
  { img: "/hero/scene-2.webp", alt: "Finance finding: a bill disagrees with its document by 730.00",
    hot: [0.105, 0.83, 0.48, 0.95], chips: ["Client · name withheld", "AI reads the document", "Sample data"],
    txt: "The bill is read against its document. The $730 difference waits for a person to confirm." },
  { img: "/hero/scene-3.webp", alt: "Approval packet: this step needs approval authority of 4,850; yours is 2,500",
    hot: [0.125, 0.775, 0.45, 0.835], chips: ["Client · name withheld", "Automation · approval limits", "Sample data"],
    txt: "Approval limits are built in: a bill above yours goes to the person who can sign it." },
  { img: "/hero/scene-4.webp", alt: "Evidence search: a plain question turned into filters you can check",
    hot: [0.06, 0.3, 0.94, 0.6], chips: ["Built for a real legal matter", "AI sets the filters", "Sample data"],
    txt: "A plain question becomes filters you can check. Results come only from the sealed copies." },
];

const T = 7, INTRO = 1.4, CYCLE = INTRO + T * SCENES.length;
const pad2 = (k: number) => String(k + 1).padStart(2, "0");

function Chips({ s }: { s: Scene }) {
  return (
    <div className="hm-chips">
      {s.chips.map((c, j) => <span key={c} className={j === 1 ? "k" : undefined}>{c}</span>)}
    </div>
  );
}

export function HeroMotion({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ go: (k: number) => void; toggle: () => void } | null>(null);
  const [scene, setScene] = useState(0);
  const [cardOn, setCardOn] = useState(false);
  const [mode, setMode] = useState<"PLAY" | "PAUSE" | "REPLAY">("PAUSE");

  // phone stage (still by default)
  const crop = useRef<HTMLDivElement>(null);
  const [pk, setPk] = useState(0);
  const [pPlaying, setPPlaying] = useState(false);
  const [place, setPlace] = useState<{ img: React.CSSProperties; hl: React.CSSProperties } | null>(null);

  useEffect(() => {
    const el = hero.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = () => innerWidth < 900;
    const imgs = SCENES.map((s) => { const i = new Image(); i.decoding = "async"; i.src = s.img; return i; });
    const testT = (window as unknown as { __T?: number }).__T;

    let clock = typeof testT === "number" ? testT : 0;
    let paused = reduce || typeof testT === "number", done = false;
    if (reduce && typeof testT !== "number") clock = INTRO + 3.5;
    const syncMode = () => setMode(done ? "REPLAY" : paused ? "PLAY" : "PAUSE");
    syncMode();

    const N = 1900;
    const P: { x: number; y: number; z: number; tx: number; ty: number; edge: boolean; side: number; d: number; warm: boolean; s: number }[] = [];
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 6.2832, v = Math.random() * 6.2832, r = 0.17 * Math.sqrt(Math.random()) + 0.01;
      P.push({ x: (1 + r * Math.cos(v)) * Math.cos(u), y: r * Math.sin(v) * 0.9, z: (1 + r * Math.cos(v)) * Math.sin(u),
        tx: Math.random(), ty: Math.random(), edge: Math.random() < 0.75, side: (Math.random() * 4) | 0, d: Math.random() * 0.35,
        warm: Math.random() < 0.42, s: 0.6 + Math.random() * 1.0 });
    }

    let W = 0, H = 0, TOP = 80, LEFT = 0;
    const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const ramp = (t: number, a: number, b: number) => ease((t - a) / (b - a));
    const win = () => { const x = Math.max(W * 0.47, LEFT + 40), y = TOP + 20, w = W - x - 28, h = H - y - 210; return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 }; };
    const frameRect = (img: HTMLImageElement) => {
      const Wn = win(), iw = img.naturalWidth || 16, ih = img.naturalHeight || 9;
      const s = Math.min((Wn.w * 0.9) / iw, (Wn.h * 0.82) / ih), w = iw * s, h = ih * s;
      return { x: Wn.cx - w / 2, y: Wn.cy - h / 2 + 11, w, h };
    };

    let amb = 0, shown = -1, visible = true, last = performance.now(), raf = 0, lastDraw = 0, card = false;
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    function size() {
      const r = el!.getBoundingClientRect(), DPR = Math.min(1.5, devicePixelRatio || 1);
      W = r.width; H = r.height; TOP = innerWidth <= 600 ? 68 : 80;
      const copy = el!.querySelector(".hm-copy"); LEFT = copy ? copy.getBoundingClientRect().right - r.left : 0;
      cv!.width = W * DPR; cv!.height = H * DPR; ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (narrow()) drawRingOnly(); else { lastDraw = 0; draw(); kick(); }
    }

    function state() {
      if (clock < INTRO || done) return { k: done ? SCENES.length - 1 : 0, m: 0, a: 0, z: 0 };
      const tt = clock - INTRO, k = Math.min(SCENES.length - 1, Math.floor(tt / T)), t = tt - k * T;
      return {
        k,
        m: ramp(t, 0, 0.9) * (1 - ramp(t, 6.4, 7)),
        a: ramp(t, 0.6, 1) * (1 - ramp(t, 6.3, 6.8)),
        z: ramp(t, 1, 2.5) * (1 - ramp(t, 6.2, 6.9)),
      };
    }

    function draw() {
      const st = state(), S = SCENES[st.k], img = imgs[st.k];
      if (st.k !== shown) { shown = st.k; setScene(st.k); }
      const on = st.z > 0.6; if (on !== card) { card = on; setCardOn(on); }
      ctx!.clearRect(0, 0, W, H);
      const Wn = win(), cx = Wn.cx, cy = H * 0.48, R = Math.min(W * 0.27, H * 0.36), rot = (amb + clock) * 0.07, tilt = 1.05;
      const cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), stl = Math.sin(tilt), B = frameRect(img);
      const intro = clamp(clock / INTRO);
      for (const p of P) {
        const x = p.x * cr - p.z * sr, zz = p.x * sr + p.z * cr, y = p.y;
        const y2 = y * ct - zz * stl, z2 = y * stl + zz * ct, f = 3 / (3 + z2);
        const rx = cx + x * R * f * (0.6 + 0.4 * intro), ry = cy + y2 * R * f * (0.6 + 0.4 * intro);
        let fx: number, fy: number; const q = p.tx;
        if (p.edge) {
          if (p.side === 0) { fx = B.x + q * B.w; fy = B.y; } else if (p.side === 1) { fx = B.x + B.w; fy = B.y + q * B.h; }
          else if (p.side === 2) { fx = B.x + q * B.w; fy = B.y + B.h; } else { fx = B.x; fy = B.y + q * B.h; }
        } else { fx = B.x + p.tx * B.w; fy = B.y + p.ty * B.h; }
        const mm = ease((st.m - p.d * 0.6) / (1 - p.d * 0.6)), px = rx + (fx - rx) * mm, py = ry + (fy - ry) * mm;
        const depth = clamp((1 - z2) / 2 + 0.25, 0.15, 1);
        let al = (0.22 + 0.7 * depth) * (1 - st.a * 0.9) * intro; if (!p.edge) al *= 1 - mm * 0.75;
        ctx!.fillStyle = p.warm ? `rgba(240,160,32,${al})` : `rgba(242,238,230,${al * 0.75})`;
        const sz = p.s * (0.7 + depth * 0.8); ctx!.fillRect(px, py, sz, sz);
      }
      if (st.a > 0.01 && img.complete && img.naturalWidth) {
        const [h0, v0, h1, v1] = S.hot, hw = (h1 - h0) * B.w, hh = (v1 - v0) * B.h;
        const sMax = Math.max(1, Math.min((Wn.w * 0.92) / hw, (Wn.h * 0.5) / hh, 3.4)), sc = 1 + (sMax - 1) * st.z;
        const hcx = B.x + ((h0 + h1) / 2) * B.w, hcy = B.y + ((v0 + v1) / 2) * B.h;
        const tcx = hcx + (Wn.cx - hcx) * st.z, tcy = hcy + (Wn.cy - hcy) * st.z;
        const ix = tcx - (hcx - B.x) * sc, iy = tcy - (hcy - B.y) * sc, iw = B.w * sc, ih = B.h * sc;
        const c = ctx!;
        c.save(); c.beginPath(); c.roundRect(Wn.x, Wn.y, Wn.w, Wn.h, 12); c.clip(); c.globalAlpha = st.a;
        c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 50; c.fillStyle = "#111"; c.fillRect(ix, iy - 22, iw, ih + 22); c.shadowBlur = 0;
        c.fillStyle = "#26272a"; c.fillRect(ix, iy - 22, iw, 22);
        for (let j = 0; j < 3; j++) { c.fillStyle = "#5a5a5e"; c.beginPath(); c.arc(ix + 12 + j * 11, iy - 11, 3.2, 0, 7); c.fill(); }
        c.fillStyle = "#F0A020"; c.font = '500 10.5px ui-monospace, "JetBrains Mono", Menlo, monospace'; c.textBaseline = "middle"; c.textAlign = "left";
        c.fillText("REAL SCREEN · SAMPLE DATA", ix + 48, iy - 11);
        c.drawImage(img, ix, iy, iw, ih);
        c.strokeStyle = "rgba(240,160,32,.85)"; c.lineWidth = 1.5; c.strokeRect(ix - 1, iy - 23, iw + 2, ih + 24);
        if (st.z > 0.01) {
          const bx = ix + h0 * iw, by = iy + v0 * ih, bw = hw * sc, bh = hh * sc;
          c.fillStyle = `rgba(14,15,17,${0.6 * st.z})`;
          c.fillRect(ix, iy - 23, iw, by - 8 - (iy - 23)); c.fillRect(ix, by + bh + 8, iw, iy + ih - (by + bh + 8));
          c.fillRect(ix, by - 8, bx - 8 - ix, bh + 16); c.fillRect(bx + bw + 8, by - 8, ix + iw - (bx + bw + 8), bh + 16);
          c.globalAlpha = st.a * st.z; c.strokeStyle = "#F0A020"; c.lineWidth = 2; c.shadowColor = "rgba(240,160,32,.75)"; c.shadowBlur = 18;
          c.strokeRect(bx - 8, by - 8, bw + 16, bh + 16);
        }
        c.restore();
        c.save(); c.globalAlpha = st.a * 0.9; c.strokeStyle = "rgba(240,160,32,.45)"; c.lineWidth = 1; c.beginPath();
        c.roundRect(Wn.x + 0.5, Wn.y + 0.5, Wn.w - 1, Wn.h - 1, 12); c.stroke(); c.restore();
      }
    }

    function drawRingOnly() { // phones: one still ring behind the text, no loop
      ctx!.clearRect(0, 0, W, H);
      const cx = W * 0.62, cy = Math.min(H * 0.3, 260), R = Math.min(W * 0.55, 260), ct = Math.cos(1.05), st = Math.sin(1.05);
      for (const p of P) {
        const y2 = p.y * ct - p.z * st, z2 = p.y * st + p.z * ct, f = 3 / (3 + z2);
        const al = 0.3 * clamp((1 - z2) / 2 + 0.25, 0.15, 1);
        ctx!.fillStyle = p.warm ? `rgba(240,160,32,${al})` : `rgba(242,238,230,${al * 0.7})`;
        ctx!.fillRect(cx + p.x * R * f, cy + y2 * R * f, p.s, p.s);
      }
    }

    function loop(now: number) {
      raf = 0;
      if (narrow()) { drawRingOnly(); return; }
      if (!visible || document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!paused) amb += dt;
      if (!paused && !done) { clock += dt; if (clock >= CYCLE) { clock = CYCLE; done = true; syncMode(); } }
      if (now - lastDraw >= 33 || paused) { draw(); lastDraw = now; }
      if (!reduce && !paused) raf = requestAnimationFrame(loop);
    }

    api.current = {
      go: (k) => { done = false; clock = INTRO + k * T + (paused || reduce ? 3.5 : 0.2); syncMode(); lastDraw = 0; kick(); },
      toggle: () => { if (done) { done = false; clock = 0; paused = false; } else paused = !paused; syncMode(); kick(); },
    };

    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; kick(); }); io.observe(el);
    const vis = () => kick(); document.addEventListener("visibilitychange", vis);
    imgs.forEach((i) => { i.onload = () => { if (!narrow()) { lastDraw = 0; kick(); } }; });
    size();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis); api.current = null; };
  }, []);

  // phone crop placement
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
      <canvas ref={canvas} aria-hidden="true" />
      <div className="hm-scrim" aria-hidden="true" />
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
      <div className={`hm-card${cardOn ? "" : " off"}`} aria-live="polite">
        <Chips s={S} />
        <p className="hm-txt">{S.txt}</p>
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
