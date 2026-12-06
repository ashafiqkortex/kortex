"use client";
import { useEffect } from "react";

// The one controller for every flow diagram. CSS does the drawing; this only arms, queues and plays.
// Desktop: a diagram plays once when half visible, one at a time, 2.5 s each, then rests as the still.
// A diagram already on screen at load waits for the reader: it shows the still until they first scroll or about
// 3 s pass (whichever is first), then plays once it is half visible, so it never plays while they read the hero.
// Phones (<900px), reduced motion, Save-Data, no JS: nothing is armed, so the complete still shows.
// The home hero never yields: while it is on screen, queued diagrams wait.
// Test hook: ?t=<seconds>&k=<id> freezes a diagram mid-play for screenshots.

let busy = false, heroOn = false;
const Q: HTMLElement[] = [];

function run() {
  if (busy || heroOn || !Q.length) return;
  const p = Q.shift()!;
  busy = true;
  // Armed only now when it was on screen as the still, so it never sits blank in the queue.
  if (!p.classList.contains("arm")) { p.classList.add("arm"); void p.offsetWidth; }
  p.classList.add("play");
  setTimeout(() => { p.classList.remove("arm", "play"); busy = false; run(); }, 2500);
}

export function FlowPlay() {
  useEffect(() => {
    const P = [...document.querySelectorAll<HTMLElement>(".kf:not([data-o])")];
    if (!P.length) return;
    P.forEach((p) => p.setAttribute("data-o", ""));
    const undo = () => P.forEach((p) => { p.removeAttribute("data-o"); p.classList.remove("arm", "play", "frz"); });
    const q = new URLSearchParams(location.search), T = q.get("t"), K = q.get("k");
    if (T !== null) {
      P.forEach((p) => { if (!K || p.dataset.k === K) { p.classList.add("arm", "play", "frz"); p.style.setProperty("--t", `${-parseFloat(T)}s`); } });
      return undo;
    }
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (matchMedia("(max-width:899px),(prefers-reduced-motion:reduce)").matches || nav.connection?.saveData || !("IntersectionObserver" in window)) return undo;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); Q.push(e.target as HTMLElement); run(); }
    }), { threshold: 0.5 });
    // Arm only what is still below the fold, so nothing already on screen blinks out. What is on screen at load
    // is watched only after the first scroll or 3 s; above the screen stays the still.
    const late: HTMLElement[] = [];
    P.forEach((p) => {
      const r = p.getBoundingClientRect();
      if (r.top > innerHeight) { p.classList.add("arm"); io.observe(p); } else if (r.bottom > 0) late.push(p);
    });
    let tm = 0;
    const go = () => { clearTimeout(tm); removeEventListener("scroll", go); late.forEach((p) => io.observe(p)); late.length = 0; };
    if (late.length) { tm = window.setTimeout(go, 3000); addEventListener("scroll", go, { passive: true }); }
    const hero = document.querySelector(".hm");
    const ho = hero && new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; run(); });
    if (ho && hero) ho.observe(hero);
    const vis = () => { if (document.hidden) { Q.forEach((p) => p.classList.remove("arm")); Q.length = 0; } };
    document.addEventListener("visibilitychange", vis);
    return () => { clearTimeout(tm); removeEventListener("scroll", go); io.disconnect(); ho?.disconnect(); heroOn = false; document.removeEventListener("visibilitychange", vis); Q.length = 0; undo(); };
  }, []);
  return null;
}
