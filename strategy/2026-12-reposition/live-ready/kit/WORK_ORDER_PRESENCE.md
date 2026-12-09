# Work order: online presence, everything except LinkedIn (LinkedIn last) — 8 Dec 2026

Owner instruction (8 Dec): "let's do everything else google analytics, google other things, X, youtube and other social
media, we will do LinkedIn last -- G2, Crunchbase and everything else - show me the work order".

Who does what, every step: **Asim** creates the account, accepts the terms, sets the password and 2-step sign-in.
**Claude** fills the profile and uploads images in Asim's browser, adds DNS records in Cloudflare, updates the tracker
(PRESENCE_TRACKER.md) and never posts, sends or pays. Ready-to-paste text and images: LAUNCH_KIT.md, assets/.

| # | Step | Asim | Claude | Time |
|---|---|---|---|---|
| 0 | **The profile sheet** (one form, decided once, used everywhere): sign-in email per account, public email, phone, address shown or hidden, handles, one-line and long description | confirm the sheet | draft it from the kit; fix stale /v1 links | 5 min |
| 1 | **Google account for the company** on hello@kortexconsulting.com (Asim's Gmail added as second owner everywhere), or confirm which login owns GA4 G-M04H6KFB8Q | create / say which | – | 5 min |
| 2 | **Google Analytics 4**: retention 14 months, internal-traffic filter, key events (contact form sent, booking click, Fit Check done), link to Search Console | – | apply settings (GA4_SEARCH_CONSOLE.md) | 10 min |
| 3 | **Search Console** (domain property) + sitemap; **Bing Webmaster Tools** imported from it | sign in | TXT record in Cloudflare DNS, submit sitemap, import to Bing | 10 min |
| 4 | **Google Business Profile**: check one exists first; else create as a service-area business | create, verify (video or postcard) | fill profile, logo, services, hours | 15 min + verify wait |
| 5 | **Bing Places + Apple Business Connect** (maps on Windows and iPhone) | create | fill (Bing imports from Google) | 10 min |
| 6 | **YouTube channel** (Brand Account on the company Google login), handle @kortexconsulting | create | name, description, links, avatar, banner (new 2560x1440 banner to make) | 10 min |
| 7 | **X** @kortexconsult (fallbacks @kortexhq, @kortex_consult) | create | bio, link, avatar, header; pinned post drafted for Asim to post | 10 min |
| 8 | **Meta business portfolio → Facebook page** | create (needs Asim's personal Facebook as admin) | fill page, avatar, cover, button | 15 min |
| 9 | **Instagram** @kortexconsulting, linked to the page (Threads comes with it) | create | bio, link, avatar | 5 min |
| 10 | **WhatsApp Business** on (301) 889-8546, same as the site button | install on the phone with that number | business profile text, greeting and away messages | 10 min |
| 11 | **Crunchbase** company profile | create a free account, claim/add the company | fill: description, founded, HQ, links, logo | 15 min |
| 12 | **Clutch** (the main review site for services firms; recommended over G2 for a consultancy) | create | fill: services, focus, pricing band, logo | 20 min |
| 13 | **G2** (built for software; list Kortex only under its AI/automation services categories, or skip) | decide, then create | fill | 15 min |
| 13a | **AEO: let AI search engines in** (found 8 Dec: GPTBot, ClaudeBot and PerplexityBot get 403 "blocked" from the live site; Google-Extended and OAI-SearchBot get through). Cause: Cloudflare's AI-bot blocking on the zone | yes to the account change | switch AI crawlers to allowed in Cloudflare, re-test each bot | 5 min |
| 13b | **SEO + AEO on the site** (one staging change): Organization + WebSite structured data on every page (home, process, solutions have none today; only blog and some landing pages do), Service and FAQ data on solution pages, llms.txt (404 today), titles and descriptions checked on all 67 pages, internal links | yes for the live push (with 14) | build, check with Google's Rich Results test and a crawl, measure | 1 session |
| 13c | **AEO baseline and upkeep**: ask ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews 20 buyer questions; record whether Kortex is named and which page is cited; repeat monthly | – | run, record, propose fixes | 30 min, then monthly |
| 14 | **Site update, once**: footer links + Organization `sameAs` for every profile above, on staging, checked | yes for one live push | build, check, push after the yes | – |
| 15 | **LinkedIn company page** (last), slug kortexconsulting; then add to the site with step 14's pattern | create | fill, images, footer check | 15 min |

Not in this order (his sequence): Cal.com booking (phase 2), SDR scripts (phase 3), Google Ads and Meta ads (after
booking exists; ADS_PLAN.md).

Known gaps to close while doing it: YouTube banner and Clutch/Crunchbase logo sizes are not in assets/ yet (made from
the existing lockup); hello@kortexconsulting.com must be confirmed to receive mail (contact form test still open).
