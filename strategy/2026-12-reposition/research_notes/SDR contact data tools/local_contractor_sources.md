# Data sources for reaching OWNERS of US home-services contractors (HVAC, plumbing, electrical, roofing), Dec 2026

Researched 9 Dec 2026. Scope: sources that can produce company list + owner name + email + phone for $500K-$100M contractors, which are thin in LinkedIn-based databases. ~23 searches/fetches. Reddit could not be read directly (fetch blocked; `site:reddit.com` searches returned no Reddit hits), so practitioner evidence is thinner than requested — see Gaps.

## 1. Google Maps / Places scrapers (company list + phone + website + site emails)

### Takeaway
Google Maps scrapers are the cheapest and most complete source for the *company list* and *main phone* ($1.50-$3.50 per 1,000 places, plus email add-ons). In the US they do **not** reliably give an owner name; emails come from the company's website and are often generic (info@). Owner identity has to come from another layer (license personnel files, Secretary of State officers, or a waterfall enrichment).

### Cited Findings
- **Outscraper (official pricing page, read 9 Dec 2026):** Google Maps Scraper "First 500 businesses free"; "501–100,000 businesses" $3 per 1,000; "Above 100,000 businesses" $1 per 1,000. Emails & Contacts Scraper: "First 500 domains free," $3 / 1,000 domains (501-100k), $1 / 1,000 above 100k; features "Email addresses," "Phone numbers," "Social profiles." Phone Number Lookup $5 per 1,000 after the first 25. "Company Insights" listed with "Pricing unavailable." — [Outscraper pricing](https://outscraper.com/pricing/)
- Competitor estimate of Outscraper's real cost once add-ons stack: "closer to $6 to $14 per 1,000" (vendor-biased: written by Scrap.io). — [Scrap.io on Outscraper pricing](https://scrap.io/outscraper-pricing)
- **Scrap.io:** "The Basic plan is $35/month (annual) for 10,000 credits" (~$3.50/1,000), with emails, phones and socials "already included (no add-ons)"; 7-day trial "50 searches and 100 export credits." Emails classified as generic vs "individual (with first and last name extracted)." Its own data point on email coverage: of 668,211 US restaurant listings indexed, "only 199,437 (about 30%) have an email on file" (restaurants, not contractors). — [Scrap.io](https://scrap.io/outscraper-pricing)
- **Apify Google Maps Scraper (compass/crawler-google-places):** "from $1.50 / 1,000 scraped places," pay-per-event; add-ons derived from page example ~ $0.0015-0.002/place for "Company contacts enrichment." Owner names are only extracted from "Impressum" pages on German/Austrian/Swiss sites — i.e. **not a US owner-name feature**. A "Business leads enrichment" add-on returns "full name, job title, work email, phone, LinkedIn profile" but the page lists no per-lead price (setting `maximumLeadsEnrichmentRecords`, default 0). — [Apify actor page](https://apify.com/compass/crawler-google-places)
- **D7 Lead Finder:** third-party sources agree on $44.99/month entry; one lists Starter $44.99, Agency $54.99, Professional $119.99/month; Starter described as 10 daily searches (~3,500 leads/mo) by one source vs 15/day by another (conflict). Official page not verified. — [Saleshandy](https://www.saleshandy.com/blog/d7-lead-finder-pricing/); [Pulse Signal](https://getpulsesignal.com/compare/d7leadfinder-vs-leadiq); [Modern Inbound](https://moderninbound.com/blog/d7-lead-finder-vs-rocketreach)
- **Apollo has a Google Maps import:** Apollo's help center describes searching local businesses by location on Google Maps and importing them into Apollo, pitched at reaching local or small businesses "that may not appear in traditional databases"; paid plans only. — [Apollo knowledge base](https://knowledge.apollo.io/hc/en-us/articles/44340555852685)
- **Single-author comparison (Nov 15, 2025):** "Google Maps has the best phone data, Apollo has the best email data, and Yelp has the best reputation data"; Apollo: "Smaller local businesses often missing"; phone accuracy reported as Google Maps 92%, Yelp 89%, Apollo 78%; Apollo email bounce 15-20%; in the author's workflow 680 of 1,000 Google Maps businesses had valid emails after enrichment. No owner-name coverage reported. Not an independent audit. — [DEV Community, Alex Berman](https://dev.to/alexberman1/google-maps-vs-yelp-vs-apollo-which-has-better-b2b-data-2n43)
- PhantomBuster: no pricing or field data retrieved in this pass.

### Inferences
- For one SDR, a list of ~5,000-20,000 contractors in target metros costs tens of dollars, not hundreds, from any of these. Price is not the decision; owner identification and email deliverability are.
- Google Maps also captures review count/rating, which is a usable proxy for size (a revenue filter does not exist in Maps data).

### Gaps
- No independent measure of owner-name or owner-email coverage for US contractors from any Maps scraper.
- PhantomBuster Maps pricing and fields not verified; D7 official pricing page not read.

## 2. State contractor license databases and license/permit aggregators (owner/qualifier names)

### Takeaway
State license files are the best free source of **named people** tied to a contractor business — California publishes a free personnel file with names and titles; Texas publishes daily CSVs; Florida weekly. The license holder/qualifier is often but not always the owner (in larger firms the qualifier can be an employee). Emails are generally not included.

### Cited Findings
- **California CSLB (free):** Master list split into "license master, workers' compensation, and personnel file," Excel or CSV; "There is no charge for this service." License master includes "license number, business name, address, telephone number"; personnel file includes "license number, personnel names, titles, classification(s), and bond information." "Email addresses are not provided." — [CSLB Data Portal](https://www.cslb.ca.gov/OnlineServices/DataPortal/ContractorList)
- CSLB also sells Full File/Update File subscriptions at "$235.00 Each File (Non-Refundable)"; License Master Full File "700,000+ records"; that paid master file "does not provide license personnel information." — [CSLB order form](https://WWW.CSLB.CA.GOV/Resources/FormsAndApplications/FULL_FILE_-_UPDATE_FILE_ORDER_FORM.pdf)
- **Texas TDLR:** "The files are updated everyday and saved in CSV (Comma delimited) format"; includes "Airconditioning Contractors (3.67 Mb)" and an "All Licenses (190.83 Mb)" file; no separate electrical-contractor file visible; no cost stated (appears free); field layout in a separate format document not read. — [TDLR license files](https://www.tdlr.texas.gov/LicenseSearch/licfile.asp)
- **Florida DBPR:** Construction Public Records page offers downloadable Construction Industry Licensing Board Certified and Registered files (plus separate Electrical public records); ASCII quote/comma-delimited; "data is refreshed weekly"; some fields blank where licensee never supplied them. — [DBPR Construction public records](https://www2.myfloridalicense.com/construction-industry/public-records/); [DBPR Electrical public records](https://www2.myfloridalicense.com/electrical-contractors/public-records/)
- **Shovels.ai:** API with "130M+ permits, 2.3M+ contractor profiles"; no public price on searched sources; a competitor claims $599/month for API (unverified); AWS Marketplace listing describes two credit-based tiers, enterprise via sales. — [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-acu5gjcotmk4c); [ColdIQ listing](https://coldiq.com/tools/shovels); [TradeBridge comparison (competitor)](https://gettradebridge-com.pages.dev/compare/vs-shovels/)
- **BuildZoom Data:** claims "6M+ licensed contractors" with licenses, permits, reviews and contact information; bulk weekly/monthly exports and Data API; pricing "contact us." Third-party Apify scrapers of BuildZoom from "$2.81 / 1,000" (not affiliated; ToS unchecked). — [BuildZoom Data](https://buildzoomdata.com/); [Apify BuildZoom scraper](https://apify.com/jungle_synthesizer/buildzoom-contractor-permit-aggregator-scraper)
- **Construction Monitor** (via D&B marketplace): ~17M permits, 70+ metros, weekly; fields include builder company; no pricing or contractor contact list found. — [D&B marketplace](https://www.dnb.com/marketplace/data/construction-monitor.html)
- Apify actors exist that repackage state license data (e.g. Texas TDLR, California DCA) — unofficial. — [Apify TDLR scraper](https://apify.com/parseforge/tdlr-texas-scraper); [Apify CA DCA scraper](https://apify.com/haketa/california-dca-license-scraper)

### Inferences
- Permit volume (Shovels/BuildZoom) is a strong, unusual signal for the $500K+ revenue band — contractors pulling many permits are by definition active and larger — something no LinkedIn database offers.
- Best free owner-name join: Google Maps list ↔ state license file on business name/phone/address.

### Gaps
- Not verified: which other states offer bulk downloads, and at what cost (only CA, TX, FL checked). Many states license plumbers/electricians at city/county level, and some don't license HVAC/roofing at state level.
- No source quantified how often the license qualifier is the owner.
- Shovels and BuildZoom actual prices and whether they include owner email/mobile: unverified.

## 3. Traditional SMB list vendors (Data Axle, D&B, ZoomInfo/Apollo, Experian/Equifax, BlueBook, ConstructConnect)

### Takeaway
Data Axle (Salesgenie / list rental) is the classic SMB source with owner/executive name, phone, and modeled revenue and employee size, priced per record or by subscription; ZoomInfo/Apollo are weaker on small local contractors. Nothing found here independently audits contractor-owner accuracy.

### Cited Findings
- **Salesgenie (Data Axle):** G2 lists Basic $99/month, Pro $149/month, Team $299/month; FullEnrich says Basic/Pro are 12-month terms and Team is quote-only. — [G2 via search](https://www.g2.com/products/salesgenie-by-data-axle/pricing); [FullEnrich](https://fullenrich.com/content/data-axle-pricing)
- **Data Axle per-record lists (reported by Prospeo, a competitor):** Business Mailing $0.065-$0.13/record ($150 minimum); Business Complete $0.12-$0.30/record (100-record minimum); best rates ~100k records. Data Axle APIs reported at $25-$75 per 1,000 records (FullEnrich, Sept 2026). Reference Solutions (ex-ReferenceUSA) is reached via public libraries. — [Prospeo](https://prospeo.io/s/data-axle-pricing-reviews-pros-and-cons); [FullEnrich](https://fullenrich.com/content/data-axle-pricing)
- Salesgenie HVAC page: claims "24/7 updates from hundreds of trusted sources" and "An independent audit of 100,000+ records showed a 95% confidence level" (general claim, not HVAC-specific; audit not identified); no HVAC count or prices on page. — [Salesgenie HVAC leads](https://www.salesgenie.com/hvac-leads)
- Pre-built AC-contractor email lists from list sellers (DataCaptive, InfoGlobalData, AccuDB) are priced ~$0.10-$0.50/contact per search summary; one vendor warns "most air conditioning contractor email lists sold online are recycled garbage from 2023" (vendor marketing). — [Scrap.io AC list guide](https://scrap.io/air-conditioning-contractor-email-list-guide)
- Apollo/ZoomInfo: Apollo itself built a Google Maps import for businesses "that may not appear in traditional databases" — an implicit admission of the gap. — [Apollo KB](https://knowledge.apollo.io/hc/en-us/articles/44340555852685)

### Gaps
- D&B Hoovers, Experian/Equifax business lists, BlueBook, ConstructConnect: no pricing or contractor-owner coverage retrieved in this pass. (ConstructConnect is commercial-bid focused; likely poor fit for residential service contractors — inference, not verified.)
- No independent ZoomInfo/Apollo coverage rate for small HVAC/plumbing owners found.

## 4. Industry / association / marketplace sources

### Takeaway
Association directories (ACCA etc.) are homeowner-facing locators or members-only, with no bulk export found; they're useful as a *quality/size signal* (QA-accredited, member) rather than a list source.

### Cited Findings
- ACCA runs a public "Contractor Locator" and a QA-accredited directory searched by zip+radius; the member directory is "ACCA members only!" ACCA and PHCC announced a collaboration (event discounts). — [ACCA directories](https://www.acca.org/directories); [ACCA QA directory](https://hvac-contractors.acca.org/qa-contractors); [ACCA member directory](https://members.acca.org/members/industry); [ACCA-PHCC](https://hvac-blog.acca.org/acca-and-phcc-launch-strategic-collaboration-to-strengthen-the-contracting-industry/)

### Gaps
- PHCC, IEC/NECA, NRCA directory terms and member counts; trade show attendee lists (AHR Expo etc.); ServiceTitan/Housecall Pro ecosystem lists; Angi/HomeAdvisor/Yelp/BBB export options — not retrieved. Yelp/BBB listings are typically scraped like Maps (same ToS questions).

## 5. Finding the owner's direct email/mobile once you have the company

### Takeaway
The workable 2026 stack is: Maps list → owner name from license personnel file or Secretary of State officers (or an AI web-browse of the "About" page) → waterfall email/phone enrichment → verification. Clay markets exactly this flow; coverage claims (~80%) are vendor-only.

### Cited Findings
- **Clay:** pulls Google Maps businesses (name, phone, website, ratings; up to 1,000 results per search), then a waterfall "across 150+ contact-data providers" for owner email, with Claygent browsing the business website as fallback; claims coverage rises from ~30% (one provider) to ~80%; charges credits only on a hit. Vendor claims, not independently tested. — [Clay: find local companies](https://www.clay.com/tools/find-local-companies); [Clay: find owner of company](https://www.clay.com/tools/find-owner-of-company); [Clay community thread on Google Maps owner emails](https://community.clay.com/x/support/j5afxzcebisg/best-practices-for-finding-business-owner-emails-f)
- **OpenCorporates (Secretary of State officer data):** API and bulk SFTP include officers; bulk by region (US) with monthly/quarterly updates; pricing mostly custom (third-party figures conflict: £1,200/month vs £2,250/year Essentials). — [OpenCorporates pricing](https://opencorporates.com/pricing/); [OpenCorporates delivery](https://knowledge.opencorporates.com/knowledge-base/which-delivery-mechanism-is-right-for-you/)
- Apify waterfall enrichment actor exists; notes it does not guarantee inbox delivery. — [Apify waterfall enrichment](https://apify.com/ryanclinton/waterfall-contact-enrichment)

### Legal cautions
- **TCPA:** cell phones are generally treated as residential even if used for business; autodialed or prerecorded calls to cells need prior express written consent; "business-to-business" is "not a blanket exemption — cell phones, DNC requests, and state laws still apply." Live, manually dialed calls carry the least risk. (Vendor blogs, not legal advice.) — [Cleverly TCPA checklist, Oct 27 2026](https://www.cleverly.co/blog/tcpa-compliance-checklist); [Wipfli on TCPA and B2B](https://www.wipfli.com/insights/articles/does-tcpa-apply-to-b2b-marketing-key-rules); [Skipcall, TCPA changes Nov 2026](https://skipcall.io/en/blog/tcpa-rule-changes-november-2026)
- **Florida "mini-TCPA" (§501.059):** 2021 amendment required prior express written consent for automated sales calls/texts, created a private right of action; calling-hour limits 8am-8pm. Whether it reaches B2B calls was not clearly settled in sources read. — [Florida Statutes 501.059](https://www.flsenate.gov/laws/statutes/2024/501.059); [Carlton Fields](https://www.carltonfields.com/insights/publications/major-changes-to-florida-s-telemarketing-statutes)
- Skip-tracing tools (consumer mobile data): not researched in detail; the TCPA/state-law exposure above applies directly to mobiles obtained that way (inference).

### Gaps
- No independent accuracy test of owner-mobile data for contractors from any vendor.
- CAN-SPAM requirements not separately sourced here (general knowledge: B2B cold email allowed with opt-out, physical address, truthful headers).

## 6. Practitioner evidence

### Takeaway
Direct Reddit quotes could not be collected (reddit.com blocked to the fetch tool; searches returned no threads). What was found: the common practitioner workflow is Maps/Apify → website email regex → optional Apollo person lookup, sold widely as n8n/Gumroad templates; and one documented failure mode of Apollo-sourced plumber lists.

### Cited Findings
- Substack post (Jul 14, 2025): author "scraped 800+ plumbers using apollo," ~45% open ("400+ opens"), **0 replies**, ~270 emails/day across 9 inboxes, no follow-ups; lessons: make pain concrete (missed-call cost), give proof, follow up. — [itteba Substack](https://itteba.substack.com/p/i-emailed-800-plumbers-and-got-0)
- Many Gumroad/n8n products sell the same flow (Google Maps via Apify/Places → scrape site emails → optionally search Apollo for people → AI-written email), with claims like "Less Than $0.09 Each" per lead (unverified marketing). — [Gumroad example](https://jakebhatt.gumroad.com/l/aggll); [Gumroad n8n workflow](https://mrinkome.gumroad.com/l/google-maps-leads-scraper-n8n-workflow)

### Gaps
- No verbatim r/coldemail, r/sales or r/HVAC quotes obtained. A follow-up via a browser session or Reddit API is needed for owner complaints about cold calls.

## 7. Google Maps terms-of-service / scraping risk

### Takeaway
Google's terms prohibit mass downloading and using Maps to build business-listing databases; scraping is a contract/ToS risk borne mainly by the scraper vendor and account, not a criminal one under current US case law (inference — case law not researched here). Using the official Places API has its own caching limits.

### Cited Findings
- Google Maps end-user Additional Terms (last modified January 27, 2026) prohibit, among other things, mass downloading or bulk feeds of content and using Maps to create business-listing databases. — [Google Maps end-user terms](https://www.google.com/intl/en_AU/help/terms_maps.html)
- Maps Platform Service Specific Terms allow only limited caching (e.g. place_id may be cached; other content has time limits). — [Maps service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms/)

### Gaps
- Exact current clause wording not quoted verbatim from the page (summarized by search tool); hiQ v. LinkedIn / Meta v. Bright Data style case law not reviewed.
