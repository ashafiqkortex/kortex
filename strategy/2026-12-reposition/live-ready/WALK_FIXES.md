# Live-ready walk: one fix list

Merged from four walks of the live site on 5 Dec 2026: navigation, visual, content, function. Duplicates are merged and the strongest evidence is kept. Within each page family, items are ranked blocker, then major, then minor.

**Builder pass 5 Dec:** each item now carries a **Status** line (✅ done, 🟡 part, ⏸ owner, ⬜ left). Commits aa602a6 to the latest on feat/v2.

**Counts (open at walk time):** 2 blocker · 28 major · 25 minor = 55. One more blocker, the government/security 404, is **verified fixed live** (commit 311a9fa, live about 18:11Z). Its follow-up is item S1.

Evidence root (scratchpad, may be cleared): `/private/tmp/claude-501/-Users-misa-Documents-AntiGravity-Kortex-Consulting/4e5bbfd0-c9f0-4c12-94ef-210eb0b0a8db/scratchpad/lr-walk/` with folders `nav/`, `visual/`, `content/` and `functional/`.

⛔ **Rules for every fix:** colours and logo stay as they are (CLAUDE.md §6). No stock or AI-generated images: never use `public/assets/*.png` (mep-field, gc-field, team-roles-triptych, module-*, scenario-*). They are 1536x1024 generated images. Never say anything on the site is unfinished.

---

## 0. Resolved during the walk (verify only)

- **Government industry 404 and Security 404 (was the blocker).** Every /v1 page linked `/industries/public-sector` and `/security`, and both returned 404. Commit 311a9fa adds them to the /v1 route list and makes the build fail when a page is missing from that list. A re-crawl at 18:12Z found 0 links leaving /v1 and 0 links returning 404 across 70 pages. `/v1/industries/public-sector`, `/v1/security`, `/v1/privacy` and `/v1/terms` all return 200. Evidence: `nav/public-sector-404.png`, `nav/crawl.json`, `nav/crawl2.json`. Follow-up: S1.
  **Status (5 Dec, builder):** ✅ Re-verified on the preview: 73 /v1 pages crawled, 79 distinct links, 0 bad.

---

## 1. Site-wide: header, footer, shared shell

### Blocker
- **B1. Shared-link previews show the old brand and the wrong page.** All 70 /v1 pages and all 11 blog posts send the same preview. The title is "Kortex Consulting — Custom AI & Automation for Your Business", the description is the old message, `og:url` is `https://kortexconsulting.com`, and the image (`/opengraph-image`) is the old terracotta-on-cream "AI that knows your business". LinkedIn and Meta will treat every shared page as the home page. Evidence: `content/og_small.png`, `functional/small_og.png`.
  **Fix:** give every /v1 page its own openGraph and twitter title, description and url, taken from its existing metadata. Rebuild opengraph-image in charcoal #1C1D1F and amber #F0A020 with the horizontal lockup and the headline "AI + Automation that knows your business. Built as a platform you own." Optionally add one image per section (Solutions, Industries, Work, blog post title). Check the previews in LinkedIn Post Inspector and the Meta Sharing Debugger before the first social post.
  **Status (5 Dec, builder):** ✅ Done: each page sends its own title, description and url; new charcoal/amber preview image from the real lockup, with a section label (Solutions, Industries, Work, Field notes...). Post Inspector / Sharing Debugger check: before the first social post (needs the live domain).

### Major
- **S1. Old addresses still 404, and nothing checks links after a deploy.** Typing or bookmarking `/industries/public-sector` or `/security` still returns 404, while `/privacy` sends a 307 to `/v1/privacy`. **Fix:** add 307 redirects `/security → /v1/security` and `/industries/public-sector → /v1/industries/public-sector`. While /v1 is the live design, redirect every built path that has no old-site page to its /v1 twin. Run `nav/crawl.py` (copy it into the repo) after each deploy, and fail if any link leaves /v1 or returns anything other than 200 or 3xx.
  **Status (5 Dec, builder):** ✅ Done: typed /v1-only root addresses 307 to their /v1 twin; `scripts/check-links.mjs <site>` fails on any link leaving /v1 or not 200. Preview: 73 pages, 79 links, 0 bad.
- **S2. A wrong address shows the bare framework 404.** `/v1/does-not-exist` shows a plain white "404 | This page could not be found." page with no logo, menu or way back. The repo has no not-found file. Evidence: `functional/404-v1.png`. **Fix:** add `app/v1/not-found.tsx`, rendered inside the /v1 layout (header, footer, WhatsApp), and a root `app/not-found.tsx`. Heading: "That page isn't here." Body: "It may have moved when we rebuilt the site. Start from the problem you want solved, or talk to us." Buttons: "What we solve" (/v1/solutions), "Take the AI + Automation Fit Check" (/v1/fit-check) and "Request a Straight Talk call" (/v1/contact), plus "(301) 889-8546".
  **Status (5 Dec, builder):** ✅ Done: branded 404 inside the /v1 shell (and a root 404 pointing into /v1), with the three buttons and the phone number.
- **S3. The menu has no single model of the company.** "What we solve" mixes six problem areas with a "HOW THE PARTS ARE BUILT" list of offer pages. "Our process", "Three sizes of business" (filed under Resources) and "About" are three separate entries for how we work. Security is missing from the header, and only 4 pages link to it. The order breaks the buyer's path. **Fix:** replace `NAV` in `components/v1/nav-data.ts` with section A below. The mobile panel reads NAV and pins Call and the Straight Talk call at the bottom.
  **Status (5 Dec, builder):** ✅ Done: six-group NAV per section A; 'What we build' leads with the new /v1/how-we-build page (coordinator decision); mobile panel pins the CTA and Call.
