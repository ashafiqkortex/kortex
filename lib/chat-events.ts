// One record per site-chat message (app/api/chat/route.ts), for the owner's daily email digest (5 Dec 2026).
// Written to Workers Analytics Engine (binding CHAT_EVENTS, dataset kortex_chat, wrangler.jsonc) and echoed to
// Workers Logs as {"evt":"site_chat",...} (scripts/chat-cost.mjs reads those). Never message text, never an IP.
//
// FIELD ORDER (the digest worker's SQL depends on it; also documented in lib/chat-events.md). Append new fields
// at the end only; never reorder.
//   index1  outcome kind: answered | cached | rule_refused | gate_refused | handover | rate_limited | error
//   blob1   outcome in full, e.g. "rule_refused:injection", "handover:gate_error", "rate_limited:per_day"
//   blob2   answer model ("" when no model was called)
//   blob3   knowledge section ids sent, comma-separated ("" when the full pack is sent or no model was called)
//   blob4   knowledge mode: "full" | "retrieve" | ""
//   double1 answer input tokens (uncached)
//   double2 answer cache-read tokens
//   double3 answer cache-write tokens
//   double4 answer output tokens
//   double5 gate input tokens
//   double6 gate output tokens
//   double7 escalation buttons shown to the visitor (1 or 0)
//   double8 milliseconds from request to reply
//   double9 conversation turns sent to the model (0 when none)

export type ChatOutcome =
  | "answered" | "cached" | `rule_refused:${string}` | `gate_refused:${string}` | `handover:${string}`
  | `rate_limited:${string}` | "error" | `error:${string}`;

export type ChatEvent = {
  outcome: ChatOutcome;
  model?: string;
  sections?: string[];
  mode?: string;
  in?: number; cr?: number; cw?: number; out?: number;
  g_in?: number; g_out?: number;
  escalate?: boolean;
  ms?: number;
  turns?: number;
};

type AnalyticsEngine = { writeDataPoint(p: { indexes?: string[]; blobs?: string[]; doubles?: number[] }): void };

export function recordChatEvent(ae: AnalyticsEngine | undefined, e: ChatEvent): void {
  const n = (v: number | undefined) => (Number.isFinite(v) ? (v as number) : 0);
  console.log(JSON.stringify({ evt: "site_chat", ...e, sections: e.sections?.join(",") }));
  try {
    ae?.writeDataPoint({
      indexes: [e.outcome.split(":")[0]],
      blobs: [e.outcome, e.model ?? "", (e.sections ?? []).join(","), e.mode ?? ""],
      doubles: [n(e.in), n(e.cr), n(e.cw), n(e.out), n(e.g_in), n(e.g_out), e.escalate ? 1 : 0, n(e.ms), n(e.turns)],
    });
  } catch { /* analytics never breaks a reply */ }
}
