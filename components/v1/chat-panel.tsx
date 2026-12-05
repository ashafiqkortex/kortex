"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import "./chat-panel.css";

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

// sig/turns: the server's signature over the last `turns` messages ending with this reply. Only that signed
// window is sent back as context; anything else (refusals, notes) stays on screen but never goes to the server.
type Msg = { role: "user" | "assistant"; content: string; sig?: string; turns?: number; escalate?: boolean; pending?: boolean };

function signedContext(msgs: Msg[]): { role: Msg["role"]; content: string; sig?: string }[] {
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i];
    if (m.role === "assistant" && m.sig && m.turns) {
      return msgs.slice(Math.max(0, i + 1 - m.turns), i + 1).map(({ role, content, sig }) => ({ role, content, sig }));
    }
  }
  return [];
}

function sessionCount(add = 0): number {
  try {
    const n = Number(sessionStorage.getItem("ask-kortex-n") || 0) + add;
    if (add) sessionStorage.setItem("ask-kortex-n", String(n));
    return n;
  } catch { return 0; }
}

export function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const lastSend = useRef(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const honey = useRef<HTMLInputElement>(null);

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
      setMsgs((m) => [...m, { role: "user", content: q }, { role: "assistant", content: "We’ve covered a lot here. The team can take it from here and answer the specifics directly.", escalate: true }]);
      setInput("");
      return;
    }
    lastSend.current = now;
    sessionCount(1);
    setNote("");
    setInput("");
    setBusy(true);
    const context = signedContext(msgs.filter((m) => !m.pending));
    const history = [...msgs.filter((m) => !m.pending), { role: "user" as const, content: q }];
    setMsgs([...history, { role: "assistant", content: "", pending: true }]);
    track("chat_message", { n: history.filter((m) => m.role === "user").length });

    const update = (patch: Partial<Msg>) =>
      setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], ...patch }; return c; });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: honey.current?.value ?? "",
          messages: [...context, { role: "user", content: q }],
        }),
      });
      const type = res.headers.get("content-type") || "";
      if (!type.includes("text/event-stream")) {
        const j = (await res.json().catch(() => ({}))) as { text?: string; escalate?: boolean };
        update({ content: j.text || "Something went wrong on our side.", escalate: j.escalate ?? !j.text, pending: false });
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
          let ev: { t?: string; text?: string; escalate?: boolean; sig?: string; turns?: number };
          try { ev = JSON.parse(line); } catch { continue; }
          if (ev.t === "delta" && ev.text) { shown += ev.text; update({ content: shown }); }
          else if (ev.t === "done") {
            update({ content: ev.text ?? shown, sig: ev.sig, turns: ev.turns, escalate: !!ev.escalate, pending: false });
            if (ev.escalate) track("chat_escalate", { via: "shown" });
          }
        }
      }
      update({ pending: false });
    } catch {
      update({ content: "The connection dropped. You can try again, or reach the team directly.", escalate: true, pending: false });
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
            ) : (
              <p>{m.content}</p>
            )}
            {m.role === "assistant" && m.escalate && !m.pending && (
              <div className="ask-esc">
                <a href={`mailto:${EMAIL}`} onClick={() => track("chat_escalate", { via: "email" })}>Email us</a>
                <a href={PHONE_HREF} onClick={() => track("chat_escalate", { via: "phone" })}>Call {PHONE}</a>
                <Link className="main" href="/v1/contact" onClick={() => { track("chat_escalate", { via: "call_request" }); onClose(); }}>Request a Straight Talk call</Link>
              </div>
            )}
          </div>
        ))}
      </div>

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
        {note || <>Please don’t share personal or confidential details. <Link href="/v1/privacy" onClick={onClose}>Privacy</Link></>}
      </p>
    </div>
  );
}
