# Site chat ("Ask Kortex"): every protection, in plain words

The chat answers visitors from the site's own content. Each layer below runs on the server in
`app/api/chat/route.ts` unless noted, in this order. A visitor who is stopped always gets a reply with the
team's email, phone and call-request buttons, never a dead end. Logs and the daily digest keep counts and
reasons only: no message text, no IP addresses.

| # | Layer | What it stops |
|---|---|---|
| 1 | **Switch** (`CHAT_ENABLED` "on" plus the API key) | The chat costing anything while it is meant to be off. Off, the button is not on the page and the server answers 404. |
| 2 | **Honeypot** (a hidden form field) | Simple bots that fill in every field. |
| 3 | **Input limits** (16 KB body, 600-character question, cleaned of control characters and markup) | Oversized or malformed requests, hidden characters, pasted markup. |
| 4 | **Per-visitor rate limit** (Cloudflare rate-limit binding, about 10 a minute) | One connection flooding the chat. Runs before anything costs money. |
| 5 | **Rules on every message** (pattern checks on the new question and every earlier one) | Common prompt-injection and abuse wording, without spending a model call. |
| 6 | **Signed transcript** (HMAC over earlier turns, the chat session, an expiry and the rules version) | A visitor forging or editing earlier turns, replaying a chat in another browser, or using one older than 2 hours or older than the current rules. |
| 7 | **Human check** (Cloudflare Turnstile, invisible; `lib/chat-human.ts`, `components/v1/chat-human.ts`) | Scripts and bots running up the bill. Checked once per conversation, before any answer and before the budget is counted; a pass is recorded inside the signed transcript, so later turns need no new check. No token, a refused token or the check unreachable: hand-over reply, the typed question stays in the box. On only when both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set; otherwise the chat runs without it, exactly as before. Its script loads only when the panel opens. |
| 8 | **Saved answers** (common first questions, edge cache) | Paying again for the same answer to the most asked questions. Only exact questions with no earlier turns, so nobody can plant an answer. |
| 9 | **Exact counters** (Durable Object: per visitor 10 a minute and 80 a day) | One visitor using a large share of the budget, even across data centres. |
| 10 | **All-visitors ceiling** (200 model messages an hour) | A traffic spike or attack turning into a large bill: past it, everyone gets the hand-over reply until the hour turns. Counter unreachable counts as full. |
| 11 | **Screening model** (small model labels the message; fails closed) | Injection, off-topic, abuse and spam that the rules missed. Any error or unclear label hands over. |
| 12 | **Answer rules** (system prompt; visitor text wrapped as data) | The model following instructions hidden in a question, inventing facts or prices, naming internal tools, or straying from Kortex. |
| 13 | **Output checks** (while streaming and on the exact final text) | Banned phrases, leaked instructions or markers, non-English replies, and cut-off answers reaching the screen. Any hit is replaced by the hand-over reply. |
| 14 | **Browser-side pacing** (`components/v1/chat-panel.tsx`: 2.5 s between sends, 25 per session) | Accidental double sends and very long sessions; a courtesy only, the server enforces the real limits. |
| 15 | **Daily digest** (`workers/chat-counter`) | Problems going unseen: counts by outcome, human-check results, team-button presses and cost against the monthly budget, emailed each morning. |

Outside the code: the Anthropic account's monthly spend limit is the last stop on cost.
