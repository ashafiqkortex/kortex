"use client";

import { useSyncExternalStore } from "react";

// Shared by the self-touring parts of the site (the hero's real screens, the seven-step journey), so they move,
// pause and announce themselves the same way. Styles: .tour-fill, .tour-pause, .tour-paused, .tour-still (home-v2.css).

// Progress line state: seq restarts the line; held makes it the 10 s hold after a manual pick.
export type Bar = { seq: number; held: boolean };
export const HOLD = 10;

// Browser facts a tour reads (false on the server, so the first paint never tours): motion allowed (not reduced
// motion, not the screenshot test mode that pins a frame with window.__T), and whether the tab is hidden.
const RM = "(prefers-reduced-motion: reduce)";
const onRm = (cb: () => void) => { const m = matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const motionOk = () => !matchMedia(RM).matches && typeof (window as unknown as { __T?: number }).__T !== "number";
const onVis = (cb: () => void) => { document.addEventListener("visibilitychange", cb); return () => document.removeEventListener("visibilitychange", cb); };
const no = () => false;
export const useCanTour = () => useSyncExternalStore(onRm, motionOk, no);
export const useTabHidden = () => useSyncExternalStore(onVis, () => document.hidden, no);

// The visible pause/play toggle (WCAG 2.2.2). aria-label names the action; aria-pressed says it is paused.
export function PauseToggle({ paused, onToggle, label, className }: { paused: boolean; onToggle: () => void; label: string; className?: string }) {
  const play = label.replace(/^Pause/, "Play");
  return (
    <button type="button" className={`tour-pause${className ? ` ${className}` : ""}`} aria-label={label} aria-pressed={paused}
      title={paused ? play : label} onClick={onToggle}>
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        {paused ? <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />}
      </svg>
    </button>
  );
}
