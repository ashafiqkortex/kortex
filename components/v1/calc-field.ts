"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/track";

// Calculator inputs (live-ready walk K6): the field keeps exactly what the visitor typed, so decimals work
// and a field can be cleared; the math reads the parsed number (empty counts as 0). `whole` rounds counts
// such as seats and users. The first change on a calculator fires calc_used once (S12).
export function parseNum(text: string, { max = Infinity, whole = false } = {}) {
  const n = Number(text.replace(/[^0-9.]/g, ""));
  const v = Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0;
  return whole ? Math.round(v) : v;
}

export function useCalcUsed(tool: string) {
  const fired = useRef(false);
  return () => { if (!fired.current) { fired.current = true; track("calc_used", { tool }); } };
}

export function useField(initial: string, used: () => void) {
  const [text, setText] = useState(initial);
  return { text, onChange: (e: React.ChangeEvent<HTMLInputElement>) => { used(); setText(e.target.value); } };
}
