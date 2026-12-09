# Ads: a starter plan (Google Search first, Meta later)

A plan to start from, not a running campaign. Budget is your choice; nothing here assumes a figure, and no cost-per-click
is quoted because none has been measured for us. Read real ones in Google Ads > Tools > Keyword Planner before setting a
budget. Rule of thumb from Google's own guidance: a daily budget of at least 10 times your expected cost per click per
campaign, or the campaign cannot learn.

**What counts as a result:** `generate_lead` (a form sent), imported from GA4 as the **Primary** conversion.
`book_call_booking` and `phone_click` imported as **Secondary** (reported, not optimized toward) until there are enough of
them. Auto-tagging on; no UTM tags on Google ads (Google's own tagging is more accurate).

**Landing on /v1 while it is out of search:** fine. Google's ads checker (AdsBot) ignores the general `Disallow` in
robots.txt and noindex does not affect ads.

## Account-wide settings

- Networks: **Search only.** Untick Search Partners and Display (they bring cheaper, weaker clicks).
- Locations: your choice (start where you can meet a client: the DC metro, or the states you serve). Location option:
  **"Presence: people in or regularly in your included locations"**, not "interest".
- Language English. Ad rotation: optimize.
- Bidding: start on **Maximize clicks with a maximum CPC limit** (set from Keyword Planner's top-of-page high bid). After
  about 30 `generate_lead` conversions in 30 days, switch to **Maximize conversions**, and later a target cost per lead.
- Assets (account level):
  - Sitelinks: "AI + Automation Fit Check" > /v1/fit-check · "Straight Talk call" > Cal.com link (or /v1/contact) ·
    "Hot & Cold story" > /v1/case-studies/hot-and-cold · "Security and data" > /v1/security · "Free calculators" > /v1/tools
  - Callouts: "You own the code" · "No per-seat fees" · "Free 30-minute call" · "Built on your real data" · "One project fee"
  - Structured snippet, header Services: Workflow automation · AI agents · Systems integration · Document search · Approvals
  - Call asset: (301) 889-8546, only during your hours.

## Campaign 1: Contractors (the Phase 1 wedge)

### Ad group 1a: Custom field-service software · final URL `https://kortexconsulting.com/custom-field-service-software`

Keywords (phrase match "…" and exact match […]):
"custom field service software" · "field service software for hvac" · "hvac business software" ·
"mechanical contractor software" · "plumbing business software" · "electrical contractor software" ·
"contractor job ticket app" · "union payroll software for contractors" · [custom software for contractors]

**Responsive search ad 1: custom software for contractors**

| Headline | Count |
|---|---|
| Field Service Software for You | <!--k:n:30-->30/30 OK |
| Built Around Your Crew | <!--k:n:30-->22/30 OK |
| Each Job Typed Once | <!--k:n:30-->19/30 OK |
| Tickets, Payroll and the Books | <!--k:n:30-->30/30 OK |
| Union Wage Class Set at Entry | <!--k:n:30-->29/30 OK |
| Two-Way QuickBooks Sync | <!--k:n:30-->23/30 OK |
| You Own the Code and the Data | <!--k:n:30-->29/30 OK |
| No Per-Seat Fees | <!--k:n:30-->16/30 OK |
| One Project Fee | <!--k:n:30-->15/30 OK |
| Built and Tested on Your Jobs | <!--k:n:30-->29/30 OK |
| Free 30-Minute Straight Talk | <!--k:n:30-->28/30 OK |
| Talk to the Person Who Builds | <!--k:n:30-->29/30 OK |
| Kortex Consulting | <!--k:n:30-->17/30 OK |

| Description | Count |
|---|---|
| One system for field tickets, union payroll and the books, built around how crews work. | <!--k:n:90-->87/90 OK |
| A union mechanical contractor went from spreadsheets to each job typed once. | <!--k:n:90-->76/90 OK |
| The code and data are yours in writing. One project fee, no per-seat rent. | <!--k:n:90-->74/90 OK |
| Book a free 30-minute call. Leave with the one fix worth doing first. | <!--k:n:90-->69/90 OK |

Display path: `kortexconsulting.com/` + `contractors` / `field-service` (15 characters each, both fit).

### Ad group 1b: Missed calls · final URL `https://kortexconsulting.com/tools/missed-calls`

Keywords: "hvac answering service" · "plumbing answering service" · "after hours answering for contractors" ·
"contractor answering service" · "missed calls cost" · "missed call calculator"

**Responsive search ad 2: the missed-calls calculator**

| Headline | Count |
|---|---|
| What Missed Calls Cost You | <!--k:n:30-->26/30 OK |
| Free Missed-Call Calculator | <!--k:n:30-->27/30 OK |
| Five Estimates, All Yours | <!--k:n:30-->25/30 OK |
| No Signup Needed | <!--k:n:30-->16/30 OK |
| See Your Yearly Number | <!--k:n:30-->22/30 OK |
| Know Before You Buy a Fix | <!--k:n:30-->25/30 OK |
| Answering Service or Not? | <!--k:n:30-->25/30 OK |
| Runs in Your Browser | <!--k:n:30-->20/30 OK |
| For Contractors Who Miss Calls | <!--k:n:30-->30/30 OK |
| Free 30-Minute Straight Talk | <!--k:n:30-->28/30 OK |
| Kortex Consulting | <!--k:n:30-->17/30 OK |

| Description | Count |
|---|---|
| Five estimates, all yours. See what the unanswered phone costs you in a year. | <!--k:n:90-->77/90 OK |
| Arithmetic on your own numbers, not a market statistic. It runs in your browser. | <!--k:n:90-->80/90 OK |
| It also tells you honestly when fixing it would not pay. | <!--k:n:90-->56/90 OK |
| Got your number? Bring it to a free 30-minute Straight Talk call. | <!--k:n:90-->65/90 OK |

Display path: `tools` / `missed-calls`.

### Campaign 1 negatives
free software · free trial · login · sign in · app download · apk · jobs · job · careers · salary · hiring · course ·
training · certification · template · tutorial · reddit · youtube · "how to see missed calls" · iphone · android ·
voicemail setup · call log · spam calls · and the brand names of the field-service software products you know of
(people searching a product's name want that product's login or pricing).

## Campaign 2: Custom AI + Automation (general)

### Ad group 2a: AI + Automation consulting · final URL `https://kortexconsulting.com/`
Keywords: "ai automation consultant" · "ai consulting company" · "ai consulting for small business" ·
"business process automation consultant" · "workflow automation consultant" · "custom ai development" ·
"ai agent development company" · [ai implementation consultant]

### Ad group 2b: Local · final URL `https://kortexconsulting.com/ai-consultant-washington-dc`
Keywords: "ai consultant washington dc" · "ai consulting dc" · "ai consultant maryland" · "ai consultant bethesda" ·
"ai consultant northern virginia". If Campaign 2 targets wider than the DC metro, move this ad group into its own
campaign targeted to the DC metro only.

**Responsive search ad 3: custom AI + Automation**

| Headline | Count |
|---|---|
| AI + Automation, Built for You | <!--k:n:30-->30/30 OK |
| AI That Knows Your Business | <!--k:n:30-->27/30 OK |
| Built as a Platform You Own | <!--k:n:30-->27/30 OK |
| Answers That Show Their Source | <!--k:n:30-->30/30 OK |
| Automation Where It Works | <!--k:n:30-->25/30 OK |
| AI Where It Earns Its Place | <!--k:n:30-->27/30 OK |
| Risky Steps Wait for Approval | <!--k:n:30-->29/30 OK |
| Tested on Your Real Data | <!--k:n:30-->24/30 OK |
| Free AI + Automation Fit Check | <!--k:n:30-->30/30 OK |
| Two Minutes, Eight Questions | <!--k:n:30-->28/30 OK |
| No Per-Seat Rent | <!--k:n:30-->16/30 OK |
| Small Business to Enterprise | <!--k:n:30-->28/30 OK |
| Free 30-Min Straight Talk Call | <!--k:n:30-->30/30 OK |
| Kortex Consulting | <!--k:n:30-->17/30 OK |

| Description | Count |
|---|---|
| We build custom AI + Automation platforms around your documents, systems and teams. | <!--k:n:90-->83/90 OK |
| AI answers show their source, so checking them takes seconds, not a redo. | <!--k:n:90-->73/90 OK |
| Free Fit Check: see where AI fits, where automation fits, and what to leave alone. | <!--k:n:90-->82/90 OK |
| The code and data are yours in writing. We run it only if you want us to. | <!--k:n:90-->73/90 OK |

Display path: `ai-automation` / `fit-check`. Ad group 2b uses the same ad plus the local headline below.

| Extra headline for 2b | Count |
|---|---|
| AI Consultant in Washington DC | <!--k:n:30-->30/30 OK |
| AI + Automation, Bethesda MD | <!--k:n:30-->28/30 OK |

### Campaign 2 negatives
course · courses · certification · certificate · degree · bootcamp · training · jobs · careers · salary · internship ·
chatgpt · "chat gpt" · prompt · free · open source · github · reddit · youtube · definition · "what is" · examples ·
stock · stocks · etf · invest · investing · news.

## Meta ads (later, optional)

**Recommendation: wait** until Google Search has produced its first leads and you have real posts that people engaged
with. Without the Meta pixel (see privacy below), Meta can optimize only for clicks, not for leads.

Starter shape when you do:
- Objective: **Traffic** to the Fit Check or a calculator (no pixel needed). Alternative: **Leads** with a Meta Instant
  Form (no pixel needed, but the lead's details are collected by Meta, so the privacy notice needs a row for it).
- Audience: United States (or your states), ages 28 to 65, Advantage+ audience with suggestions: small-business owners;
  construction; HVAC; plumbing; electrical. Placements: Advantage+, excluding Audience Network.
- Creative: the three post squares (`assets/post-A…`, `post-B…`, `post-C…-1080x1080.png`).
- URL parameters: `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{site_source_name}}`

| Meta primary text (125 shown before "more") | Count |
|---|---|
| Most of your business doesn't need AI. Two minutes, eight questions: see which parts do, and which to leave alone. | <!--k:n:125-->114/125 OK |
| "We were running a multimillion dollar business on spreadsheets." Now each job is typed once. Read how. | <!--k:n:125-->103/125 OK |
| What does the unanswered phone cost you? Five estimates, all yours. The calculator runs in your browser. | <!--k:n:125-->104/125 OK |

| Meta headline (about 40 shown) | Count |
|---|---|
| Free AI + Automation Fit Check | <!--k:n:40-->30/40 OK |
| Read the Hot & Cold story | <!--k:n:40-->25/40 OK |
| Free missed-call calculator | <!--k:n:40-->27/40 OK |

## Privacy: what must change if ads tags are added

Today's notice (app/v1/privacy/page.tsx) says: *"We don't sell personal information, and we don't share it for
cross-context behavioral advertising. We don't use advertising pixels on this site."* That stays true **only** while ads
are measured through GA4 import with Google signals off and no ads tag on the site.

### Option A: measurement only (recommended start)
GA4 `generate_lead` imported to Google Ads; no Google Ads tag, no remarketing, no Meta pixel; Google signals and
personalized advertising off. The sentence stays true. For transparency, replace the "What we don't do" paragraph with:

```
We don't sell personal information, and we don't share it for cross-context behavioral advertising. We don't use advertising pixels or remarketing on this site. If you arrive from one of our Google ads, Google Analytics records that the visit came from an ad and whether a form was sent, so we can tell which ads help. That measurement doesn't include your name, email or phone number.
```

…and add a row to the table: "You click one of our ads | The ad you clicked and what you did on the site (pages, form sent
or not) | To see which ads help | Google Analytics and Google Ads. No names, emails or phone numbers".

### Option B: remarketing, a Google Ads tag, or the Meta pixel
These set advertising cookies and send page visits to Google or Meta to show ads to past visitors. Under several state
privacy laws that is "sharing" for cross-context behavioral advertising, so the notice and the site both change:

Replacement heading and paragraph ("Advertising" instead of "What we don't do"):

```
We don't sell personal information. We use advertising tags from Google and Meta to measure our ads and, unless you opt out, to show our ads to people who have visited this site. These tags set cookies and send the pages you visit and actions such as sending a form to Google or Meta. Under some state laws this counts as "sharing" personal information for cross-context behavioral advertising. You can opt out at any time with the "Your privacy choices" link at the bottom of each page, and we treat a Global Privacy Control signal from your browser as an opt-out. Advertising data is kept by Google and Meta under their own policies.
```

What the site then also needs (site changes): a "Your privacy choices" link in the footer; a consent tool that blocks the
ads tags until allowed (or honors the opt-out) and passes the choice to Google with Consent Mode v2; honoring GPC. Free
open-source consent tools exist (for example CookieConsent by orestbida, MIT license, or Klaro, BSD license), so no paid
consent product is needed.

**This is your legal call.** A consent banner is not legally required for US visitors in most states, and Maryland's
2025 privacy law applies only above volume thresholds a firm our size is unlikely to meet. A banner is still recommended
once pixels are on, and required in practice if you advertise to the EU or UK. A short review by a privacy lawyer before
Option B goes live is worth it.
