# Cal.com: the "Straight Talk call" booking page

Decided 4 Dec 2026 (LEAD_FLOW.md): Cal.com, because it reads your Google, Outlook and iCloud calendars together for
availability, is open source, and the free plan covers one person. Reverse by naming another tool.

## Set-up click-path (about 15 minutes)

1. cal.com > Sign up with hello@kortexconsulting.com (or your Google account). Username: `kortex` (fallback `kortexconsulting`).
2. **Settings > Calendars > Add calendar:** connect every calendar that holds your time (Google ones for your other
   businesses, the Microsoft 365 one for Kortex, iCloud if used). Under "Add to calendar", choose the **Kortex Microsoft 365
   calendar**, so bookings land where Kortex mail lives.
3. **Apps > Microsoft Teams** (install, sign in with the Kortex work account), so calls get a Teams link automatically.
4. **Availability:** create a schedule "Kortex calls". Placeholder to replace with your real hours:
   Mon to Fri, 10:00 AM to 4:00 PM, America/New_York.
5. **Event types > New:** fill it from the spec below.
6. Copy the link (`https://cal.com/kortex/straight-talk`), book a test call yourself from a phone, cancel it, then do the
   site step at the bottom.

## Event type spec

| Setting | Value | Why |
|---|---|---|
| Title | Straight Talk call | The offer's name on the site; no other offer names (MESSAGING_BRIEF §4) |
| URL | /straight-talk | Short, readable when spoken |
| Duration | 30 minutes | The site promises 30 |
| Location (booker picks one) | 1. Microsoft Teams (link created automatically) · 2. Phone call: we call you (Cal.com "Attendee phone number") | Many contractors prefer a phone call from the truck |
| Before-event buffer | 10 min | Time to read their answers and look at their website (LEAD_FLOW step 5) |
| After-event buffer | 15 min | Write the summary while it is fresh (LEAD_FLOW step 7) |
| Minimum notice | 4 hours | No surprise call in 20 minutes |
| Booking window | 30 days rolling | |
| Slot interval | 30 min | |
| Limit per day | 3 (your call) | Keeps room for build work |
| Requires confirmation | Off | Booking is instant; one step fewer |
| Hide notes in calendar | Off | You want the challenge in the invite |
| Time zone | Show in the booker's own time zone (default) | |
| Redirect on booking | Off for now. Optional later: a thank-you page on the site that records a "booked" event (a site change) | Today a booking on Cal.com is invisible to GA4; the click on the button is counted (`book_call_click`) |

Description (shown on the booking page):

```
A free 30-minute call with the person who would build it. Tell us what's slowing the business down; we listen first. You leave with the one fix worth doing first, whether that's automation, AI or nothing at all, and whether or not you work with us. No slides, no pitch.
```
<!--k:c:1000-->Characters: 269/1000 OK

## Booking questions (Event type > Advanced > Booking questions)

They match the site's contact form, so an enquiry looks the same whichever way it arrives. Hide Cal.com's default
"Additional notes" field (the challenge question replaces it).

| # | Label | Type | Required | Options / placeholder |
|---|---|---|---|---|
| 1 | Your name | Name (default) | Yes | |
| 2 | Email | Email (default) | Yes | |
| 3 | Company | Short text | No | |
| 4 | Phone | Phone | Yes if "Phone call" is chosen (Cal.com enforces this itself) | |
| 5 | How big is your business? | Select | No | Small business: up to about 50 people · Mid-market: about 50 to 500 people · Enterprise: 500+ people · Not sure (same three sizes as the Fit Check) |
| 6 | What's your toughest business challenge? | Long text | Yes | A sentence is plenty. A number you can't trust, information buried in documents, a process that stalls, AI tools that don't add up. |
| 7 | How did you hear about us? | Select | No | LinkedIn · Google search · Referral · Instagram or Facebook · X · Other |

Question 7 is the only way to know which channel produced a booking until the site records bookings itself.

## Emails

Cal.com always sends its standard confirmation, with the calendar invite, the call link and reschedule/cancel links.
The text below is for **Workflows** (left menu > Workflows), which send your own wording. If Workflows is not available on
your plan, skip it: the standard email plus the calendar invite's own reminder still covers the basics.

Insert the bracketed items with the editor's variable picker; Cal.com's exact variable names may read slightly differently.

**Workflow 1: When event is booked > send email to attendee**
Subject: `Your Straight Talk call is booked`

```
Hi {ATTENDEE_FIRST_NAME},

Thanks for booking. Your 30-minute Straight Talk call is on {EVENT_DATE} at {EVENT_TIME} ({TIMEZONE}).

Where: {LOCATION}

Before the call, nothing to prepare. If you want to get more from the 30 minutes, think of one piece of work that eats more time than it should, and roughly how often it happens. The free Fit Check takes two minutes if you'd like a head start: https://kortexconsulting.com/fit-check?utm_source=cal&utm_medium=email&utm_campaign=booking_confirmation

On the call we listen first. You leave with the one fix worth doing first, whether or not you work with us.

Need a different time? {RESCHEDULE_URL}

Kortex
hello@kortexconsulting.com · (301) 889-8546
```

**Workflow 2: 24 hours before event > send email to attendee**
Subject: `Tomorrow: your Straight Talk call`

