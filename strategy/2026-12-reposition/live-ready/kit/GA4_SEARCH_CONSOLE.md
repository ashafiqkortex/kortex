# Google Analytics 4 and Search Console

Property: GA4 `G-M04H6KFB8Q`, loaded on both halves of the site (components/google-tag.tsx). The site sends no names,
emails or phone numbers to analytics (lib/track.ts).

## What the site already sends (read from the code, 5 Dec 2026)

| Event | When it fires | Parameters | Make it a key event? |
|---|---|---|---|
| `generate_lead` | A form is sent successfully (contact + 13 page forms and calculators) | `form` (which form) | **Yes, the main one.** Import to Google Ads as Primary |
| `book_call_click` | Click on a "Straight Talk call" button | `page`, `target` = `contact` (goes to the form) or `booking` (goes to Cal.com) | Not directly; see the derived event below |
| `phone_click` | Click on the phone number | `page` | **Yes** |
| `whatsapp_click` | Click on "Chat on WhatsApp" | (set in components/v1/whatsapp-button.tsx) | **Yes** |
| `email_click` | Click on hello@ | `page` | No (keep as a normal event) |
| `fit_check_start_click` | Click into the Fit Check | `page` | No |
| `fit_check_complete` | Fit Check finished | `size`, `functions` | No (a strong interest signal; use it as an audience later) |

Why not everything: key events are what Google Ads optimizes toward. Counting a curiosity click as a lead teaches the ads
to buy curiosity.

## Settings, in order (about 10 minutes)

1. **Data retention: 14 months.** Admin > Data collection and modification > Data retention > Event data retention:
   14 months; "Reset user data on new activity": on. The privacy notice promises 14 months; GA4's default is 2.
2. **Key events.** Admin > Data display > Key events > New key event: `generate_lead`, `phone_click`, `whatsapp_click`.
   (Typing the name works before the event has fired.)
3. **Derived "booking" event,** so a click to Cal.com counts but a click to the form does not count twice (the form
   counts itself as `generate_lead`). Admin > Data display > Events > Create event > Custom event name
   `book_call_booking` > Matching conditions: `event_name` equals `book_call_click` AND `target` equals `booking` >
   Create. Then mark `book_call_booking` as a key event. It starts counting once the buttons point to Cal.com.
4. **Custom dimensions,** so reports can split by form and page. Admin > Data display > Custom definitions > Create custom
   dimension, scope Event: `form`, `page`, `target`, `size`.
5. **Your own visits out of the numbers.** Admin > Data streams > the web stream > Configure tag settings > Show more >
   Define internal traffic > Create: rule name `Owner`, `traffic_type` value `internal`, IP address equals
   [your public IP; search "what is my IP" from home and office]. Then Admin > Data collection and modification >
   Data filters > "Internal Traffic" > state **Testing** for one day; check in Reports > Realtime that your visits show
   the test filter; then switch to **Active**. If your home IP changes often, add the range your provider uses, or
   re-check monthly.
6. **Cal.com is not a referrer.** Same Configure tag settings > List unwanted referrals > `cal.com`. Otherwise a person who
   books and clicks back to the site looks like a new visit from Cal.com.
7. **Enhanced measurement:** Data streams > web stream > Enhanced measurement: keep page views, scrolls, outbound clicks,
   file downloads on; turn **Form interactions off** (the site already counts real sends as `generate_lead`; the automatic
   one counts starts and failures too).
8. **Google signals: off** (Admin > Data collection and modification > Data collection). It joins visits to signed-in
   Google accounts for ads personalization. Turn it on only if you decide on remarketing, and change the privacy notice
   first (`ADS_PLAN.md`).
9. **Links:** Admin > Product links > Search Console links > Link (after the next section); Google Ads links > Link (after
   the Ads account exists), personalized advertising off unless you choose remarketing.
10. **Check it works:** open the site on your phone (off your filtered network), send nothing, click the phone number,
    then look at Reports > Realtime: `phone_click` should appear within a minute.

## Search Console

**Why:** it shows the searches that bring people to the site, and it is how Google is told about the sitemap.

1. search.google.com/search-console > Add property > **Domain** > `kortexconsulting.com` (covers www, the staging
   subdomain and every path).
2. Google shows a TXT value `google-site-verification=...`. Copy it.
3. Cloudflare dashboard > kortexconsulting.com > DNS > Records > Add record: Type `TXT`, Name `@`, Content: paste, TTL Auto
   > Save. (Adding a TXT record does not touch mail; your Microsoft 365 MX and SPF records stay as they are.)
4. Back in Search Console > Verify. Usually under a minute; if not, wait 10 minutes and retry.
5. Sitemaps > `https://kortexconsulting.com/sitemap.xml` > Submit. Today it lists the older site's pages, which is right:
   `/v1` is deliberately out of search (`noindex` on every page and `Disallow: /v1` in robots.txt).
6. Link it to GA4 (step 9 above).
7. Optional, 2 minutes: bing.com/webmasters > Import from Google Search Console. Bing's index also feeds Microsoft's
   AI search answers.

**When /v1 becomes the site (your call, and a site change):** either the new home moves to the root (the robots and
noindex lines go with the move), or `/v1` is opened to search where it is. After that change, resubmit the sitemap and use
URL Inspection > Request indexing on the home page, the Fit Check and the Hot & Cold story.
