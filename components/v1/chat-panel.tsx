"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import { linkifyChat } from "@/lib/chat-links";
import { NAV, CONTRACTOR_LINKS, FOOTER_BOTTOM, type NavLink } from "./nav-data";
import { BUILT } from "./paths";
import "./chat-panel.css";
import type { Prefill } from "./ask-in-chat";
import { createHumanCheck, type HumanCheck } from "./chat-human";
import { HUMAN_ACTION } from "@/lib/chat-human";

// The "Ask Kortex" panel. Loaded only when a visitor opens the launcher (components/v1/chat-launcher.tsx).
// Talks to /api/chat. Nothing typed here is stored by us; analytics carry counts, never message text.

const EMAIL = "hello@kortexconsulting.com";
const PHONE = "(301) 889-8546";
const PHONE_HREF = "tel:+13018898546";
const MAX_CHARS = 600;
const MIN_GAP_MS = 2500; // client-side throttle between sends (the server enforces its own limits)
const SESSION_CAP = 25; // messages per browser session before we suggest talking to the team

const STARTERS = [
  "Is this a fit for a 20-person contractor?",
  "How does pricing work?",
  "What do you build with AI vs plain automation?",
];

// Friendly names for site paths in answers ("/fit-check" -> "Fit Check"), read from the menu and footer, with
// the shorter names an answer reads best with first. lib/chat-links.ts turns the paths into links.
const PAGE_NAMES: Record<string, string[]> = (() => {
  const all: NavLink[] = [
    ...NAV.flatMap((g) => g.items.flatMap((s) => [...(s.lead ? [s.lead] : []), ...(s.nested ?? []), ...(s.links ?? [])])),
    ...CONTRACTOR_LINKS, ...FOOTER_BOTTOM,
  ];
  const names: Record<string, string[]> = {};
  // A menu item that points into a page ("/solutions/revenue#built") names a section, not the page: skipped.
  for (const l of all) if (!l.href.includes("#")) (names[l.href] ??= []).push(l.label);
  const lead = (path: string, ...first: string[]) => { names[path] = [...first, ...(names[path] ?? [])]; };
  lead("/", "home page");
  lead("/fit-check", "Fit Check");
  lead("/contact", "contact page", "Straight Talk call");
  // The role paths are anchors (skipped above); the page itself still needs a name (build-menu plan, 6 Dec 2026).
  lead("/how-we-work", "Working with us", "a path for each role");
  return names;
})();

function AnswerText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return (
    <p>
      {linkifyChat(text, PAGE_NAMES, BUILT).map((piece, i) =>
        "href" in piece
          ? <Link key={i} href={piece.href} onClick={onNavigate}>{piece.label}</Link>
          : piece.text,
      )}
    </p>
  );
}

// `kept`: the assistant was busy or at its limit, so the question stays in the box; `staticA` is the site's own
// answer to it, when the question came from an "Ask this in the chat" link (interactive plan, 6 Dec 2026).
type Msg = { role: "user" | "assistant"; content: string; escalate?: boolean; pending?: boolean; kept?: string; staticA?: string };

// The signed context the server returned with its last full answer, kept exactly as returned and sent back with
// the next question. It is never rebuilt from the messages on screen, so a refusal or note shown in between
// cannot change it; only a new signed answer replaces it.
// `hv`: the server's signed note that this conversation passed the human check, so no new token is needed.
type ChatContext = { turns: { role: "user" | "assistant"; content: string }[]; exp: number; sig: string; hv?: true };

// A team-button press, for GA and for the owner's daily chat digest (counted server-side; no text, no ids).
// sendBeacon survives the page leaving for mailto:/tel:/the contact page; a failure is ignored.
function pressed(via: "email" | "phone" | "call_request") {
  track("chat_escalate", { via });
  try { navigator.sendBeacon?.("/api/chat", JSON.stringify({ click: via })); } catch { /* counting only */ }
}