```
Hi {ATTENDEE_FIRST_NAME},

A reminder that we're talking tomorrow, {EVENT_DATE} at {EVENT_TIME} ({TIMEZONE}). {LOCATION}

If the time no longer works, pick another here: {RESCHEDULE_URL}

Kortex
```

**Workflow 3: 1 hour before event > send email to attendee** (add SMS too if offered and the booker gave a phone)

```
We're on in an hour: {EVENT_TIME}. {LOCATION} Talk soon. Kortex, (301) 889-8546
```

**Workflow 4: When event ends > send email to host (you)**
Subject: `Send the call summary today: {ATTENDEE_NAME}`

```
The Straight Talk call with {ATTENDEE_NAME} has ended. Their challenge: {RESPONSES}. Draft the summary and the one-fix roadmap today (LEAD_FLOW step 7); nothing goes out without your approval.
```

## Privacy notice: add one row (site change, app/v1/privacy/page.tsx, ROWS)

Booking data now goes to Cal.com, which the notice does not mention yet. Row to add:

| When | What | Why | Where it goes |
|---|---|---|---|
| You book a Straight Talk call | Name, email, the time you pick, and your answers (company, size, phone if you want a call, your challenge) | To hold the call and prepare for it | Our scheduling provider (Cal.com) and our business calendar |

## The site, once the link works

**1. One setting, no code (do it today):** Cloudflare dashboard > Workers & Pages > `kortex` > Settings > Variables and
Secrets > Add > Type **Secret** > Name `BOOKING_URL` > Value `https://cal.com/kortex/straight-talk` > Save and deploy.
From the next enquiry on, the visitor's confirmation email says "book a 30-minute Straight Talk call here: <link>"
instead of "we'll reply with a few times" (app/api/contact/route.ts reads it). Secret rather than Text because the site
deploys from code with no `vars` and no `keep_vars` in wrangler.jsonc, so a deploy drops plain-text dashboard variables.
(This also needs the email-sending key RESEND_API_KEY set, still open from LEAD_FLOW.md 4 Dec, or no confirmation is sent at all.)

**2. Buttons say "Book" and go straight to Cal.com (a code change for the site session):** today every
"Request a Straight Talk call" button opens /v1/contact. Recommended shape: one shared constant for the link and label
(so the link lives in one place, not 49), buttons read **"Book a Straight Talk call"**, and /v1/contact stays as the
fallback for people who would rather write. The click tracker already counts cal.com clicks as
`book_call_click` with target `booking` (components/v1/click-tracker.tsx), so measurement needs no change.

Files carrying the label today (49 by exact text, plus the contact form, which shows it in capitals):
components/v1/site-header.tsx · components/v1/home-v2.tsx · components/v1/home-v2-links.tsx · components/v1/industry-page.tsx ·
components/v1/solution-area.tsx · components/v1/work-panel.tsx · components/v1/chat-panel.tsx · components/v1/contact-form.tsx (form heading and
"we reply with times" text) · lib/chat-knowledge.ts ·
app/v1/about/page.tsx · app/v1/about/workflow-review-form.tsx · app/v1/ai-agent-development/page.tsx ·
app/v1/ai-agent-development/workflow-review-form.tsx · app/v1/ai-agents-for-business/page.tsx ·
app/v1/ai-agents-for-business/workflow-review-form.tsx · app/v1/ai-consultant-washington-dc/page.tsx ·
app/v1/ai-consultant-washington-dc/workflow-review-form.tsx · app/v1/ai-customer-service/page.tsx ·
app/v1/ai-customer-service/customer-service-audit-form.tsx · app/v1/ai-employee/page.tsx ·
app/v1/ai-employee/bottleneck-review-form.tsx · app/v1/ai-receptionist/page.tsx · app/v1/ai-sdr/page.tsx ·
app/v1/ai-sdr/follow-up-audit-form.tsx · app/v1/answer-engine-optimization/page.tsx · app/v1/best-answering-service/page.tsx ·
app/v1/best-answering-service/missed-call-review-form.tsx · app/v1/blog/[slug]/page.tsx ·
app/v1/builders-and-general-contractors/page.tsx · app/v1/builders-and-general-contractors/workflow-session-form.tsx ·
app/v1/case-studies/hot-and-cold/page.tsx · app/v1/certified-payroll/page.tsx · app/v1/construction-contractors/page.tsx ·
app/v1/custom-construction-software/page.tsx · app/v1/custom-construction-software/fit-review-form.tsx ·
app/v1/custom-field-service-software/page.tsx · app/v1/custom-field-service-software/fit-review-form.tsx ·
app/v1/electrical-contractor-software/page.tsx · app/v1/how-we-work/page.tsx · app/v1/hvac-operations-software/page.tsx ·
app/v1/mep-contractors/page.tsx · app/v1/plumbing-software/page.tsx · app/v1/privacy/page.tsx · app/v1/process/page.tsx ·
app/v1/security/page.tsx · app/v1/solutions/page.tsx · app/v1/soon/[...path]/page.tsx · app/v1/tools/missed-calls/page.tsx ·
app/v1/tools/rent-vs-own/page.tsx · app/v1/work/page.tsx

(The page forms still post to /api/contact; on those, "Request" stays accurate, and only the follow-up text changes.)
