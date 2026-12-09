# Kortex launch kit: accounts, in the order to do them (5 Dec 2026)

Everything here is ready to paste or upload. Character counts are computed by `source/count.py`, not typed.
Platform limits are the published limits as of late 2026; if a field's own counter on screen disagrees, the screen wins.
Image files are in `assets/`. Links with tracking tags are in `UTM_LINKS.md`. Nothing in this kit created an account,
signed in anywhere or posted anything.

**Facts used on every profile (keep them identical everywhere; Google matches them):**

| Field | Value |
|---|---|
| Business name | Kortex Consulting (short form "Kortex" where a display name is wanted) |
| Website | https://kortexconsulting.com (the repositioned site is live at the root since 6 Dec 2026) |
| Email | hello@kortexconsulting.com |
| Phone | (301) 889-8546 |
| Address | 6604 Millwood Rd, Bethesda, MD 20817 (already public in the site footer and privacy notice) |
| One line | Custom AI + Automation platforms, built around your business and owned by you. |
| Frame | Automation where it works. AI where it earns its place. You where it matters. |
| Free offers | AI + Automation Fit Check (/fit-check) · Straight Talk call (30 min) |

**Handles to try, in order** (claim the same one everywhere if you can):

| Platform | 1st choice | Fallbacks | Rule |
|---|---|---|---|
| LinkedIn page URL | kortexconsulting | kortex-consulting | Must match the site footer link `linkedin.com/company/kortexconsulting`; if you get a different one, tell the site session so the footer changes |
| X | @kortexconsult | @kortexhq, @kortex_consult | X handles max 15 characters, so "kortexconsulting" (16) does not fit |
| Instagram | @kortexconsulting | @kortex.consulting, @kortexhq | 30 max |
| Facebook page | @kortexconsulting | @kortex.consulting | |
| Cal.com | kortex | kortexconsulting | Gives cal.com/kortex/straight-talk |

**Order and why:** Google Business Profile, Analytics and Search Console first (they measure everything after them),
then the calendar (every profile links to it), then social, then ads (ads need the measurement and the calendar).

