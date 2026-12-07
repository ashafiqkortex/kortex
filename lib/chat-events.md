# Site chat events

One event per chat message, written by `app/api/chat/route.ts` through `lib/chat-events.ts`.
It goes to one place: the `stats` instance of the chat counter Durable Object
(`workers/chat-counter`, method `record()`), which adds it to that UTC day's totals
(`workers/chat-counter/aggregate.js`). The counter Worker emails the owner a digest of those totals
every day at 12:00 UTC (`digest.js`; setup in `workers/chat-counter/SETUP.md`).

No message text, no IP address and no visitor id is ever sent or stored. Only per-day totals are
kept, for 90 days. The same event is echoed to Workers Logs as `{"evt":"site_chat",...}`, which
`scripts/chat-cost.mjs` reads.

Delivery runs in the background (`waitUntil`) and any failure is dropped, so the digest can never slow
or break a reply. Without the `CHAT_COUNTER` binding nothing is delivered (the chat is then closed anyway).

| Field | Meaning |
|---|---|
| `outcome` | `answered`, `cached`, `rule_refused:<injection\|offtopic\|abuse\|spam\|honeypot\|too_long>`, `gate_refused:<injection\|offtopic\|abuse\|spam>`, `handover:<human_check_missing\|human_check_failed\|human_check_error\|gate_error\|global_ceiling\|no_counter\|counter_error\|model_refusal\|cut_off\|replaced\|empty>`, `rate_limited:<per_minute\|per_minute_cap\|per_day>`, `error:<http status, 0 if none>`, or `click:<email\|phone\|call_request>` (a visitor pressed a team button; not a message) |
| `first` | The message came with no earlier answer: the start of a chat |
| `model` | Answer model, e.g. `claude-haiku-5-5` (absent when no answer model was called) |
| `sections` | Knowledge sections sent with the question (`retrieve` mode only; logs only, not stored) |
| `topics` | The one or two site pages that best match the question's words (BM25, no model call, every mode) |
| `mode` | Knowledge mode: `full` or `retrieve` (decides the cache-write price: 1 hour or 5 minutes) |
| `in`, `cr`, `cw`, `out` | Answer tokens: input (not from cache), cache read, cache write, output |
| `g_in`, `g_out` | Screening (gate, `claude-haiku-5-5`) input and output tokens |
| `escalate` | The team buttons were shown with this reply |
| `hv` | Human check (Turnstile) made on this message: `verified`, `failed` (refused, or siteverify unreachable) or `missing` (no token). Absent when no check was made (check off, or the conversation already passed it). Counted per day under `human` |
| `ms`, `turns` | Milliseconds to reply; conversation turns sent to the model (logs only, not stored) |

What a day's totals hold (`aggregate.js` `emptyDay`): messages, chats started, counts by outcome kind
and full outcome, team buttons shown by outcome, button presses, topic counts, and token sums per model.
Cost is computed from the token sums at the prices in `aggregate.js` `PRICES` (with the date they were
checked). Requests made while the chat is switched off (404) are not recorded.
