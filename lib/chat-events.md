# Site chat events (`kortex_chat`)

One data point per chat message, written by `app/api/chat/route.ts` through `lib/chat-events.ts`
to Workers Analytics Engine: binding `CHAT_EVENTS`, dataset `kortex_chat` (`wrangler.jsonc`).
It feeds the owner's daily email digest (cost and behaviour), not an admin console.
No message text and no IP address is ever written. The same record is echoed to Workers Logs as
`{"evt":"site_chat",...}`, which `scripts/chat-cost.mjs` reads.

Field order is fixed. New fields are appended at the end; nothing is reordered.

| Field | Meaning |
|---|---|
| `index1` | Outcome kind: `answered`, `cached`, `rule_refused`, `gate_refused`, `handover`, `rate_limited`, `error` |
| `blob1` | Outcome in full: `answered`, `cached`, `rule_refused:<injection\|offtopic\|abuse\|spam\|honeypot\|too_long>`, `gate_refused:<injection\|offtopic\|abuse\|spam>`, `handover:<gate_error\|global_ceiling\|no_counter\|counter_error\|model_refusal\|cut_off\|replaced\|empty>`, `rate_limited:<per_minute\|per_minute_cap\|per_day>`, `error:<http status, 0 if none>` |
| `blob2` | Answer model, e.g. `claude-haiku-5-5` (`""` when no answer model was called) |
| `blob3` | Knowledge section ids sent with the question, comma-separated slugs of page titles (`""` when the full pack is sent or no model was called) |
| `blob4` | Knowledge mode: `full`, `retrieve`, or `""` |
| `double1` | Answer input tokens (not from cache) |
| `double2` | Answer cache-read tokens |
| `double3` | Answer cache-write tokens |
| `double4` | Answer output tokens |
| `double5` | Gate (claude-haiku-5-5) input tokens |
| `double6` | Gate output tokens |
| `double7` | Escalation buttons shown to the visitor: 1 or 0 |
| `double8` | Milliseconds from request to reply |
| `double9` | Conversation turns sent to the model (0 when none) |

Notes for the digest:
- `answered` with `double7 = 1` is an answer that also offered the team (the model asked to hand over).
- `cached` made no model call: all token fields are 0.
- Prices (per million tokens, Dec 2026): Haiku 5.5 $0.10 in / $0.50 out, cache read 0.1x input,
  cache write 1.25x (5 min) or 2x (1 hour; the full pack uses the 1-hour cache). Opus 5.5 $4 / $20,
  cache read $0.20. `scripts/chat-cost.mjs` applies the same rules.
- Analytics Engine samples at high volume; use `SUM(_sample_interval * doubleN)` for totals.
- Requests made while the chat is switched off (404) are not recorded.

Example (SQL API, last 24 hours):

```sql
SELECT index1 AS kind, SUM(_sample_interval) AS messages,
       SUM(_sample_interval * double1) AS input, SUM(_sample_interval * double2) AS cache_read,
       SUM(_sample_interval * double3) AS cache_write, SUM(_sample_interval * double4) AS output,
       SUM(_sample_interval * double5) AS gate_input, SUM(_sample_interval * double7) AS escalations
FROM kortex_chat
WHERE timestamp > NOW() - INTERVAL '1' DAY
GROUP BY kind
```