| # | Step | Time | Section |
|---|---|---|---|
| 1 | Google Business Profile check | 5 min | [1](#1-google-business-profile-check-first) |
| 2 | GA4 settings | 10 min | [2](#2-google-analytics-4-already-on-the-site) and `GA4_SEARCH_CONSOLE.md` |
| 3 | Search Console + Bing | 10 min | [3](#3-search-console) |
| 4 | Cal.com booking page + site link | 15 min | [4](#4-calcom-straight-talk-call) and `CALENDAR.md` |
| 5 | LinkedIn company page | 10 min | [5](#5-linkedin-company-page) |
| 6 | LinkedIn personal profile | 5 min | [6](#6-linkedin-personal-profile-optional) |
| 7 | X | 5 min | [7](#7-x) |
| 8 | Meta business portfolio + Facebook page | 10 min | [8](#8-meta-business-portfolio-and-facebook-page) |
| 9 | Instagram (linked to Meta) | 5 min | [9](#9-instagram) |
| 10 | WhatsApp Business (same number as the site button) | 10 min | [10](#10-whatsapp-business) |
| 11 | Google Ads (account + conversions; campaigns when ready) | 20 min | [11](#11-google-ads) and `ADS_PLAN.md` |
| 12 | Meta ads (later, optional) | - | `ADS_PLAN.md` |

---

## 1. Google Business Profile (check first)

**Why:** it is what shows on Google Maps and on the right of a "Kortex Consulting" search, and the site footer already
links to it. The footer code says the name, address and phone must match the profile character for character.

**Check (business.google.com, signed in as the profile owner):**
- Name exactly `Kortex Consulting`. Phone `(301) 889-8546`. Website (with tag):
  `https://kortexconsulting.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing`
- Address: Google's rule is to show the address only if clients are met there. If 6604 Millwood Rd is not where you meet
  clients, choose **Edit profile > Location > Business location: hide**, and set a **service area** (Washington DC;
  Montgomery County, MD; Fairfax County, VA; Arlington County, VA). Keep it in the profile either way so it stays verified.
  This is your call; the footer can keep showing the address.
- Primary category: `Business management consultant`. Additional: `Software company`, `Computer consultant`.
  Pick the closest Google offers when you type; all three exist in Google's list today.
- **Appointment link** (Edit profile > Contact): the Cal.com link from step 4.
- Hours: your call (suggest Mon to Fri, 9 AM to 5 PM ET).
- Logo: `assets/google-business-logo-720.png`. Cover photo: a **real** photo (you at work, or a client site with
  permission). Google penalizes text-heavy graphics as covers, and our rule is no generated images, so no file is supplied.

Description (no links or prices allowed in this field):

```
Kortex Consulting builds custom AI + Automation platforms around a company's own documents, systems and teams, for small businesses through enterprise. Automation where it works, AI where it earns its place, and people where it matters. AI answers show their source, so checking them takes seconds. Steps that move money or are hard to undo wait for the person your rules name, and actions are logged. Each system is built and tested on your real data, and the code and data are yours in writing. One project fee, no per-seat rent, and support only if you want it. Start with the free AI + Automation Fit Check or a free 30-minute Straight Talk call with the person who would build it.
```
<!--k:c:750-->Characters: 685/750 OK

Services (Edit profile > Services, one per line): AI + Automation platforms · Workflow automation · AI agents ·
Document search with sources · Systems integration · Approvals and audit trails · Contractor field-ticket and payroll systems.

**5-minute checklist**
- [ ] Name, phone, website (tagged) match the table above
- [ ] Address shown or hidden + service area set (your call)
- [ ] Categories set; appointment link added after step 4
- [ ] Logo uploaded; real cover photo queued
- [ ] Description pasted

---

## 2. Google Analytics 4 (already on the site)

The tag `G-M04H6KFB8Q` is live on every page. Two settings matter today and take five minutes; the rest is in
`GA4_SEARCH_CONSOLE.md`.
1. **Data retention to 14 months.** The default is 2 months, and the privacy notice promises 14.
   Admin > Data collection and modification > Data retention > Event data retention: 14 months > Save.
2. **Mark `generate_lead` as a key event** (the site's form sends). Admin > Data display > Key events > New key event >
   `generate_lead` > Save.

Full list (key events, internal traffic filter, Google signals, custom dimensions): `GA4_SEARCH_CONSOLE.md`.

---

## 3. Search Console

Domain property `kortexconsulting.com`, verified by a DNS TXT record in Cloudflare, then submit
`https://kortexconsulting.com/sitemap.xml`. Steps: `GA4_SEARCH_CONSOLE.md`. Note: `/v1` is out of search on purpose today
(`noindex` and blocked in robots.txt). Opening it to search is your call and a site change, not an account setting.

---

## 4. Cal.com: Straight Talk call

Spec, booking questions and email text: `CALENDAR.md`. Then the one site setting: in Cloudflare, Workers & Pages > kortex >
Settings > Variables and Secrets > Add > **Secret** `BOOKING_URL` = your Cal.com link. From then on, every confirmation
email the site sends includes "book a 30-minute Straight Talk call here". Use **Secret**, not Text: the site deploys from
code, and a deploy removes plain-text dashboard variables that are not in the code's config; secrets survive.

---

## 5. LinkedIn company page

**Why:** the first place a B2B buyer checks whether you are real, and the site footer already links to it.

**Click-path:** linkedin.com/company/setup/new > Company. Then Admin tools > Edit page for the rest.

| Field | Value |
|---|---|
| Name | Kortex Consulting |
| LinkedIn public URL | linkedin.com/company/**kortexconsulting** (must match the site footer) |
| Website | `https://kortexconsulting.com/?utm_source=linkedin&utm_medium=social&utm_campaign=profile&utm_content=company_page` |
| Industry | Business Consulting and Services (alternative: IT Services and IT Consulting) |
| Organization size | 2-10 employees (your call) |
| Organization type | Privately held |
| Logo | `assets/linkedin-company-logo-400.png` (400 x 400) |
| Cover | `assets/linkedin-company-cover-1128x191.png` (1128 x 191). Words sit right of center, clear of the logo overlap at lower left |
| Location | 6604 Millwood Rd, Bethesda, MD 20817 (or city only) |
| Phone | (301) 889-8546 |
| Custom button | "Contact us" > the Cal.com link (until it exists: https://kortexconsulting.com/contact) |
| Founded | leave blank unless you want to set it |

Tagline:

```
Custom AI + Automation platforms, built around your business and owned by you.
```
<!--k:c:120-->Characters: 78/120 OK

Overview ("About"):

```
Kortex builds custom AI + Automation platforms around a company's own documents, systems and teams, for small businesses, mid-market companies and enterprises.

Automation where it works. AI where it earns its place. You where it matters. Plain automation is often the right answer, and we say so.

What that looks like in practice:
• AI answers show their source, so checking them takes seconds, not a redo.
• It works inside the tools your people already use.
• Steps that move money, change records or are hard to undo wait for the person your rules name, and actions are logged.
• It is built and tested on your real data and edge cases, not a demo.
• A measured baseline comes first, so you can see what it changed.

The code and data are yours, in writing. One project fee, no per-seat rent. We keep it running only if you want us to.

Two free ways to start:
• AI + Automation Fit Check: two minutes, eight questions, your result on screen.
• Straight Talk call: 30 minutes with the person who would build it. Leave with the one fix worth doing first, whether or not you hire us.

Bethesda, MD · hello@kortexconsulting.com · (301) 889-8546
```
<!--k:c:2000-->Characters: 1146/2000 OK

Specialties (LinkedIn allows 20; add one at a time): AI + Automation · Workflow automation · AI agents ·
Document search with sources · Systems integration · QuickBooks integration · Approvals and audit trails ·
Field service operations · Contractors · Certified payroll · AI governance · Custom software.

**5-minute checklist**
- [ ] URL is `kortexconsulting` (or tell the site session the new one)
- [ ] Logo, cover, tagline, overview, website (tagged)
- [ ] Custom button to Cal.com
- [ ] First post: post 1 from `SOCIAL_POSTS.md`

---

## 6. LinkedIn personal profile (optional)

Only you know your history, so this is a frame with blanks, not a biography. Nothing about you is invented here.

| Field | Value |
|---|---|
| Banner | `assets/linkedin-personal-banner-1584x396.png` (1584 x 396; words sit right, clear of your photo) |
| Experience | Add "Kortex Consulting" as a position; LinkedIn then links your profile to the page |
| Website / Featured | Featured > Link: `https://kortexconsulting.com/?utm_source=linkedin&utm_medium=social&utm_campaign=profile&utm_content=founder_profile` |
| Contact info | hello@kortexconsulting.com |

Headline (replace "Founder" if your title differs):

```
Founder, Kortex Consulting | Custom AI + Automation platforms, built around your business and owned by you | Bethesda, MD
```
<!--k:c:220-->Characters: 121/220 OK

About (first person; fill the bracket or delete that line):

```
I build custom AI + Automation platforms for businesses that have tried the off-the-shelf route and found it doesn't fit how they work.

[One or two lines of your own background, in your words.]

How I work: automation where it works, AI where it earns its place, and people where it matters. AI answers show their source. Risky steps wait for a person's approval. Everything is built and tested on the client's real data, and the client owns the code and data.

If you're weighing where AI fits in your business, the free 30-minute Straight Talk call is with me, the person who would build it. You leave with the one fix worth doing first, whether or not we work together.
```
<!--k:c:2600-->Characters: 673/2600 OK

---

## 7. X

**Click-path:** x.com > Sign up (use hello@kortexconsulting.com) > Profile > Edit profile.

| Field | Value |
|---|---|
| Handle | @kortexconsult (fallbacks in the table at the top) |
| Avatar | `assets/x-avatar-400.png` (shows as a circle; the mark stays inside it) |
| Header | `assets/x-header-1500x500.png` (words kept inside the middle band; some screens crop top and bottom) |
| Location | Bethesda, MD |
| Website | `https://kortexconsulting.com/?utm_source=x&utm_medium=social&utm_campaign=profile` |

Name:

```
Kortex Consulting
```
<!--k:c:50-->Characters: 17/50 OK

Bio:

```
Custom AI + Automation platforms, built around your business and owned by you. Automation where it works. AI where it earns its place.
```
<!--k:c:160-->Characters: 134/160 OK

**Checklist:** handle claimed · avatar + header · bio · tagged website · post 1 posted and pinned. Paid verification
(the checkmark) costs money and is not needed to start; your call.

---

## 8. Meta business portfolio and Facebook page

**Why:** one place (Meta Business Suite) that owns the Facebook page, Instagram and WhatsApp Business, so none of them
hangs off a personal account. Do this before Instagram and WhatsApp.

**Click-path:** business.facebook.com > Create a business portfolio > Business name `Kortex Consulting`, your name,
business email hello@kortexconsulting.com. Then Settings > Accounts > Pages > Add > Create a new Facebook Page.

| Field | Value |
|---|---|
| Page name | Kortex Consulting |
| Username | @kortexconsulting |
| Categories | Business Consultant; Software Company (type and pick; up to three) |
| Profile picture | `assets/whatsapp-facebook-avatar-640.png` (shown as a circle) |
| Cover | `assets/facebook-cover-1640x624.png`. Phones crop the sides; all words sit inside the central safe area (see `assets/safe-area-guides/`) |
| Contact | hello@kortexconsulting.com · (301) 889-8546 · website tagged: `https://kortexconsulting.com/?utm_source=facebook&utm_medium=social&utm_campaign=profile` |
| Address | Show or hide, matching your Google Business Profile choice |
| Action button | "Book now" (or "Contact us") > the Cal.com link |
| Hours | Same as Google |

Bio (the short "Intro"):

```
Custom AI + Automation platforms, built around your business and owned by you.
```
<!--k:c:101-->Characters: 78/101 OK

**Checklist:** portfolio created with the business email · page created inside it (not from a personal profile) ·
pictures, bio, contact, button · add a second admin you trust (Settings > People) so a lost login cannot lock you out.

---

## 9. Instagram

**Click-path:** create the account in the Instagram app with hello@kortexconsulting.com > Settings > Account type and
tools > Switch to professional account > Business. Then in Meta Business Suite: Settings > Accounts > Instagram accounts >
Connect.

| Field | Value |
|---|---|
| Username | @kortexconsulting |
| Profile picture | `assets/instagram-avatar-320.png` (320 x 320, circle-safe) |
| Category | Business Consultant |
| Contact buttons | Email + Call |
| Links (up to 5) | 1. Fit Check: `https://kortexconsulting.com/fit-check?utm_source=instagram&utm_medium=social&utm_campaign=profile` · 2. Straight Talk call: Cal.com link · 3. Home: `https://kortexconsulting.com/?utm_source=instagram&utm_medium=social&utm_campaign=profile` |

Name (searchable, shown under the picture):

```
Kortex | AI + Automation
```
<!--k:c:30-->Characters: 24/30 OK

Bio:

```
Custom AI + Automation platforms, built around your business and owned by you.
Free 2-minute Fit Check below.
```
<!--k:c:150-->Characters: 109/150 OK

**Checklist:** professional account · linked to the Meta portfolio · picture, name, bio, links · first three posts
(posts 1, 3, 4 squares) so the grid is not empty.

---

## 10. WhatsApp Business

**Why:** the site already shows a "Chat on WhatsApp" button on every page that opens a chat with **(301) 889-8546**.
Whatever is on that number today is what visitors reach.

**Before you start (your call):** if (301) 889-8546 runs your personal WhatsApp, the WhatsApp Business app can take over
the number and keep the chats, but then it is the business account on that phone. If the number is a landline or office
line, WhatsApp Business verifies it by a voice call. If you would rather keep personal WhatsApp on it, give the site a
different number for the button (a one-line site change).

**Click-path:** install WhatsApp Business > verify (301) 889-8546 > Business tools > Business profile. Then in Meta
Business Suite: Settings > Accounts > WhatsApp accounts > Add, to link it to the portfolio.

| Field | Value |
|---|---|
| Name | Kortex Consulting |
| Category | Professional Services |
| Photo | `assets/whatsapp-facebook-avatar-640.png` |
| Address / email / website | as at the top; website `https://kortexconsulting.com/?utm_source=whatsapp&utm_medium=social&utm_campaign=profile` |
| Hours | Same as Google |
| Labels | New enquiry · Call booked · Proposal sent · Client |

About:

```
Custom AI + Automation, built around your business and owned by you. We reply within one business day.
```
<!--k:c:139-->Characters: 102/139 OK

Business description:

```
Kortex builds custom AI + Automation platforms around your documents, systems and teams. Automation where it works, AI where it earns its place, people where it matters. The code and data are yours. Send a line about the problem you want solved, or book a free 30-minute Straight Talk call with the person who would build it.
```
<!--k:c:512-->Characters: 325/512 OK

Greeting message (Business tools > Greeting message, sent to new chats):

```
Thanks for getting in touch with Kortex. A person reads your message and replies within one business day. A sentence about your toughest business challenge is plenty. If you'd rather pick a time to talk, book a free 30-minute Straight Talk call here: [Cal.com link]
```
<!--k:x:1024-->Characters: 265/1024 OK

Away message (outside your hours):

```
Thanks for your message. We're away right now and will reply within one business day. To pick a time for a free 30-minute call: [Cal.com link]
```
<!--k:x:1024-->Characters: 142/1024 OK

Quick replies (type `/` + shortcut in a chat):

| Shortcut | Text |
|---|---|
| /book | Here's the link to book a free 30-minute Straight Talk call: [Cal.com link] |
| /fit | Two minutes, eight questions, and your result shows on screen: https://kortexconsulting.com/fit-check?utm_source=whatsapp&utm_medium=social&utm_campaign=quick_reply |
| /security | How we handle hosting, ownership and data: https://kortexconsulting.com/security?utm_source=whatsapp&utm_medium=social&utm_campaign=quick_reply |

**Checklist:** number decision made · profile + photo + description · greeting and away messages on · quick replies saved ·
linked in Meta Business Suite · test: tap the site's WhatsApp button on your phone and confirm the greeting arrives.

The site's privacy notice already covers WhatsApp ("Chat on WhatsApp" row); no change needed.

---

## 11. Google Ads

**Account only today.** Create it at ads.google.com in **Expert mode** (the small "Switch to Expert Mode" link on the
first screen; the default path creates a Smart campaign you cannot fully control). Choose "Create an account without a
campaign". Billing country US, time zone Eastern, currency USD. Then:
1. Tools > Data manager > Google Analytics (GA4) > Link > property with `G-M04H6KFB8Q`. In the link settings, leave
   "personalized advertising" **off** unless you decide on remarketing (see the privacy section in `ADS_PLAN.md`).
2. Goals > Conversions > New conversion action > Import > Google Analytics 4 > Web > `generate_lead` (Primary).
3. Admin > Account settings > Auto-tagging: on.

Campaigns, keywords, ads, budget approach and the privacy-text change: `ADS_PLAN.md`.

---

## What changes on the site once these exist (a list for the site session; nothing here was edited)

| Change | Files | Why |
|---|---|---|
| BOOKING_URL secret in Cloudflare | none (dashboard) | Confirmation emails offer the booking link |
| Buttons "Request a Straight Talk call" > "Book a Straight Talk call", pointing to Cal.com | 49 files; list in `CALENDAR.md` | One step fewer for the visitor; the click tracker already reports cal.com clicks as `book_call_click` (target booking) |
| Privacy notice: add Cal.com row; ads wording if ads tags are added | app/v1/privacy/page.tsx | Booking data now goes to Cal.com; text in `CALENDAR.md` and `ADS_PLAN.md` |
| Footer: add X, Instagram, Facebook links; fix LinkedIn URL if it differs | components/v1/site-footer.tsx | Profiles found from the site |
| Organization structured data with `sameAs` (all profile URLs) | lib/site-metadata.ts or app/v1/layout.tsx | Helps Google tie the profiles to the brand; there is no `sameAs` on the site today, although the footer comment refers to it |
