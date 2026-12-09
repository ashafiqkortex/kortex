# Online presence tracker (rewritten 9 Dec 2026 to follow WORK_ORDER_PRESENCE.md)

One row per work-order step, done one at a time in this order. Updated by the session at every step. No passwords or
codes here, ever. States: waiting on Asim · in progress · done (checked) · skipped (with reason).

| # | Step | State | Waits on | Public address | Checked | Notes |
|---|---|---|---|---|---|---|
| 0 | Profile form (PROFILE_FORM.md) | in progress | Asim: the ASIM rows | – | – | Drafted 9 Dec |
| 1 | Company Google account / GA4 owner | next | Asim | – | – | GA4 G-M04H6KFB8Q is live on every page |
| 2 | Google Analytics settings | – | step 1 | – | – | GA4_SEARCH_CONSOLE.md |
| 3 | Search Console + Bing Webmaster | – | step 1 | – | – | TXT record via Cloudflare DNS |
| 4 | Google Business Profile | – | step 1 | – | – | Check whether one exists first |
| 5 | Bing Places + Apple Business Connect | – | step 4 | – | – | |
| 6 | YouTube channel | – | step 1 | youtube.com/@kortexconsulting | – | Banner to make |
| 7 | X | – | step 0 | x.com/kortexconsult | – | |
| 8 | Facebook page (Meta business portfolio) | – | step 0 | facebook.com/kortexconsulting | – | Asim's personal Facebook as admin |
| 9 | Instagram (+ Threads) | – | step 8 | instagram.com/kortexconsulting | – | |
| 10 | WhatsApp Business | – | step 8 | – | – | (301) 889-8546 |
| 11 | Crunchbase | – | step 0 | – | – | |
| 12 | Clutch | – | step 0 | – | – | |
| 13 | G2 (services categories only, or skip) | – | Asim's decision | – | – | |
| 13a | Let AI search crawlers in (Cloudflare) | waiting on Asim | Asim's yes (account setting) | – | – | 8 Dec: GPTBot, ClaudeBot, PerplexityBot get 403 |
| 13b | SEO + AEO site changes | – | after 13a | – | – | Structured data, llms.txt, titles |
| 13c | AI search baseline, then monthly | – | after 13a | – | – | 20 buyer questions, 5 engines |
| 14 | One site update: footer + structured-data links to every profile | – | steps 4-13 | – | – | One live push, needs Asim's yes |
| 15 | LinkedIn company page (last) | – | step 14 | linkedin.com/company/kortexconsulting | – | Footer link already live (dead until the page exists) |

## Log
- 8 Dec: tracker started. Site walk found the footer LinkedIn link dead.
- 8 Dec: owner set the order: everything except LinkedIn, LinkedIn last; SEO + AEO added. AI-crawler block found.
- 9 Dec: step 0 started; PROFILE_FORM.md drafted; stale /v1 links in LAUNCH_KIT.md fixed.