function sessionCount(add = 0): number {
  try {
    const n = Number(sessionStorage.getItem("ask-kortex-n") || 0) + add;
    if (add) sessionStorage.setItem("ask-kortex-n", String(n));
    return n;
  } catch { return 0; }
}

export function ChatPanel({ open, onClose, prefill, humanKey }: { open: boolean; onClose: () => void; prefill?: Prefill | null; humanKey?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const lastSend = useRef(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const honey = useRef<HTMLInputElement>(null);
  const ctx = useRef<ChatContext | null>(null);
  const fallbacks = useRef<Record<string, string>>({});
  // Human check (Turnstile), only when the server gave a site key. Started when the panel first opens, so a token
  // is usually ready before the first message; the script never loads with the page.
  const hvBox = useRef<HTMLDivElement>(null);
  const human = useRef<HumanCheck | null>(null);
  useEffect(() => {
    if (!open || !humanKey || !hvBox.current) return;
    human.current ??= createHumanCheck(humanKey, hvBox.current, HUMAN_ACTION);
    human.current.prepare();
  }, [open, humanKey]);
  useEffect(() => () => { human.current?.dispose(); human.current = null; }, []);
  const keep = (q: string): Partial<Msg> => ({ kept: q, staticA: fallbacks.current[q] });

  // A question handed over by an "Ask this in the chat" link: typed into the box, never sent for the visitor.
  useEffect(() => {
    if (!prefill) return;
    const q = prefill.q.slice(0, MAX_CHARS);
    if (prefill.fallback) fallbacks.current[q] = prefill.fallback;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- copies a handed-over question into the box once per hand-over
    setInput(q);
    const t = window.setTimeout(() => { const el = inputRef.current; if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } }, 0);
    return () => window.clearTimeout(t);
  }, [prefill]);

  // Focus the box when the panel opens and again when an answer finishes (it is disabled while busy).
  useEffect(() => { if (open && !busy) inputRef.current?.focus(); }, [open, busy]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [msgs]);

  async function send(text: string) {
    const q = text.trim().slice(0, MAX_CHARS);
    if (!q || busy) return;
    const now = Date.now();
    if (now - lastSend.current < MIN_GAP_MS) { setNote("One moment before the next question."); return; }
    if (sessionCount() >= SESSION_CAP) {
      setNote("");
      setMsgs((m) => [...m, { role: "assistant", content: "We’ve covered a lot here. The team can take it from here and answer the specifics directly.", escalate: true, ...keep(q) }]);
      return;
    }
    lastSend.current = now;
    sessionCount(1);
    setNote("");
    setInput("");
    setBusy(true);
    const history = [...msgs.filter((m) => !m.pending), { role: "user" as const, content: q }];
    setMsgs([...history, { role: "assistant", content: "", pending: true }]);
    track("chat_message", { n: history.filter((m) => m.role === "user").length });

    const update = (patch: Partial<Msg>) =>
      setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], ...patch }; return c; });

    try {
      // Once per conversation: a token goes with the message until the server's signed context says it passed.
      // None to be had (script blocked, challenge not finished): sent without; the server hands over to the team.
      const token = humanKey && !ctx.current?.hv ? await human.current?.take() : null;
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: honey.current?.value ?? "",
          ...(ctx.current ? { ctx: ctx.current } : {}),
          ...(token ? { hv: token } : {}),
          messages: [{ role: "user", content: q }],
        }),
      });
      const type = res.headers.get("content-type") || "";
      if (!type.includes("text/event-stream")) {
        const j = (await res.json().catch(() => ({}))) as { text?: string; escalate?: boolean; kind?: string };
        // "human": the human check did not pass; like a limit, the question stays in the box to send again.
        const busyish = j.kind === "limit" || j.kind === "human" || res.status === 429 || res.status >= 500;
        update({ content: j.text || "Something went wrong on our side.", escalate: busyish || (j.escalate ?? !j.text), pending: false, ...(busyish ? keep(q) : {}) });
        if (busyish) setInput(q);
        if (j.escalate) track("chat_escalate", { via: "shown" });
        return;
      }
      const reader = res.body!.getReader();
      const dec = new TextDecoder();
      let buf = "";
      let shown = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const line = buf.slice(0, i).replace(/^data: /, "");
          buf = buf.slice(i + 2);
          let ev: { t?: string; text?: string; escalate?: boolean; ctx?: ChatContext };
          try { ev = JSON.parse(line); } catch { continue; }
          if (ev.t === "delta" && ev.text) { shown += ev.text; update({ content: shown }); }
          else if (ev.t === "done") {
            if (ev.ctx) ctx.current = ev.ctx;
            update({ content: ev.text ?? shown, escalate: !!ev.escalate, pending: false });
            if (ev.escalate) track("chat_escalate", { via: "shown" });
          }
        }
      }
      update({ pending: false });
    } catch {
      update({ content: "The connection dropped. You can try again, or reach the team directly.", escalate: true, pending: false, ...keep(q) });
      setInput(q);
    } finally {
      setBusy(false);
    }
  }

  const onSubmit = (e: FormEvent) => { e.preventDefault(); void send(input); };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(input); }
  };
  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };

  return (
    <div id="ask-kortex-panel" className="ask-panel" role="dialog" aria-modal="false" aria-labelledby="ask-kortex-title" hidden={!open} onKeyDown={onPanelKey}>
      <div className="ask-head">
        <div>
          <p id="ask-kortex-title" className="ask-title">Ask Kortex</p>
          <p className="ask-note">AI assistant · answers come from our site; for specifics we’ll reply directly</p>
        </div>
        <button type="button" className="ask-x" onClick={onClose} aria-label="Close the assistant">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>

      <div className="ask-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions text" aria-busy={busy}>
        {msgs.length === 0 && (
          <div className="ask-empty">
            <p>Questions about what we build, how pricing works, or whether it fits your business? Ask here.</p>
            <div className="ask-starters">
              {STARTERS.map((s) => (
                <button type="button" key={s} onClick={() => void send(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`ask-msg ${m.role}`}>
            {m.role === "assistant" && m.pending && !m.content ? (
              <span className="ask-typing" aria-label="Writing an answer"><i /><i /><i /></span>
            ) : m.role === "assistant" ? (
              <AnswerText text={m.content} onNavigate={onClose} />
            ) : (
              <p>{m.content}</p>
            )}
            {m.role === "assistant" && m.kept && (
              <div className="ask-kept">
                <p className="ask-kept-h">Your question is kept in the box below.</p>
                {m.staticA && <><p className="ask-kept-q">{m.kept}</p><p>{m.staticA}</p></>}
              </div>
            )}
            {m.role === "assistant" && m.escalate && !m.pending && (
              <div className="ask-esc">
                <a href={`mailto:${EMAIL}`} onClick={() => pressed("email")}>Email us</a>
                <a href={PHONE_HREF} onClick={() => pressed("phone")}>Call {PHONE}</a>
                <Link className="main" href="/contact" onClick={() => { pressed("call_request"); onClose(); }}>Request a Straight Talk call</Link>
              </div>
            )}
          </div>
        ))}
      </div>

      {humanKey && <div ref={hvBox} className="ask-hv" />}
      <form className="ask-form" onSubmit={onSubmit}>
        <label className="ask-hp" aria-hidden="true">
          Leave this empty
          <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label htmlFor="ask-kortex-input" className="ask-sr">Your question</label>
        <textarea
          id="ask-kortex-input"
          ref={inputRef}
          rows={1}
          maxLength={MAX_CHARS}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder="Ask about your business…"
          disabled={busy}
        />
        <button type="submit" className="ask-send" disabled={busy || !input.trim()} aria-label="Send">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </form>
      <p className="ask-foot" aria-live="polite">
        {note || <>Please don’t share personal or confidential details. <Link href="/privacy" onClick={onClose}>Privacy</Link></>}
      </p>
    </div>
  );
}
