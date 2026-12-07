"use client";

import { contactWith } from "./home-v2-links";

// "Ask this in the chat" (interactive plan, 6 Dec 2026), at three places only: the sample decision, day 400 and
// cost. It opens the assistant with the question typed in; the visitor presses Send. `fallback` is the site's own
// answer, shown at once if the assistant is busy or at its limit. With the assistant off (or not yet checked), the
// link opens the contact form with the question filled in instead, so it is never a dead end.
export const ASK_EVENT = "kortex:ask";
export type AskDetail = { q: string; fallback?: string };
export type Prefill = AskDetail & { n: number };

export function AskInChat({ q, fallback, className = "ask-chat" }: { q: string; fallback?: string; className?: string }) {
  return (
    <a
      className={className}
      href={contactWith("Your question", q)}
      onClick={(e) => {
        if (!document.documentElement.hasAttribute("data-chat-on")) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent<AskDetail>(ASK_EVENT, { detail: { q, fallback } }));
      }}
    >
      Ask this in the chat →
    </a>
  );
}
