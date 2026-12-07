// One record per site-chat message (app/api/chat/route.ts), for the owner's daily email digest (5 Dec 2026).
// Sent to the "stats" instance of the chat counter Durable Object (workers/chat-counter: record(), aggregate.js),
// which keeps per-UTC-day totals only and emails them each morning (digest.js). Also echoed to Workers Logs as
// {"evt":"site_chat",...} (scripts/chat-cost.mjs reads those). Never message text, never an IP.
// Field meanings: lib/chat-events.md. This is the only place chat events go.

export type ChatOutcome =
  | "answered" | "cached" | `rule_refused:${string}` | `gate_refused:${string}` | `handover:${string}`
  | `rate_limited:${string}` | "error" | `error:${string}` | `click:${"email" | "phone" | "call_request"}`;

export type ChatEvent = {
  outcome: ChatOutcome;
  first?: boolean;
  model?: string;
  sections?: string[];
  topics?: string[];
  mode?: string;
  in?: number; cr?: number; cw?: number; out?: number;
  g_in?: number; g_out?: number;
  escalate?: boolean;
  /** Human check (Turnstile) made on this message: passed, refused (or siteverify unreachable), or no token. */
  hv?: "verified" | "failed" | "missing";
  ms?: number;
  turns?: number;
};

/**
 * Logs the event and hands it to `deliver` (the counter's record()) in the background. Never throws and never
 * delays the reply: delivery runs under `waitUntil` when given, and any failure is dropped.
 */
export function recordChatEvent(
  e: ChatEvent,
  deliver?: (e: ChatEvent) => Promise<unknown>,
  waitUntil?: (p: Promise<unknown>) => void,
): void {
  try { console.log(JSON.stringify({ evt: "site_chat", ...e, sections: e.sections?.join(","), topics: e.topics?.join(",") })); } catch { /* logging only */ }
  if (!deliver) return;
  try {
    const p = Promise.resolve().then(() => deliver(e)).catch(() => undefined);
    if (waitUntil) waitUntil(p);
  } catch { /* the digest never breaks a reply */ }
}
