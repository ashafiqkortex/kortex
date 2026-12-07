"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { track } from "@/lib/track";
import "./chat-launcher.css";
import { ASK_EVENT, type AskDetail, type Prefill } from "./ask-in-chat";

// "Ask Kortex" launcher (owner's brief, 5 Dec 2026). Only this button ships with the page; the chat panel,
// its styles and its logic load the first time a visitor reaches for it (hover, focus or tap), so the chat
// costs nothing on page speed until it is used.
//
// Placement: a circle stacked directly above the WhatsApp button rather than merged into it. WhatsApp keeps its
// one-tap path (it is a known, tracked lead channel and recognisability is its point), and the two read as
// one group in the corner. The open panel sits above both.
//
// Switch (owner decision, 5 Dec 2026): the chat is off until turned on. With CHAT_ENABLED "off" in
// wrangler.jsonc, next.config.ts swaps this file for components/v1/chat-off.tsx at build, so none of this code
// is on the page. When it is bundled, it still asks the server once, after the page is idle, and shows the
// button only if the Worker also has its API key and the var is still "on".

type PanelProps = { open: boolean; onClose: () => void; prefill?: Prefill | null; humanKey?: string };
let loader: Promise<ComponentType<PanelProps>> | null = null;
const loadPanel = () => (loader ??= import("./chat-panel").then((m) => m.ChatPanel));

export function ChatLauncher() {
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(false);
  const [humanKey, setHumanKey] = useState<string | undefined>(undefined); // Turnstile site key, when the check is on
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let live = true;
    const ask = () => fetch("/api/chat", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { on: false }))
      .then((j: { on?: boolean; hv?: unknown }) => {
        if (!live) return;
        setAvailable(j.on === true);
        if (typeof j.hv === "string" && j.hv) setHumanKey(j.hv);
      })
      .catch(() => { /* off */ });
    // Asked once the page is idle, so it never competes with the page itself for the network.
    const idle = "requestIdleCallback" in window;
    const t = idle ? window.requestIdleCallback(ask, { timeout: 4000 }) : window.setTimeout(ask, 1500);
    return () => {
      live = false;
      if (idle) window.cancelIdleCallback(t); else window.clearTimeout(t);
    };
  }, []);

  const prefetch = useCallback(() => { void loadPanel(); }, []);
  // The attribute hides the launcher and WhatsApp button while the panel is open; set it synchronously so
  // focus can return to the launcher the moment the panel closes.
  const show = useCallback((v: boolean) => { document.documentElement.toggleAttribute("data-chat-open", v); setOpen(v); }, []);
  const openChat = useCallback(() => {
    show(true);
    track("chat_open", { page: window.location.pathname });
    loadPanel().then((P) => setPanel(() => P)).catch(() => {
      // Chunk failed to load (offline, blocked): send the visitor to the contact page instead of a dead button.
      window.location.href = "/contact";
    });
  }, [show]);
  const close = useCallback(() => { show(false); btn.current?.focus(); }, [show]);

  useEffect(() => () => document.documentElement.removeAttribute("data-chat-open"), []);

  // "Ask this in the chat" links (ask-in-chat.tsx) only take this path once the assistant is known to be on.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-chat-on", available);
    if (!available) return;
    const onAsk = (e: Event) => {
      const d = (e as CustomEvent<AskDetail>).detail;
      if (!d?.q) return;
      setPrefill((p) => ({ q: d.q, fallback: d.fallback, n: (p?.n ?? 0) + 1 }));
      openChat();
    };
    window.addEventListener(ASK_EVENT, onAsk);
    return () => { window.removeEventListener(ASK_EVENT, onAsk); document.documentElement.removeAttribute("data-chat-on"); };
  }, [available, openChat]);

  if (!available) return null;

  return (
    <>
      <button
        ref={btn}
        type="button"
        className="ask-float"
        aria-label="Ask Kortex: AI assistant"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="ask-kortex-panel"
        onClick={open ? close : openChat}
        onPointerEnter={prefetch}
        onFocus={prefetch}
        onTouchStart={prefetch}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
        <span className="ask-text">Ask Kortex</span>
      </button>
      {Panel ? <Panel open={open} onClose={close} prefill={prefill} humanKey={humanKey} /> : open ? <div className="ask-loading" role="status">Loading the assistant…</div> : null}
    </>
  );
}
