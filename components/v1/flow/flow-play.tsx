"use client";
import { useEffect } from "react";

// The one controller for every flow diagram. CSS does the drawing; this only arms, queues and plays.
// Desktop: a diagram plays once when half visible, one at a time, 2.5 s each, then rests as the still.
// Phones (<900px), reduced motion, Save-Data, no JS: nothing is armed, so the complete still shows.
// The home hero never yields: while it is on screen, queued diagrams wait.
// Test hook: ?t=<seconds>&k=<id> freezes a diagram mid-play for screenshots.

let busy = false, heroOn = false;
const Q: HTMLElement[] = [];

function run() {
  if (busy || heroOn || !Q.length) return;
  const p = Q.shift()!;
  busy = true;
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
    // Arm only what is still below the fold, so nothing already on screen blinks out.
    P.forEach((p) => { if (p.getBoundingClientRect().top > innerHeight) { p.classList.add("arm"); io.observe(p); } });
    const hero = document.querySelector(".hm");
    const ho = hero && new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; run(); });
    if (ho && hero) ho.observe(hero);
    const vis = () => { if (document.hidden) { Q.forEach((p) => p.classList.remove("arm")); Q.length = 0; } };
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); ho?.disconnect(); heroOn = false; document.removeEventListener("visibilitychange", vis); Q.length = 0; undo(); };
  }, []);
  return null;
}
