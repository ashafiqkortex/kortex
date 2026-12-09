# Kortex launch kit: index (5 Dec 2026)

Everything needed to set up the launch accounts. Nothing in this kit created an account, signed in, accepted terms or
posted anything. Start with `LAUNCH_KIT.md`; it gives the order.

## Documents

| File | What it is |
|---|---|
| `LAUNCH_KIT.md` | The runbook: one section per platform in the order to do them, paste-ready copy with computed character counts, image to upload, 5-minute checklists, and the list of site changes that follow |
| `CALENDAR.md` | Cal.com "Straight Talk call" event spec, booking questions, confirmation and reminder email text, the privacy row to add, the BOOKING_URL setting, and the 49 site files whose button changes to "Book" |
| `GA4_SEARCH_CONSOLE.md` | Which site events to mark as key events, GA4 settings (14-month retention, internal traffic, Google signals off), Search Console verification by Cloudflare DNS and sitemap |
| `ADS_PLAN.md` | Google Search starter plan (2 campaigns, 5 ad groups, keywords, negatives, 3 responsive search ads), Meta ads starter, and the exact privacy-notice text for each ads option |
| `SOCIAL_POSTS.md` | Nine launch posts (LinkedIn, X, Instagram), alt text, tagged links, 4-week cadence |
| `UTM_LINKS.md` | The tagging scheme and the final link for each profile |
| `INDEX.md` | This file |

## Images (`assets/`)

| File | Size | Use |
|---|---|---|
| `profile-mark-800.png` | 800 x 800 | Master square (any platform asking for a larger avatar) |
| `linkedin-company-logo-400.png` | 400 x 400 | LinkedIn company logo |
| `linkedin-company-cover-1128x191.png` | 1128 x 191 | LinkedIn company cover |
| `linkedin-personal-banner-1584x396.png` | 1584 x 396 | LinkedIn personal banner |
| `x-avatar-400.png` | 400 x 400 | X profile picture (circle-safe) |
| `x-header-1500x500.png` | 1500 x 500 | X header |
| `instagram-avatar-320.png` | 320 x 320 | Instagram profile picture (circle-safe) |
| `whatsapp-facebook-avatar-640.png` | 640 x 640 | Facebook page and WhatsApp Business picture |
| `facebook-cover-1640x624.png` | 1640 x 624 | Facebook page cover (words inside the phone-safe center) |
| `google-business-logo-720.png` | 720 x 720 | Google Business Profile logo |
| `post-A-frame-1080x1080.png` · `post-A-frame-1200x627.png` | square · landscape | Post P1: automation / AI / you, with the Hot & Cold rate check (sample data) |
| `post-B-hot-and-cold-1080x1080.png` · `post-B-hot-and-cold-1200x627.png` | square · landscape | Post P3: the Hot & Cold COO quote |
| `post-C-finance-approvals-1080x1080.png` · `post-C-finance-approvals-1200x627.png` | square · landscape | Post P4: finance approvals (sample data; built and tested, not yet released) |
| `site-screens/site-*-1200x627.png` · `site-*-1080x1350.png` | landscape · portrait | Real screens of the live site for P5 to P9: security, Fit Check, missed-call calculator, rent-vs-own calculator, certified payroll guide |
| `safe-area-guides/*__safe-area-guide.png` | as above | The banners with red dashed boxes showing where each platform overlaps or crops; for checking only, never upload |

All images use the real logo files from `public/brand/`, charcoal #1C1D1F and amber #F0A020, Geist type, and the
checkpoint motif (streams converging through a checkpoint, leaving as one line) drawn in SVG. No stock or generated imagery.

## Source (`source/`)

| File | What it is |
|---|---|
| `gen.py` | Regenerates every rendered image from HTML + SVG with the isolated headless shell (never your Chrome). Run `python3 gen.py <output-folder>` from inside `source/` |
| `kortex-mark-amber.svg` · `kortex-lockup-horizontal-field.svg` | Copies of the official logo files the images use |
| `fonts/geist.woff2` · `fonts/geistmono.woff2` | Geist and Geist Mono (SIL Open Font License) |
| `count.py` | Recomputes every character count in the Markdown files and fails if any is over its limit. Run `python3 source/count.py *.md` from the kit folder |
