# Chat counter Worker: setup

This Worker (`kortex-chat-counter`) does two jobs for the site chat:

1. **Counts** messages per visitor and across all visitors, so the chat can never run up a bill
   (the chat refuses to call the model without it).
2. **Emails a daily digest** to ashafiq@kortexconsulting.com at 12:00 UTC (7am US Eastern in winter):
   yesterday's chats, AI answers, saved-answer hits, refusals, hand-overs and team-button presses,
   cost (yesterday, month to date, per answer) against the monthly budget, and the top topics.
   Only per-day totals are kept, for 90 days. No message text, no IP addresses.

The site does not run until this Worker exists, because the site's own config binds to it.
Order: **A, then B, then C.** Nothing here needs the command line.

## A. Create the Worker from the repo (once)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Pick GitHub, repository **ashafiqkortex/kortex**.
3. Project name: **kortex-chat-counter** (must be exactly this; the site binds to it by name).
4. **Advanced settings** → **Root directory**: `workers/chat-counter`.
5. Build command: leave empty. Deploy command: `npx wrangler deploy`.
6. Production branch: `main`. Save and deploy.
   The first deploy creates the counter (Durable Object) and the daily schedule. Both come from
   `workers/chat-counter/wrangler.jsonc`; nothing to set by hand.
7. Check: **Workers & Pages → kortex-chat-counter → Settings → Trigger events** shows the cron
   `0 12 * * *`.

## B. Add the email key to this Worker (once)

1. **Workers & Pages → kortex-chat-counter → Settings → Variables and Secrets → Add**.
2. Type **Secret**, name `RESEND_API_KEY`, value: the same Resend key the site's contact form uses
   (Resend dashboard → API Keys; or create a new one with "Sending access" for kortexconsulting.com).
3. Deploy.

Without this key the digest is built each day but not sent; the Worker's logs then show
`{"evt":"chat_digest","ok":false,"reason":"no RESEND_API_KEY"}`.

Plain settings, already in `wrangler.jsonc` (change them there and push):

| Setting | Default | What it does |
|---|---|---|
| `DIGEST_TO` | ashafiq@kortexconsulting.com | Who gets the digest |
| `MONTHLY_BUDGET_USD` | 20 | The budget the digest measures against; it warns first thing when the month is on track to pass it |

The sender is `Kortex <hello@kortexconsulting.com>`, the same as the contact form (once kortexconsulting.com is verified in Resend; see step 1 of strategy/2026-12-reposition/live-ready/OWNER_STEPS.md)
. To change it, add a plain variable `DIGEST_FROM`.

## C. Connect the site to the Worker

In the repo's top-level `wrangler.jsonc`, remove the `//` from these five lines (search for
`CHAT_COUNTER`), then push:

```jsonc
"durable_objects": {
	"bindings": [
		{ "name": "CHAT_COUNTER", "class_name": "ChatCounter", "script_name": "kortex-chat-counter" }
	]
},
```

That one binding carries both the counting and the digest events. The chat itself stays off until
`CHAT_ENABLED` is `"on"` in the same file and the site has its `ANTHROPIC_API_KEY` secret.

## Checking it works

- **The day after** the chat is on, the digest arrives around 12:00 UTC. A day with no chats sends
  one line: "No chats yesterday".
- **A failed send** shows as an error under **kortex-chat-counter → Logs** (and the cron run is
  marked failed), with Resend's reason.
- **Preview without sending** (optional): add a Secret `DIGEST_PREVIEW_TOKEN` (any long random
  text) to this Worker. The Worker has no public address, so turn one on for the check:
  **kortex-chat-counter → Settings → Domains & Routes → workers.dev → Enable**, then
  `curl -H "Authorization: Bearer <token>" "https://kortex-chat-counter.<your-subdomain>.workers.dev/digest-preview?day=2026-12-04"`
  (add `&format=text` for the plain-text version), then **Disable** it again (the next deploy also
  turns it off, from `wrangler.jsonc`). Without the secret, or with a wrong token, the path answers 404.
- **Locally, no account needed**: `node scripts/chat-digest-unit.mjs` (totals, cost math, 90-day
  clean-up, the three email shapes) and `node scripts/chat-counter-miniflare.mjs` (the real Worker in
  Miniflare, with the Resend call caught locally).

## Prices

Cost is token counts × list prices, in `aggregate.js` `PRICES` with the date they were checked
(Haiku 5.5: $0.10 in, $0.50 out per million tokens; cache read 0.1×, cache write 1.25× for 5
minutes or 2× for 1 hour). When prices change, update that constant and its date.

## Undo

- Stop the email only: delete the `triggers` block in `workers/chat-counter/wrangler.jsonc` and push.
- Remove everything: comment the binding in the top-level `wrangler.jsonc` again (the chat then hands
  every question to the team), push, then delete the `kortex-chat-counter` Worker in the dashboard.