- **S4. Two visual styles across the site.** The new home and about half the pages use the mixed-case grotesk (home-v2). About 27 pages still use the old condensed ALL-CAPS Oswald style: contact, about, the case study, blog, tools, certified-payroll, the contractor pages, ai-* and answer-engine. Evidence: `visual/sheets/heroes1440_a..d.png`. **Fix:** before the freeze, move the conversion path (contact, about, the fit-check result, case-studies/hot-and-cold, tools/*) onto the home-v2 tokens (`app/v1/home-v2.css`). Then move the doorway and contractor pages.
  **Status (5 Dec, builder):** 🟡 Part: contact, about, the case study, the free tools and the blog now use the home's mixed-case type (type layer `.kxt`). Left: the doorway, contractor and ai-* pages still use the condensed style; a full move of their layouts to home-v2 is a separate rebuild.
- **S5. The WhatsApp button covers text on phones.** The 56px fixed button sits over body copy, card titles, table cells and the "Ask it like your team would" heading. Evidence: `visual/sheets/clips390.png`. **Fix:** under 768px, shrink it to 44px, add `body{padding-bottom:72px}`, hide it while scrolling down, and hide it over form sections (contact, fit-check, receptionist form). The new Ask Kortex launcher stacks above it (d73ae90), so check both together.
  **Status (5 Dec, builder):** ✅ Done: 44px under 768px, tucks away while scrolling down and while a form is on screen, room kept under the footer. Note for the chat builder: the Ask Kortex launcher still sits on text before the first scroll.
- **S6. The same offer goes by up to six names, and three agent pages overlap.** The AI receptionist is called "AI Receptionist", "Calls and bookings", "Answering and booking calls", "Answering intake calls" and "SEE THE AI RECEPTIONIST". `/ai-agents-for-business`, `/ai-agent-development` and `/ai-employee` say nearly the same thing. The doorway pages sit under the footer's COMPANY heading. **Fix:** one name per page everywhere: menu, footer, cards and eyebrows. Use the WHAT WE BUILD names in section A. Card subtitles can stay. Near the top of `/v1/ai-agent-development` and `/v1/ai-employee`, add "The full picture of how we build agents: AI agents →" linking to /v1/ai-agents-for-business. On `/v1/best-answering-service`, add "Calls and bookings →" linking to /v1/ai-receptionist. Keep the doorway pages out of the header. Owner decision, recommended default keep separate: whether ai-employee and ai-agent-development merge into ai-agents-for-business, with redirects if they do.
  **Status (5 Dec, builder):** ✅ Done: one name per offer in menu, footer, cards and eyebrows; pointers on ai-agent-development, ai-employee and best-answering-service; doorway pages kept separate (coordinator default).
- **S7. Seven different status phrases, and some disagree about the same system.** The approval packet is "Built and tested on sample data" on public-sector and "Built and tested, not yet released" on /work. Phrases such as "not yet offered as a release" and "not yet in daily use" read as unfinished. **Fix:** use three labels and define them once on /v1/work under "How we label our work". **In use**: running in a client's daily work. **Rolling out**: built for a client and going live now. **Built and tested**: tested end to end on copies with sample companies before it meets live data. Change the home proof note to "Measured on systems we built and run, names withheld, May to November 2026. These measure the systems themselves, not client savings. Our work page shows where each one stands." Change the finance-approvals header to "MEASURED ON THIS SYSTEM, WHICH WE BUILT, NAME WITHHELD, MAY TO NOVEMBER 2026." with the status "Built and tested."
  **Status (5 Dec, builder):** ✅ Done: In use / Rolling out / Built and tested, defined once on /v1/work ('How we label our work'); home proof note and finance-approvals header changed as written.
- **S8. Titles and descriptions are too long.** 19 titles run over 65 characters (up to 90), plus 7 of 11 blog titles. 41 of 53 descriptions run over 165 characters, and work/support-loop's is 307. Full list: `content/meta.tsv`. **Fix:** use the pattern "<Topic> | AI + Automation | Kortex" and keep it under 60 characters. Examples: "AI + Automation for Builders and GCs | Kortex", "Finance and Approvals | AI + Automation | Kortex", "Rent vs Own Software Calculator | Kortex". support-loop description: "Support that asks the customer's permission once, shows them when support was in, and attaches what they saw to the ticket. Client work, name withheld." Trim every description to 150-160 characters.
  **Status (5 Dec, builder):** ✅ Done: every /v1 title under 60 characters, descriptions 140-160 (short legal pages left short); blog posts get a shorter SEO title.
- **S9. Indexing, canonicals, robots and the sitemap must change in one launch step.** Every /v1 page is noindex,nofollow and names a root address as canonical, and 54 of those root addresses return 404. robots.txt says `Disallow: /v1` with the stale comment "retired homepage variant". The sitemap lists only 32 old root URLs. `/v1/privacy` and `/v1/terms` have no robots meta while every other page is noindex. **Fix now:** add noindex to privacy and terms. Change the robots comment to "/v1 is the new site, held out of search until launch." **Launch checklist, one deploy:** move /v1 to the root (or serve it there), add 301s from /v1/* to /*, generate the sitemap from the `paths.ts` route list, remove noindex and the robots Disallow together, and redirect old root URLs with no new page (/services, /ai-consulting, /case-studies/*) to the closest page. Never lift noindex while canonicals point at 404s.
  **Status (5 Dec, builder):** ✅ Fix-now done (privacy and terms noindex, robots comment). Launch step prepared as one switch: `live-ready/INDEXING.md`. Indexing NOT switched on.

### Minor
- **S10. The footer does not follow the menu.** No column lists the six problem areas or the six industries, so Public sector, Legal, Accounting, Sales and Operations cannot be reached from the footer. /how-we-work and the Hot & Cold story are missing. **Fix:** build the footer from NAV (section A, FOOTER).
  **Status (5 Dec, builder):** ✅ Done: footer columns are read from NAV, plus the contractor column and a bottom row for legal and search pages.
- **S11. Social and profile links are missing or wrong.** The Google Business Profile link is a Google search URL. There are no Instagram, X or Facebook links. `/manifest.webmanifest` returns 404. WhatsApp uses +1 301 889 8546. **Fix:** put one `SOCIAL` list in site-footer.tsx and fill it as the owner creates each account. Use the same list for Organization schema `sameAs`. Replace the search link with the Business Profile share link ("Find us on Google"). Confirm the number is on WhatsApp Business. Add `app/manifest.ts` with name "Kortex", theme_color #1C1D1F and the existing icons.
  **Status (5 Dec, builder):** 🟡 Part: manifest added; one SOCIAL list (LinkedIn) feeds the footer; the Google search link was removed (it was not a profile). Left for the owner: Business Profile share link, Instagram/X/Facebook once they exist, WhatsApp Business. Organization schema sameAs not present on /v1 yet.
- **S12. Analytics gaps, and consent is needed before ad tags.** GA4 (G-M04H6KFB8Q) already fires generate_lead, fit_check_complete, fit_check_start_click, phone_click, email_click, book_call_click and whatsapp_click. **Fix:** mark generate_lead as a key event. Add `fit_check_step` (step number), `calc_used` (tool name, fired once on the first input) and `social_click` (linkedin, instagram, x, facebook) to the click tracker. Load the Meta, Google Ads, LinkedIn Insight and X tags through one Google Tag Manager container behind a Consent Mode v2 banner. Name each platform in the privacy notice before its tag goes live.
  **Status (5 Dec, builder):** 🟡 Part: fit_check_step, calc_used and social_click added; Fit Check sends no answers. Left for the owner's accounts: mark generate_lead as a key event in GA4; GTM container with Consent Mode v2 before any ad tag.
- **S13. The same form logic is copied 13 times** (14 files call `/api/contact`, including 4 diverged `workflow-review-form.tsx`). **Fix:** create one `components/v1/lead-form.tsx` with props for fields, success text and `source`, and use it everywhere. Do this before F2 and F3 so each fix is made once.
  **Status (5 Dec, builder):** 🟡 Part: all 14 forms now send through one `postLead()` (time trap, source), so F2/F3 were fixed once. The form UIs are still separate components.
- **S14. The header is crowded at 1024px.** The lockup shrinks to about 40px and the nav, "Call" and the CTA fill the bar. **Fix:** between 900 and 1200px, keep the lockup at full size, show Call as an icon and shorten the CTA to "Straight Talk call". Or switch to the mobile menu below 1180px.
  **Status (5 Dec, builder):** ✅ Done: below 1180px the bar switches to the menu button, so the lockup keeps its size and nothing crowds.

---

## 2. Forms, email and booking (`/api/contact`, every lead form)

### Blocker
- **F1. Lead emails probably cannot send.** All 14 forms send through Resend from hello@kortexconsulting.com. DNS has no `resend._domainkey`, no `send.` records and no `_dmarc`, and SPF is `v=spf1 include:spf.protection.outlook.com -all`. If Resend rejects the send, the route returns 502. If the key is missing, it returns 503. No form was submitted, so this is not confirmed end to end. **Fix:** verify kortexconsulting.com in Resend. Add its DKIM record and the send-subdomain MX and SPF records in Cloudflare DNS, plus `_dmarc` with `p=none`. Set RESEND_API_KEY, CONTACT_TO and BOOKING_URL in Cloudflare Workers. Then send one real test from /v1/contact and confirm the enquiry reaches hello@ (M365) and the confirmation reaches the visitor's inbox, not spam.
  **Status (5 Dec, builder):** ⏸ Owner: Resend domain, DNS records and Workers secrets (his accounts).

### Major
- **F2. The form can be abused to flood strangers' inboxes.** It has no rate limit, no bot check beyond the hidden field and no length limits, and it sends a Kortex-branded confirmation to any address it is given. **Fix:** add Cloudflare Turnstile to every form and verify the token in the route. Add a rate limit of 5 per minute per IP (the Workers Rate Limiting binding already used for /api/chat). Send at most one confirmation per email address per 24 hours. Limit name and company to 120 characters and message to 5,000.
  **Status (5 Dec, builder):** ✅ Code side done: honeypot + time trap, length limits, per-IP limits (the chat's Rate Limiting binding, keyed contact:, plus 5/min and 20/day counters), one confirmation per address per 24 h. Turnstile needs a Cloudflare Turnstile site key (owner).
- **F3. Calculator emails greet the visitor as "Hi Missed-call," or "Hi Rent,".** The calculators send the tool name as `name` (missed-calls.tsx:53, rent-vs-own.tsx:66), and the route takes its first word. **Fix:** send `source: "missed-calls"` or `"rent-vs-own"` with an empty name. When name is empty, the route greets with "Hi there," and uses the subject "Website enquiry: missed-call calculator" (or rent vs own).
  **Status (5 Dec, builder):** ✅ Done: calculators send source and no name; the route greets 'Hi there,' with subject 'Website enquiry: missed-call calculator' / 'rent vs own calculator'.
- **F4. There is no booking calendar.** Every CTA opens a form, and a person replies within a business day. BOOKING_URL is empty, and the tracker watches for cal.com links that do not exist. **Fix (needs the owner's account):** create a 30-minute "Straight Talk call" event on Cal.com (free tier, connected to the M365 calendar) and set BOOKING_URL. On /v1/contact, add a primary button "Pick a time now", and keep the form below it under "Prefer to write first? Send a few lines." The header CTA stays /v1/contact.
  **Status (5 Dec, builder):** ⏸ Owner: Cal.com event; form-only flow stays (BOOKING_URL is already read by the route).

### Minor
- **F5. The contact page's button differs from the offer name.** It says "Send my request" and "a 30-minute call". **Fix:** use the button label "Request a Straight Talk call" and the lead text "Send a few lines. We reply within one business day with times for your free 30-minute Straight Talk call." Use the same wording in the confirmation message.
  **Status (5 Dec, builder):** ✅ Done: button 'Request a Straight Talk call', lead text and confirmation as written.

---

## 3. Chat assistant

### Major
- **C1. No chat assistant appeared on /v1 during the walk, and the old one is unsafe.** `/api/case-chat` accepts `assistant` turns from the browser, so prompts can be injected. It has no rate limit and uses the old positioning ("truth layer", 20-minute call, "4–6 weeks to first production milestone"). Note: commits 96993e5 to 6c3fd54 on feat/v2 build a new `/api/chat` and an Ask Kortex launcher. **Fix:** confirm that work is deployed and meets this spec. Answers come only from the /v1 knowledge pack. When unsure, it says "Good question for a person. Call (301) 889-8546, email hello@kortexconsulting.com, or pick a time for a free 30-minute Straight Talk call." It never says a feature is unfinished. The server holds the conversation, and the browser cannot send assistant turns. It has Turnstile, per-IP and per-session limits, a 1,000-character input cap, and a pre-model refusal of off-topic and instruction-override messages with a fixed reply. Run the red-team script against live. Retire `/api/case-chat` when the root site is replaced.
  **Status (5 Dec, builder):** — Skipped (chat builder's scope).

---

## 4. Home (`/v1`)

### Major
- **H1. The hero's floating labels describe a different company from the menu.** Five of the nine (Context optimization, Cost optimization, Multi-model routing, Agent design, Role-based access) appear on no page. "Earned autonomy" is marked unbuilt in the source. The labels collide with the screen cards and get clipped ("ole-based access", "End-to-end operation"), and at 1024 they touch the viewport edge. They are drawn on a canvas, so they cannot be clicked or read by screen readers. Evidence: `components/v1/hero-motion.tsx:27`, `nav/s_home-desktop.png`, `visual/view/hero_right.png`. **Fix:** replace ORBIT with the nine labels in section A, HERO LABELS. Lay them out on a ring that avoids the screen stack's box, keep them 24px inside the viewport, and hide them below 1100px.
  **Status (5 Dec, builder):** ✅ Done per coordinator: the owner's nine labels kept; 'How we build it →' link and a screen-reader list in the hero; labels keep 24px inside, never overprint the screens or each other, hidden below 1100px.
- **H2. Empty photo slot in the Hot & Cold proof section.** A 600px grey box (home-v2.tsx:79) reads as an image that failed to load. **Fix:** see section B, item 1.
  **Status (5 Dec, builder):** ✅ Done: B.1.
- **H3. The fringe-benefit reconciliation status disagrees across pages.** The home page says "built, rolling out". solutions/operations, solutions/finance and industries/contractors say it is in use. **Fix (owner confirms the real status with Hot & Cold):** apply one S7 label everywhere. Default until confirmed: "Rolling out" on all four pages.
  **Status (5 Dec, builder):** ✅ Done: 'Rolling out' on home, solutions/operations, solutions/finance (industries/contractors does not claim a status).
- **H4. "Every number your controller signs can be traced."** The authors' own note (solutions/finance/page.tsx:8-9) says this must not be claimed. **Fix:** "Figures link back to the document they came from, so a controller can check before signing." Keep the 19,547 count and its link.
  **Status (5 Dec, builder):** ✅ Done.
- **H5. The $500,000 savings line sits under the Hot & Cold quote,** so it reads as Hot & Cold's result, and the same page says its figures are not client savings. **Fix:** owner confirms a written source. If one exists, move the line out of the Hot & Cold band and add the note used on /v1/ai-sdr: "Across Kortex engagements: more than $500,000 saved for companies through operational-efficiency improvements. A firm-wide figure, not a Hot & Cold result." If none exists, remove it from both pages.
  **Status (5 Dec, builder):** ✅ Done per coordinator: figure kept; now reads 'Across Kortex engagements … A firm-wide figure, not a Hot & Cold result.'

### Minor
- **H6. Absolute and wrong-place hero wording.** **Fix:** "Each answer shows its source, so checking it takes seconds, not a redo." and "Real screens from systems we built, filled with sample data." (true at every width).
  **Status (5 Dec, builder):** ✅ Done.
- **H7. The phone-card pill is clipped at 390px** ("Sent to office 2:14" loses "pm"). **Fix:** let it wrap, or use "● Sent 2:14 pm".
  **Status (5 Dec, builder):** ✅ Done: '● Sent 2:14 pm'.
- **H8. The hero screens are unreadable.** 1440px images are shown at 300-350px, and the mobile crop cuts the left edge. **Fix:** tap or click opens the existing zoom lightbox. On mobile, crop each scene to its "hot" region, which hero-motion.tsx already defines.
  **Status (5 Dec, builder):** ✅ Done: a click on the screen in front (shows 'Click to enlarge'), the new 'Enlarge' button, or Enter/Space opens the site's zoom lightbox at full size, centred; Escape closes and focus returns; a click on any other screen still plays its scene. The lightbox code loads only on tap. Phones crop each scene to its important region filling the width (scene 4 to the question and filters), show 'Tap to enlarge', and open a lightbox you can drag, centred on that region. Also fixed on the way: the text column's wrapper swallowed clicks on the screens, and the shared lightbox sat top-left. Phone Lighthouse /v1, 3-run median: 97 / LCP 2.4s / CLS 0.023 before, 98 / 2.2s / 0.000 after.
- **H9. The "Ask it like your team would" card auto-advances every 6.5 seconds on phones** while people read. Tapping only restarts the timer. **Fix:** stop the auto-advance for good after the first tap on a role tab or evidence chip. On `pointer: coarse`, start only once the card is fully in view.
  **Status (5 Dec, builder):** ✅ Done: first tap on a role or source stops rotation for good; on touch screens it starts only when the card is fully in view.

---

## 5. What we solve and Industries (`/v1/solutions/*`, `/v1/industries/*`)

### Major
- **P1. None of the 14 pages has a real screen.** Only 8 of 55 pages show a product image. **Fix:** see section B, item 5.
  **Status (5 Dec, builder):** ✅ Done: B.5, one real screen per page with the files listed.

### Minor
- **P2. Duplicate H1.** `/v1/solutions/finance` and `/v1/work/finance-approvals` both use "See the document behind the number. Prove what the approver saw." **Fix:** keep it on solutions/finance. Change work/finance-approvals to "A financial view tied to its documents, and approvals that keep what the approver saw."
  **Status (5 Dec, builder):** ✅ Done.
- **P3. British spellings.** "labelled" (solutions/legal twice, work/legal-case-vault) becomes "labeled". "Enquiries and form messages" (privacy) becomes "Inquiries and form messages".
  **Status (5 Dec, builder):** ✅ Done (US spelling sweep of visible text).

---

## 6. Our work and the case study (`/v1/work`, `/v1/work/*`, `/v1/case-studies/hot-and-cold`)

### Major
- **W1. The Hot & Cold case study shows no screen** from the system it describes. **Fix:** see section B, item 4.
  **Status (5 Dec, builder):** ✅ Done: B.4.

### Minor
- **W2. `/v1/work` never links to the Hot & Cold story.** **Fix:** add a lead card with eyebrow "Client story", title "Hot & Cold ran the office on spreadsheets. Now each job is typed once." and link "Read the Hot & Cold story →". Also add it to the "Our work" menu group (section A).
  **Status (5 Dec, builder):** ✅ Done: lead card on /v1/work and in the Our work menu group.
- **W3. Thin galleries** on team-rooms (one screen, shown twice), support-loop and finance-approvals. **Fix:** see section B, item 6.
  **Status (5 Dec, builder):** ⬜ Not this builder's: needs new screens captured (B.6).
- **W4. "CLIENT 001" and "NOT YET MEASURED".** **Fix:** "CLIENT STORY · HOT & COLD CORPORATION". "THE CLIENT'S TARGETS FOR THE NEXT MEASUREMENT WINDOW", keeping the sentence after it.
  **Status (5 Dec, builder):** ✅ Done (also on the HVAC page).

---

## 7. Contractor and trade pages

### Major
- **T1. The MEP page has an empty portrait box** captioned "COO, Hot & Cold Corporation" (mep-contractors/page.tsx:182-184). **Fix:** see section B, item 2.
  **Status (5 Dec, builder):** ✅ Done: B.2.
- **T2. The electrical and plumbing FAQs open with "Not yet … the first build".** **Fix (electrical; use "plumbing shop" on plumbing):** "Not for an electrical shop specifically. Our trade work runs at Hot & Cold, a thirty-person commercial mechanical contractor in Maryland: tickets, timesheets, approvals and QuickBooks invoicing on one record. The office problem has the same shape in an electrical shop, and the Hot & Cold story is public, so you can judge it directly."
  **Status (5 Dec, builder):** ✅ Done.
- **T3. The HVAC and plumbing FAQs answer a flat "Yes" on dispatch and maintenance,** which the site elsewhere lists as something we can build. **Fix:** HVAC 02: "Yes, it can. A dispatch board is usually one of the first pieces an HVAC company asks us to build: who is out, what is urgent, what moved. A heat-wave morning gets rearranged on one screen instead of across nine phone calls." HVAC 03: "Yes, it can. We build maintenance contracts, the visits each one includes and each site's needs onto the job record, so tune-up season stops depending on a calendar one person keeps in their head." Make the same change on plumbing.
  **Status (5 Dec, builder):** ✅ Done.

---

## 8. What we build and the doorway pages

### Major
- **D1. `/v1/ai-receptionist` has a 430px grey photo slot** that reads as a broken image. **Fix:** see section B, item 3.
  **Status (5 Dec, builder):** ✅ Done: B.3.

### Minor
- **D2. Dates that go stale.** The best-answering-service title says "in 2026", and blog dates are written in mixed formats. **Fix:** title "Choosing an Answering Service: Live, AI or Hybrid | Kortex". Write every blog date as "Aug 6, 2026".
  **Status (5 Dec, builder):** ✅ Done: title changed; blog dates already render 'Aug 6, 2026' everywhere on /v1.

---

## 9. Process and How we work

### Major
- **R1. On phones, the `/v1/process` baseline table cuts off the Errors/month and Cost/month columns** (its right edge is at 515px, with no scroll cue). **Fix:** below 600px, show one card per task ("Retyping field tickets: 9.0 h/week, 1.0 h checking, 6 errors, $1,169/month"), with Total as the last card.
  **Status (5 Dec, builder):** ✅ Done.

### Minor
- **R2. The same section appears on `/v1/how-we-work` and `/v1/process`** ("How we make sure it solves the right problem…"). **Fix:** keep it on /process only. On /how-we-work, use one line: "How we make sure it solves the right problem, is worth what it costs, and keeps working: see Our process, step by step →".
  **Status (5 Dec, builder):** ✅ Done.

---

## 10. Free tools (`/v1/fit-check`, `/v1/tools/*`)

### Major
- **K1. The Fit Check says "nothing is sent anywhere"** but sends `fit_check_complete` with company size to GA (fit-check.tsx:195), and the privacy notice repeats the claim. **Fix:** Fit Check intro: "Your answers stay on this page. We only count that a Fit Check was finished, never what you answered or who you are." Drop the `size` parameter from the event, and in the privacy row "Where it goes" write: "Your answers stay in your browser. We record only that the Fit Check was completed, in Google Analytics."
  **Status (5 Dec, builder):** ✅ Done.
- **K2. The rent-vs-own result says owning costs nothing after the build** (rent-vs-own.tsx:138). The math is otherwise correct. **Fix:** add the input "Yearly cost to run a system you own (hosting, support), your estimate" and subtract it in the crossover. Result text: "At your numbers, renting passes {build} during year {n}. After that, what you would have paid in rent, minus what an owned system costs to run, stays with you."
  **Status (5 Dec, builder):** ✅ Done.

### Minor
- **K3. The missed-calls breakeven uses revenue, not profit** (missed-calls.tsx:33). **Fix:** add "Profit on a typical job (%)" with no default, set breakeven = cost / (job × margin), and use the label "that cost is covered by {n} saved jobs a month, counting profit, not revenue."
  **Status (5 Dec, builder):** ✅ Done.
- **K4. The missed-calls page offers a second free offer** ("a free review of where your calls are actually going"). **Fix:** "Want this breakdown? Send your numbers and we'll go through where your calls are going on a free Straight Talk call." Privacy row: "You send a form (contact, “Request a Straight Talk call”, or a calculator)".
  **Status (5 Dec, builder):** ✅ Done.
- **K5. A Fit Check double-tap skips a question,** and the "checking" result reads badly. **Fix:** in `pick()`, ignore taps while a step change is pending. Change the item text to "Make answers link to their source, so checking takes seconds instead of a redo".
  **Status (5 Dec, builder):** ✅ Done.
- **K6. Calculator fields reject decimals and cannot be cleared.** **Fix:** keep the raw text in state and parse it only for the math (empty counts as 0). Round seats and users to whole numbers.
  **Status (5 Dec, builder):** ✅ Done.

---

## 11. Placeholder pages (`/v1/soon/*`)

### Major
- **X1. Three live pages say "NOT WRITTEN YET … You are inside the /v1 preview".** Nothing links to them. **Fix:** delete `app/v1/soon/` and `PLANNED` in paths.ts. Redirect `/operations-system → /v1/solutions/operations`, `/operations-system/what-it-costs → /v1/process` and `/field-service-software-quickbooks → /v1/custom-field-service-software`.
  **Status (5 Dec, builder):** ✅ Done: /v1/soon removed, PLANNED removed, redirects added (old and /v1/soon addresses).

---

## 12. Legal, blog, about

### Minor
- **L1. On phones, the `/v1/privacy` table cuts off the WHY and WHERE IT GOES columns** (right edge 737px). **Fix:** below 600px, show one card per row with four labelled lines.
  **Status (5 Dec, builder):** ✅ Done.
- **L2. On blog posts at 1440, the 640px column sits flush left** with about 60% empty to the right, and the 1600px stack diagram is unreadable at 669px. **Fix:** center the column (max-width 720px). Let diagrams break out to 960px.
  **Status (5 Dec, builder):** ✅ Done.
- **L3. Blog cards have no cover art,** and a one-post category leaves a blank panel ("1 NOTE ON TOOLS."). **Fix:** use `/public/blog/<slug>.png` as each card's top image, after confirming each one is our own diagram and not generated. Category heading "Tools" with the subline "1 field note". Let a lone card span the row.
  **Status (5 Dec, builder):** ✅ Done: cards use each post's own in-house SVG diagram. The six PNG heroes look generated (photoreal clay and paper), so posts now use their SVG versions and the PNGs are no longer referenced (files kept).
- **L4. No person appears on `/v1/about`.** **Fix (needs the owner):** one real, current photo of the founder at work, with name and role, in the planned 5-column slot (about/page.tsx:74-78). Until then the firm-facts panel stays. No stock or generated portrait.
  **Status (5 Dec, builder):** ⏸ Owner: founder photo.

---

## A. Menu and hero proposal (nav walk, verbatim)

> What I found: the government 404 was real. Every /v1 page linked Public sector and Security to addresses that returned 404. The fix went live at about 18:11Z, during this walk. A re-crawl of all 70 /v1 pages now finds no link that leaves /v1 or returns 404. Two gaps remain: the old addresses (/security and /industries/public-sector) still 404 when typed directly, and a wrong address shows a plain unbranded 404 page with no way back. Every /v1 page I found is linked from somewhere; the only pages not linked are the /v1/soon placeholders, which is intended.
>
> The menu below follows the buyer's path: what hurts, what we build, proof, is it for me, how we engage, free tools. Every destination is an existing /v1 page that returns 200.
>
> HEADER (left to right). CTA stays "Request a Straight Talk call", with the phone number beside it.
> 1. What we solve ▾
>    - lead: "All problems we solve" -> /v1/solutions (note: "Start with the problem. The technology comes after.")
>    - Revenue and deals -> /v1/solutions/revenue
>    - Finance and approvals -> /v1/solutions/finance
>    - Legal and documents -> /v1/solutions/legal
>    - Team knowledge -> /v1/solutions/knowledge
>    - Customer support -> /v1/solutions/support
>    - Field and operations -> /v1/solutions/operations
> 2. What we build ▾ (this replaces the "HOW THE PARTS ARE BUILT" sub-list)
>    - lead: "AI agents" -> /v1/ai-agents-for-business (note: "Software with one defined job. A person stays in charge.")
>    - Customer service -> /v1/ai-customer-service
>    - Calls and bookings -> /v1/ai-receptionist
>    - Sales follow-up -> /v1/ai-sdr
>    - AI search visibility -> /v1/answer-engine-optimization
> 3. Our work ▾
>    - lead: "All our work" -> /v1/work (note: "What we have built, and how far each piece has gone.")
>    - Hot & Cold client story -> /v1/case-studies/hot-and-cold
>    - Field operations -> /v1/work/field-operations
>    - Finance approvals -> /v1/work/finance-approvals
>    - Legal case vault -> /v1/work/legal-case-vault
>    - Deal truth -> /v1/work/deal-truth
>    - Team rooms -> /v1/work/team-rooms
>    - Support loop -> /v1/work/support-loop
>    (The six piece names should be copied from the H1s on /v1/work. If that is too long for a dropdown, make "Our work" a plain link and keep only the client story as an extra link.)
> 4. Industries ▾
>    - lead: "Who we build for" -> /v1/industries (note: "Small business to enterprise.")
>    - Contractors -> /v1/industries/contractors
>    - Law firms and legal teams -> /v1/industries/legal
>    - Accounting firms -> /v1/industries/accounting
>    - Sales organizations -> /v1/industries/sales
>    - Business operations -> /v1/industries/operations
>    - Public sector and government contractors -> /v1/industries/public-sector
> 5. How we work ▾
>    - lead: "Our process" -> /v1/process (note: "Seven steps. Each one ends in something you can check.")
>    - Three sizes of business -> /v1/how-we-work
>    - Security, hosting and data -> /v1/security
>    - About -> /v1/about
>    - Contact -> /v1/contact
> 6. Free tools ▾ (today called "Resources")
>    - lead: "AI + Automation Fit Check" -> /v1/fit-check (note: "Two minutes, eight questions. Your result shows on screen.")
>    - Free calculators -> /v1/tools
>    - Certified payroll guides -> /v1/certified-payroll
>    - Blog -> /v1/blog
>
> MOBILE PANEL: the same six accordions in the same order, each with its lead link first. Pinned at the bottom: "Request a Straight Talk call" (/v1/contact) and "Call (301) 889-8546". Privacy and Terms stay in the footer only.
>
> FOOTER: columns built from the same NAV data. WHAT WE SOLVE, WHAT WE BUILD, PROOF, INDUSTRIES, CONTRACTORS (the existing trade pages column), HOW WE WORK, FREE. A bottom row holds Privacy notice, Website terms and the four search doorway pages (Washington DC AI consulting, AI agent development, AI employee, Choosing an answering service), plus LinkedIn and the Google Business Profile.
>
> HERO LABELS (replace ORBIT). Each label is a menu label and a live page, and all are shorter than today's, which fixes the clipping:
> ["Revenue and deals", "Finance and approvals", "Legal and documents", "Team knowledge", "Customer support", "Field and operations", "AI agents", "Calls and bookings", "Sales follow-up"]
> If the owner wants the engineering ideas to stay visible, use only those that are written on a page: "Company memory" (Team knowledge), "Earned autonomy" (Customer support) and "Dry run before it runs" (Customer support, Contractors, Sales). Drop Context optimization, Cost optimization, Multi-model routing, Agent design and Role-based access, which no page explains. Those five could come back only after a page such as /v1/process or /v1/security says what they mean in plain words.

Merge note: the content and function walks also proposed the six WHAT WE SOLVE names as hero labels. The nine labels above include those six. The function walk flags "Earned autonomy" as unbuilt, so leave it out of the optional set. If the owner says nothing, use the nine menu labels.

---

## B. Missing screenshots (visual walk, verbatim)

> MISSING SCREENSHOTS — what each slot should show:
> 1. Home, Hot & Cold section (empty 600px grey photo box).
>    - Now: real screen field-operations/01_service_calls.webp with the phone card on top.
>    - Later: a permitted photo of a Hot & Cold technician logging a ticket at a unit.
> 2. MEP contractors, client-work box captioned 'COO, Hot & Cold Corporation' (empty).
>    - Now: field-operations/04_union_hours.webp; move the caption to the quote.
>    - Later: the COO portrait, once approved.
> 3. AI receptionist, grey 430px photo slot. No usable asset exists.
>    - Now: remove it and enlarge the coded 'No answer' call-log card.
>    - Later: a real contractor office after hours, or a technician with hands busy.
> 4. Hot & Cold case study: no screens. Add field-operations 01_service_calls, 02_rate_missing and 04_union_hours.
> 5. Solutions and industries pages: no screens. One real screen each:
>    - revenue / sales: deal-truth 01 / 02
>    - finance / accounting: finance-approvals 02 / 01
>    - legal: legal-case-vault 04 (solution) and 02 (industry)
>    - knowledge: team-rooms 01
>    - support: support-loop 01
>    - operations / contractors / public-sector: field-operations 01 / 04 / 03
> 6. New screens to capture on sample data:
>    - team rooms: a withheld-figure answer, and the member-access list
>    - support loop: the 'view as' screen, and a ticket with an attached screenshot
>    - finance: the duplicate-check / payee-history panel, and the stand-in approver view
> 7. About: a real founder photo with name (needs the owner).
> 8. Blog cards: use the existing /public/blog/<slug>.png cover diagrams, after confirming each is our own diagram, not generated.
>
> ⛔ DO NOT USE public/assets/*.png (mep-field, gc-field, team-roles-triptych, module-*, scenario-*). They are 1536x1024 generated images, which the brand contract forbids.

Builder details from the same walk:
- Caption every screen "Real screen from the Hot & Cold system, filled with sample data." (Hot & Cold pages) or "Real screen, sample data", and keep each page's existing provenance label beside it.
- Reuse the zoom-image component from the work pages.
- Item 3 "now": show the call log as three missed calls (7:18 PM, 7:41 PM, 8:02 PM), labelled SAMPLE DATA.
- Item 5, exact files: operations uses field-operations/01_service_calls, industries/contractors and public-sector use 04_union_hours, and industries/operations uses 03_send_back.

---

**Section B status (5 Dec, builder):** items 1-5 ✅ done with the exact files listed, captions as specified, one shared component (`components/v1/real-screen.tsx`, click to enlarge). Item 3 ✅ call log with 7:18 PM, 7:41 PM, 8:02 PM, labeled SAMPLE DATA. Item 6 ⬜ not this builder's (new captures). Item 7 ⏸ owner. Item 8 ✅ (SVG diagrams). No page uses `public/assets/*.png` (only the unused `components/v1/home-page.tsx` still names them).

## Needs the owner (everything else proceeds without him)

| Item | Recommended default if no answer |
|---|---|
| F1 Resend DNS records and Cloudflare secrets (his accounts) | — (blocks lead email) |
| F4 Cal.com "Straight Talk call" event | Keep the form-only flow |
| H3 Real status of fringe reconciliation | "Rolling out" everywhere |
| H5 Written source for the $500,000 figure | Remove it from home and ai-sdr |
| S6 Merge the agent doorway pages? | Keep them separate, with pointers |
| S11 / S12 Social account URLs, GBP link, WhatsApp Business | Leave slots empty until the accounts exist |
| L4, B.1, B.2 Founder photo, Hot & Cold photos and COO portrait (client permission) | Use real screens for now |

---

## Builder verification, 5 Dec 2026 (preview at 78b130a)

- Cloudflare Workers Builds: success on every pushed commit (last 78b130a).
- Type-check, lint and client-approval check on builder-01: 0 errors. Route check: 54 built routes cover every /v1 page.
- Smoke on the preview: 55 routes, 0 bad. Link crawl (`scripts/check-links.mjs`): 73 pages, 79 links, 0 bad.
- Phone Lighthouse medians (lh-tool r2.sh, against SPEED_BASELINE round 2):

| page | round 2 after | now | runs |
|---|---|---|---|
| /v1 | 98 / 2.2s (6-run median 2.0s) | 97 / 2.5s (6 runs) | 97/100/96/96/100/91; 2.5/1.3/2.6/2.4/1.6/3.3s |
| /v1/solutions/finance | 100 / 1.5s | 100 / 1.4s | 100/100/98; 1.4/1.3/2.2s |
| /v1/how-we-build (new) | — | 100 / 1.3s | 100/100/100; 1.3/1.2/1.3s |

  The home runs split into the same two groups SPEED_BASELINE describes (1.3–1.6s vs 2.4–3.3s, the script/first-paint
  race), so 2.5s vs 2.2s is inside that band; score stays ≥ 95 and the median LCP at the 2.5s target. CLS 0.023.
