# SDR contact data: accuracy evidence and US law (as of 9 Dec 2026)

> **Not legal advice.** These are research notes for a one-SDR outbound plan aimed at US trade contractors (HVAC, plumbing, electrical, roofing), run from Maryland. Before calling or texting at volume, have a TCPA lawyer check the final process. Every law item below carries a source. Anything marked **UNVERIFIED** was not confirmed in a primary source during this session.
>
> Method: about 25 web searches and fetches on 9 Dec 2026. **Reddit could not be fetched directly** (the fetch tool is blocked), so no Reddit thread was read first-hand. Every "Reddit says" figure below comes through a vendor blog and is labelled that way.

---

## A1. Is there any independent head-to-head accuracy test of the vendors?

### Takeaway
No neutral, large-sample, published benchmark exists. Nearly every head-to-head was run by a competing vendor (Amplemarket, Cleanlist, Lusha, Prospeo, FullEnrich, BounceZero) or by an undisclosed practitioner blogger. Across sources, reported hard-bounce rates for unverified exports from single vendors fall roughly between 6% and 30%. The only defensible number is the one you measure yourself on your own contractor list, using one shared verifier.

### Cited Findings
- **Cleanlist (a competitor, March 2026).** Tested 1,000 anonymised B2B leads, 200 in each of 5 verticals (SaaS, manufacturing, healthcare, financial services, professional services). ZoomInfo scored **84% email match and 67% mobile match**. Apollo scored **78% email and 41% mobile**. The post does not define "match", and none of the verticals is a trade. Cleanlist sells its own enrichment. — [Cleanlist, Apollo vs ZoomInfo](https://www.cleanlist.ai/blog/2026-03-07-apollo-vs-zoominfo)
- Lusha's own blog repeats the Cleanlist test and says part of it was "hand-verified". Lusha's separate in-house test of 322 contacts reports "work email hit rate 100%, mobile phone hit rate 97.5%", where a hit means only that some value was returned. That is a self-test and measures returns, not correctness. — [Lusha blog](https://www.lusha.com/blog/b2b-data-accuracy-compared/)
- **EmailWarmup test.** Hard bounces: ZoomInfo 13.7%, Lusha 11.4%, Apollo 17.9%. Sample size is not disclosed. — [EmailWarmup](https://emailwarmup.com/blog/email-statistics/best-b2b-data-providers-for-deliverability-accuracy/)
- **BounceZero export study.** Apollo exports were **5.8% invalid plus 18.4% catch-all**. ZoomInfo was about 22% (same metric family). BounceZero says its other rows are estimates. BounceZero sells verification. — [BounceZero](https://bouncezero.io/b2b-contact-database-provider)
- **Amplemarket (a competitor).** Cites "users reporting 15%+ bounce rates for ZoomInfo and 20–30% for Apollo" and admits these are not independently verified. It also says it is the only vendor that publishes a measured bounce rate. — [Amplemarket](https://www.amplemarket.com/blog/best-b2b-contact-databases); [Amplemarket accuracy claims](https://www.amplemarket.com/blog/b2b-data-accuracy-claims-verifiability)
- **Vendor self-claims.** Apollo's help centre says verified emails have "an accuracy rate of 91%" and gives the remaining ~9% several causes. Another Apollo help page says "email match rate of 84% and an accuracy rate of more than 90%". Apollo also says third-party checkers wrongly flag its emails as "unverifiable" because they sit on catch-all domains. — [Apollo: How Apollo verifies emails](https://knowledge.apollo.io/hc/en-us/articles/10826699994381-How-Apollo-Verifies-Emails); [Apollo: Troubleshoot bounced emails](https://knowledge.apollo.io/hc/en-us/articles/4409227148045-Troubleshoot-Bounced-Emails)
- **Practitioner test of waterfalls (dev.to "Zackrag", posted 2 July, year not shown; no affiliation disclosed but heavy vendor linking).** The same 350 US prospects (VP/Director level, SaaS companies with 50–500 staff) went through four configurations. A hit meant "email found + passes ZeroBounce verification as valid (not catch-all, not risky)". Bounce was measured on a **60-email send**:
  - Apollo only: 61% find, **8.3% bounce**
  - Apollo→PDL: 72% find, 9.1% bounce
  - Apollo→PDL→Hunter: 79% find, 11.2% bounce
  - Clay with four providers: 83% find, **13.8% bounce**

  The author's verbatim theory is that the tail of a waterfall "tends to be stale data". On small companies, enrichment vendors "cover the founder of a 6-person startup poorly". — [dev.to waterfall test](https://dev.to/zackrag/waterfall-enrichment-in-2026-i-tested-4-provider-configs-against-the-same-350-prospects-30nf)
- **Same author, separate 500-contact test.** "Using Clay to chain Apollo first, fall through to PDL on misses, then Hunter.io as a final pass, I matched 87% of my 500 contacts at 85% deliverability. 74% effective hit rate against 58% for Apollo alone." — [dev.to 7-tool test](https://dev.to/zackrag/i-tested-7-b2b-email-enrichment-tools-against-500-real-leads-the-numbers-9po)
- **Waterfall vendor claims (self-reported).** FullEnrich claims "under 1% bounce rate on DELIVERABLE emails (~2% bounce), ~9% on HIGH_PROBABILITY catch-all emails" with triple verification. — [FullEnrich](https://fullenrich.com/content/waterfall-enrichment-tools). Prospeo claims a 92% match rate and bounce under 5%. Its chart puts Clay waterfalls at ~10–14% bounce, labelled only "Practitioner test", with no source. — [Prospeo](https://prospeo.io/s/email-enrichment-tool). Findymail advertises an under-5% bounce guarantee with credit refunds (seen in a promotional comparison, not checked on Findymail's own terms page).
- **US mobile coverage, third-party review.** Teams running US B2B lists report "email coverage in the 70-85% range and mobile coverage in the 40-60% range". — [Tomba review of FullEnrich](https://tomba.io/blog/fullenrich-reviews)

### Inferences
- Two practitioner signals point the same way: each extra waterfall layer lifts find rate but also bounce rate. "Waterfall = more coverage" is true; "waterfall = cleaner" is not, unless a strict verifier sits at the end.
- Owner-operated contractors are close to the worst case for these databases. They have few staff, little LinkedIn presence, and often use Gmail or Yahoo addresses or a catch-all domain. Coverage and accuracy will likely sit below the SaaS-heavy test samples above. That is an inference; no test of trades contractors was found.
- Practical test design: take 300–500 real contractor owners, run them through 2–3 tools, verify all results with one verifier, send a small warmed batch, and record bounce, mobile connect and "right person" rate.

### Gaps
- No test of any vendor on trades or home-services SMB owners.
- No independent figures for Seamless.AI, Cognism, RocketReach, UpLead, BetterContact or Findymail accuracy in 2026.
- No independent **mobile connect rate** test (right person answers) for any vendor. All mobile figures are "match/hit" rates, meaning a number was returned.
- **Job-title freshness**: Cleanlist says it measured "job title accuracy", but the figures were not retrieved.

---

## A2. What do practitioners say (Reddit, HN, G2)?

### Takeaway
Primary Reddit threads could not be read (fetch is blocked), so no verbatim Reddit quote with a link and date can be given honestly. Secondhand reports agree that Apollo's emails often bounce well above its claim when sent without extra verification, and that its phone numbers are weak, especially for small companies.

### Cited Findings
- Vendor blogs cite an r/coldemail test in which a user saw **32–38% bounces** on leads run through NeverBounce and then sent. The original thread was not found or confirmed. — reported via [Prospeo: Apollo accuracy](https://prospeo.io/s/apollo-io-accuracy) (a competitor)
- Prospeo says G2 and Reddit users estimate Apollo's real accuracy at **65–80%**. This is secondhand and comes from a competitor. — [Prospeo](https://prospeo.io/s/apollo-io-accuracy)
- A dev.to author says Apollo reported a 4.2% "bounce rate" on their own list, which their SMTP logs contradicted. — [dev.to](https://dev.to/zackrag/outbound-email-bounce-rate-explained-for-b2b-smtp-codes-isp-blocks-and-what-apollo-isnt-telling-p10)
- A review blog says Apollo's problems include "wrong emails and disconnected phone numbers", concentrated "at smaller or niche companies", and calls the pattern consistent across G2, Capterra, Trustpilot and r/coldemail. — [Salesgear Apollo review](https://www.salesgear.io/blog/apollo-io-review/) (a competing tool vendor)
- Cost note from the same review: on Apollo, "a verified email costs one credit, a phone number costs eight credits". — [Salesgear](https://www.salesgear.io/blog/apollo-io-review/)
- Apollo's own help centre says a "Not connected" result means the number was bad, missing or out of service, and that some numbers are blocked by its telephony provider for fraud risk. — [Apollo help: calls](https://knowledge.apollo.io/hc/en-us/articles/4734516058893-Make-Calls-with-Local-Phone-Numbers-from-the-Dialer)
- Seamless.AI's Trustpilot rating is about **1.2/5**, and reviewers mainly complain about auto-renewal and cancellation. — [Trustpilot Seamless](https://www.trustpilot.com/review/seamless.ai)

### Inferences
- Treat any database's "verified" badge as a first-pass filter. A separate verifier is a must before sending.

### Gaps
- **No first-hand Reddit or HN quotes**, because reddit.com is blocked for the fetch tool. To fill this gap, run the `forum-research` skill or read threads in a browser: r/coldemail, r/sales, r/salesdevelopment on "Apollo bounce", "Apollo phone numbers", "data for local businesses".
- No G2 review text was pulled verbatim.

---

## A3. Known incidents: breaches, lawsuits, BBB patterns

### Takeaway
Apollo had a large breach in 2018. ZoomInfo settled right-of-publicity class actions for about $26–29M. Apollo, ZoomInfo's Datanyze and Seamless.AI have all been sued under state publicity or telemarketing-fraud laws for using people's profiles to sell subscriptions. Seamless.AI has an F-rated, complaint-heavy BBB profile centred on auto-renewal. None of this is about the buyer's legal exposure. It bears on vendor trust and contract terms.

### Cited Findings
- **Apollo breach (2018).** Have I Been Pwned loaded about **126 million unique email addresses** sent by researcher Vinny Troia. Reporting put the total at about 9 billion data points (names, employers, titles, locations). Apollo said no passwords, SSNs or financial data were exposed. — [Have I Been Pwned: Apollo](https://haveibeenpwned.com/breach/Apollo); [databreaches.net, 1 Oct 2018](https://databreaches.net/2018/10/01/sales-engagement-startup-apollo-says-its-massive-contacts-database-was-stolen-in-a-data-breach); Sysinfo lists the breach date as 2018-07-23 and the count as 125,929,660 — [sysinfo.org](https://sysinfo.org/breaches/apollo.io.html)
- **Apollo lawsuits.** *Hartz v. Zenleads* (Illinois, 2023) claims Apollo "unlawfully used without consent Illinois residents' personal information to advertise paid monthly subscriptions". A separate Colorado suit, *Cochrane v. ZenLeads d/b/a Apollo.io*, claims violations of Colorado's Prevention of Telemarketing Fraud Act. — [ClassAction.org](https://classaction.org/news/apollo.io-profited-from-illinois-residents-personal-data-without-consent-class-action-says); [Legal Newsline](https://legalnewsline.com/northern-california-record/plaintiff-alleges-data-broker-violated-telemarketing-fraud-act/article_c74d74fd-19b5-51c8-8ee5-61e22da1c34d.html). The outcomes were not verified.
- **ZoomInfo.** Disclosed a proposed settlement of right-of-publicity class actions estimated at **$26–29 million**, paying 3% of statutory damages per eligible class member in Illinois, California, Indiana and Nevada. ZoomInfo "continues to believe that its practices comply with state law and are protected by the First Amendment". — [The Columbian, 27 Feb 2024](https://www.columbian.com/news/2024/feb/27/vancouver-tech-company-zoominfo-proposes-settlement-of-up-to-29-million-in-right-to-publicity-lawsuits/); [ZoomInfo 8-K](https://www.sec.gov/Archives/edgar/data/1794515/000179451524000041/zi-20240224.htm). Its 2025 10-Q lists a **26 June 2025** putative class action against its subsidiary Datanyze in Colorado under the Prevention of Telemarketing Fraud Act. — [ZoomInfo 10-Q Q2 2025](https://www.sec.gov/Archives/edgar/data/1794515/000179451525000167/zi-20250630.htm). Final approval of the settlement was not verified.
- **Seamless.AI.** *Plowman v. Seamless Contacts* (DuPage County IL, case 2025CH000163) settled for **$1,125,000**; Seamless denies wrongdoing. Its BBB profile shows "78 complaints filed with BBB in the last 3 years, 21 in the last 12 months" and is reported as **F-rated, not accredited**. Complaints describe auto-renewal after attempted cancellation, a 60-day cancellation window, and referral to collections. — [Supered review](https://www.supered.io/blog/seamless-ai-review/); [BBB complaints page](https://www.bbb.org/us/oh/columbus/profile/sales-lead-generation/seamlessai-0302-70104676/complaints). No filed auto-renewal class action was found.
- A **2025 Apollo-related breach listing** (Heroic "DarkHive", 27 May 2025) exists, but it was not verified and may be a re-circulation of old data. — [heroic.com](https://heroic.com/darkhive-breaches/apollo-io-2025-data-breach/)

### Inferences
- Contract hygiene matters: buy monthly where possible, diarise any renewal-notice window (Seamless reportedly requires 60+ days), and pay by a card that can be cancelled.

### Gaps
- Not verified: Lusha, Cognism, RocketReach or UpLead incidents; the status of the Apollo suits; final approval of the ZoomInfo settlement; whether any state attorney general has acted on Seamless.

---

## A4. Email deliverability realities

### Takeaway
Keep hard bounces under about 2%, which is industry consensus rather than a Google or Yahoo published number. About 1 in 5 B2B domains are catch-all, and catch-all addresses bounce far more often. Gmail's hard limit is on **spam complaints**: under 0.1% is the target, and 0.3% is the line. Small contractor domains make catch-all and stale-address risk worse.

### Cited Findings
- **Google (primary source).** Keep the user-reported spam rate "below 0.1%" and never reach "0.3% or higher". Bulk senders above 0.3% are "ineligible for mitigation" until they stay below 0.3% for 7 consecutive days. Senders of **more than 5,000 messages a day** must support one-click unsubscribe for marketing mail and process unsubscribes within two days. Enforcement is "gradual and progressive"; non-compliant mail may be rejected or sent to spam. — [Google Email sender guidelines FAQ](https://support.google.com/mail/answer/14229414?hl=en); [Google Email sender guidelines](https://support.google.com/a/answer/81126)
- **Catch-all prevalence.** "22.8% of unique B2B domains exhibit catch-all behavior at the SMTP edge" (BounceZero's own data, 50M+ emails; a vendor). — [BounceZero](https://bouncezero.io/blog/catch-all-domains-cold-email-strategy). Hunter: accept-all addresses are "27 times more likely to bounce than standard email addresses" (vendor test). — [Hunter verification guide](https://hunter.io/email-verification-guide/accept-all-catch-all)
- **Bounce thresholds (no primary source).** Smartlead: 2–5% means investigate; above 5% means pause. — [Smartlead](https://www.smartlead.ai/faq/bounces-and-bounce-protection). Hunter calls 2% the recommended threshold. — [Hunter](https://hunter.io/email-verification-guide/email-verification-best-practices). Apollo says under 2% in general, and under 5% for cold email. — [Apollo insights](https://www.apollo.io/insights/whats-a-reasonable-benchmark-for-email-bounce-rates-when-using-a-paid-data-provider)
- Common advice is to pilot 5–10% of the catch-all segment and track its bounce rate separately. — [BounceZero](https://bouncezero.io/blog/catch-all-domains-cold-email-strategy)

### Inferences
- For contractors: verify every address with one independent verifier (ZeroBounce, NeverBounce or MillionVerifier). Send only to "valid". Put catch-all and "risky" addresses in a separate, tiny, throttled pilot, or reach them by phone instead. Send cold mail from secondary domains, never kortexconsulting.com.
- One SDR sending by hand stays far below Gmail's 5,000/day bulk-sender line. The spam-complaint limit still applies at any volume.

### Gaps
- Yahoo's sender requirements were not fetched (assumed similar to Google's; **UNVERIFIED**).
- No primary-source data on catch-all prevalence among trades contractor domains specifically.
- ZeroBounce, NeverBounce and MillionVerifier accuracy was not compared.

---

## B1. TCPA: calling and texting mobile numbers for B2B sales

### Takeaway
The safest one-SDR model is a **human dialling by hand, live voice only, no prerecorded or AI voice, and no texts without prior consent**. Scrub every number against the National DNC Registry (data no more than 31 days old) and an internal do-not-call list, and call only between 8am and 8pm in the called party's time zone, because Maryland, Florida and others are stricter than the federal 9pm. Mobiles of owner-operators are treated as residential for DNC purposes in many courts and under the FCC's own rule. A "B2B" label is not a safe harbour.

### Cited Findings
- **Autodialer and artificial voice to mobiles.** 47 CFR 64.1200(a)(1)(iii) bars calls "using any automatic telephone dialing system or an artificial or prerecorded voice" to "any telephone number assigned to a … cellular telephone service" without prior express consent (emergencies excepted). This applies whether the mobile is business or personal. — [47 CFR 64.1200, eCFR via Cornell LII](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **Autodialer definition, *Facebook v. Duguid* (2021).** An ATDS must have the capacity to use a random or sequential number generator to store or produce numbers. This narrows the federal definition, so a click-to-call or power dialer working from a list is generally not an ATDS federally. **UNVERIFIED here**: the opinion text (592 U.S. ___, 141 S. Ct. 1163) was not fetched; this point is from background knowledge and secondary mentions.
- **AI voice = "artificial".** FCC Declaratory Ruling FCC 24-17 (adopted 8 Feb 2024, CG Docket 23-362) found that calls made with AI-generated voices, including "voice cloning", are "artificial" under the TCPA, so prior express consent rules apply. Orrick notes the FCC "did not actually ban the use of the technology altogether"; the consent rules apply. — [FCC news release](https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal); [FCC 24-17](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf); [Orrick](https://www.orrick.com/insights/2024/02/Did-the-FCC-Really-Ban-AI-Generated-Voice-Calls-No-But-Restrictions-Apply)
- **Calling hours.** No telephone solicitation to residential subscribers "before the hour of 8 a.m. or after 9 p.m." local time at the called party's location. — [47 CFR 64.1200(c)(1)](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **National DNC.** No solicitations to a "residential subscriber who has registered his or her telephone number on the national do-not-call registry". The safe harbour requires written procedures, trained staff, a recorded list of numbers not to call, and registry data obtained "no more than 31 days prior to the date any call is made". — [47 CFR 64.1200(c)(2)](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **Wireless numbers covered.** 64.1200(e) applies (c) and (d) to telephone solicitations "or text messages to wireless telephone numbers". — [47 CFR 64.1200(e)](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **Internal DNC list (64.1200(d)).** Requires a written policy available on demand, staff training, opt-outs honoured within 10 business days, and records kept for 5 years. — [47 CFR 64.1200(d)](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **"Telephone solicitation" definition (64.1200(f)(15)).** Excludes calls to persons with prior express invitation or permission, or with an **established business relationship**, and calls by or for tax-exempt nonprofits. A cold first call to a contractor owner has neither. — [47 CFR 64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200)
- **Business mobiles and DNC: unsettled.** The FCC treats registered wireless numbers as presumptively residential. *Anthony v. Brian Marketing Group* (S.D. Fla.) reportedly held the FCC exceeded its authority in treating registered cell subscribers as residential. *Chennette v. Porch.com* concerned business or mixed-use cell phones. Sources disagree on that court and holding, and the opinions were not read. A 2026 ruling reportedly read the term broadly to include wireless users. — [Legal500](https://www.legal500.com/intelligence/united-states/consumer-protection/important-dnc-list-tcpa-ruling); [NatLawReview](https://natlawreview.com/article/step-right-direction-new-case-holds-tcpa-doesn-t-apply-to-business-cell-phones-don-t); [receivablesinfo, 6 May 2026](https://receivablesinfo.com/2026/05/06/tcpa-text-messages-cell-phones-do-not-call-liability/). **UNVERIFIED against the opinions.**
- ***McLaughlin Chiropractic v. McKesson* (US Supreme Court, 20 June 2025, 6–3).** District courts in private TCPA suits are **not bound** by FCC interpretations of the TCPA. This cuts both ways: FCC positions such as "wireless = residential" can now be challenged, but helpful FCC positions are no longer a shield. — [Cornell LII case page](https://www.law.cornell.edu/index.php/supct/cert/23-1226); [Foley](https://www.foley.com/insights/publications/2025/06/the-supreme-court-reins-in-agency-power-again-what-mckesson-means-for-tcpa-litig/); [Cooley](https://www.cooley.com/news/insight/2025/2025-06-24-scotus-continues-to-limit-authority-of-regulatory-agencies-by-empowering-district-courts-to-reject-fcc-interpretations)
- **One-to-one consent rule is dead.** In *Insurance Marketing Coalition v. FCC* (11th Cir., No. 24-10277, 24 Jan 2025), the court vacated the one-to-one consent and "logically and topically related" requirements: "[t]he TCPA requires only 'prior express consent'—not 'prior express consent' plus." It was remanded to the FCC. — [Morrison Foerster](https://www.mofo.com/resources/insights/250130-eleventh-circuit-vacates-fcc-s-tcpa-one-to-one-consent-rule); [Kelley Drye](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/eleventh-circuit-vacates-tcpa-11-consent-rule). No sign was found of the FCC reviving it.
- **Revocation of consent (64.1200(a)(10)).** A called party may revoke consent by any reasonable means, honoured "within a reasonable time not to exceed ten business days". — [47 CFR 64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200). The "revoke-all" part was waived to 11 Apr 2026 and then to **31 Jan 2027** (DA 26-12, 6 Jan 2026). A later FCC order narrowing "revoke-all" was reportedly published in the Federal Register on 26 Oct 2026, effective **25 Nov 2026**. — [FCC DA 26-12](https://docs.fcc.gov/public/attachments/DA-26-12A1.pdf); [Hunton](https://www.hunton.com/insights/legal/portion-of-tcpa-global-revocation-rules-further-extended-now-effective-january-2027); [Troutman, 17 Sep 2026](https://www.troutman.com/insights/fcc-revises-tcpa-revocation-of-consent-rules-that-were-set-to-go-into-effect-in-january/); [NatLawReview overhaul](https://natlawreview.com/article/fcc-adopts-overhaul-tcpa-consent-revocation-rules-revoke-all-narrowed-exclusive-opt). **The 25 Nov 2026 effective date was not confirmed** in the Federal Register.
- **Texts.** Marketing texts sent with autodialer-type technology need prior express (written) consent, and texts to wireless numbers fall under DNC rules per 64.1200(e). Cold marketing texts to scraped mobiles are the highest-risk activity in this whole plan. — [47 CFR 64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200)

### Inferences
- Federally, a human-dialled, live-voice call is not an ATDS or artificial-voice call. The main remaining federal exposure is **DNC**: a contractor's mobile on the National DNC list, called twice in 12 months, gives a private right of action. The statute's per-violation damages are not re-verified here.
- Do not use AI voice agents, ringless voicemail or prerecorded drops for cold outreach without prior express consent.

### Gaps
- The FTC Telemarketing Sales Rule's business-to-business exemption (16 CFR 310.6(b)(7)) and its scope after 2024 amendments: **UNVERIFIED**, not fetched. It governs the FTC rule only, not the FCC TCPA DNC rule.
- Primary opinions in *Anthony*, *Chennette* and the 2026 texts-as-calls ruling were not read.

---

## B2. State mini-TCPAs (Maryland, Florida, Oklahoma)

### Takeaway
Kortex is in Maryland, and Maryland's 2024 law is broader than the TCPA. It requires prior express written consent for marketing calls or texts made with an undefined "automated system", sets 8am–8pm hours, and caps contact at 3 per 24 hours. A Maryland violation is an unfair or deceptive practice under the Maryland Consumer Protection Act. Florida's law (amended 2023) is similar but narrower after amendment. Oklahoma's law is modelled on Florida's but was **not verified** here.

### Cited Findings
- **Maryland Stop the Spam Calls Act** (SB 90, Ch. 413, 2023; effective 1 Jan 2024): prior express written consent for marketing calls and texts using "an automated system for the selection or dialing of numbers"; calls and texts only between **8:00 a.m. and 8:00 p.m.** at the called party's location; **no more than three** calls or texts to the same person in 24 hours on the same subject; enforced under the Maryland CPA. — [Maryland Ch. 413 (enrolled text)](https://mgaleg.maryland.gov/2023RS/chapters_noln/Ch_413_sb0090E.pdf); [Kelley Drye](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/marylands-new-telemarketing-law-now-in-effect). Kelley Drye notes the "automated system" term "is not defined by the Maryland law and thus is broader than the Telephone Consumer Protection Act's definition". — same source. The "reply STOP first, then 15 days" text rule appears in summaries of the Florida amendment; whether Maryland has an equivalent is **UNVERIFIED**.
- **Florida FTSA** (Fla. Stat. 501.059, amended by HB 761, signed 25 May 2023). An autodialer must now both "select and dial" numbers. A text claim requires the plaintiff to reply "STOP" first and is actionable only if texts continue **more than 15 days** after. "Signature" was broadened. Florida also limits calling hours (8am–8pm) and caps calls at 3 per 24 hours. Those two points are from secondary summaries and **UNVERIFIED** in the statute text here. — [Florida Senate HB 761 bill summary](https://flsenate.gov/Committees/BillSummaries/2023/html/761); [Laws of Florida 2023-150](https://laws.flrules.org/2023/150); [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2023/06/alerts-otherindustries-dpc-florida-amends-mini-tcpa)
- **Oklahoma Telephone Solicitation Act (2022)**: no primary source retrieved. **UNVERIFIED.**

### Inferences
- The binding rule should be the strictest state that applies. Call 8am–8pm in the **recipient's** time zone, make no more than 3 attempts per person per 24h, and use no automated dialer selection anywhere, given Maryland's undefined "automated system". Because Kortex is a Maryland seller, Maryland exposure is likely regardless of where the recipient sits. That is an inference about jurisdiction; confirm with counsel.

### Gaps
- Oklahoma, plus other states with their own DNC lists or registration duties for telemarketers (e.g. some states require telemarketer registration or bonds, with B2B exemptions that vary): **not researched**.

---

## B3. CAN-SPAM, state privacy and data-broker law, Gmail/Yahoo rules

### Takeaway
Cold B2B email is legal in the US under CAN-SPAM (opt-out, not opt-in), as long as headers are truthful, subject lines are not deceptive, the mail is identified as an ad, it carries a physical postal address, and it has a working opt-out honoured within 10 business days. California's Delete Act DROP platform has been live for data brokers since 1 Aug 2026. Contact data bought from brokers may shrink for Californians. A consultancy that only *buys* and uses data is generally not itself a data broker, but that is **UNVERIFIED**; see Gaps.

### Cited Findings
- **CAN-SPAM, FTC compliance guide.** "The law makes no exception for business-to-business email." Requirements: accurate header and routing information, a non-deceptive subject line, identification as an advertisement, a valid physical postal address, and a working opt-out. "You must honor a recipient's opt-out request within 10 business days." Penalty: "Each separate email in violation of the CAN-SPAM Act is subject to penalties of up to $53,088" (the inflation figure as of Jan 2024; the current figure may be higher). — [FTC CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- **California Delete Act / DROP.** Consumers could submit requests from 1 Jan 2026. Since **1 Aug 2026** registered data brokers must access DROP "at least once every 45 days" and process deletions. More than 500–600 brokers are registered (official sources differ). Public-records information is exempt. — [CalPrivacy: DROP](https://privacy.ca.gov/drop/); [CalPrivacy: about DROP and the Delete Act](https://privacy.ca.gov/drop/about-drop-and-the-delete-act/); [CPPA data brokers](https://cppa.ca.gov/data_brokers). EPIC reports more than 500,000 Californians had used DROP by 25 Aug 2026. — [EPIC](https://epic.org/?p=48000). On 13 Aug 2026 the Governor's office announced the first action under both the CCPA and the Delete Act against a data broker. — [Governor of California](https://www.gov.ca.gov/2026/08/13/icymi-california-takes-historic-action-against-data-brokers/)
- **Gmail bulk-sender rules**: see A4. — [Google FAQ](https://support.google.com/mail/answer/14229414?hl=en)

### Inferences
- For a contractor-owner wedge (mostly outside California at first), the Delete Act matters mainly as a supply-side shrink of vendor data, and as a reason to choose vendors who say how they process DROP.
- CAN-SPAM is light, but Gmail's complaint ceiling (0.3%) is the real constraint on cold email.

### Gaps
- Whether the CCPA's B2B/employee-data exemption ended on 1 Jan 2023: background knowledge says yes; **UNVERIFIED** here. Whether Kortex (under $25M revenue, not selling data) meets any CCPA threshold has not been analysed.
- Whether DROP deletions cover B2B contact records of sole proprietors: not answered by any source found.
- Yahoo's sender requirements were not fetched.

---

## B4. Practical compliance checklist for one SDR (synthesis, not legal advice)

### Takeaway
The lowest-risk setup is email-first, verified, with human-dialled live calls to numbers scrubbed against DNC, and **no cold texts and no AI or prerecorded voice**. Each item below traces to a cited rule above.

### Cited Findings (each item → its source)
1. **Scrub every phone number against the National DNC Registry**, with registry data no more than 31 days old. Get a Subscription Account Number (SAN) through the FTC registry. Treat mobiles as residential. — [47 CFR 64.1200(c)(2), (e)](https://www.law.cornell.edu/cfr/text/47/64.1200) (SAN process not fetched; **UNVERIFIED** detail)
2. **Keep an internal do-not-call list** with a written policy, train the SDR, honour opt-outs within 10 business days, and keep records 5 years. — [47 CFR 64.1200(d)](https://www.law.cornell.edu/cfr/text/47/64.1200)
3. **Dial by hand or click-to-call one number at a time.** No predictive, parallel or "automated selection" dialers, because Maryland's undefined "automated system" is broader than *Duguid*. — [Kelley Drye on MD law](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/marylands-new-telemarketing-law-now-in-effect)
4. **Live human voice only.** No prerecorded voicemail drops, ringless voicemail or AI voice without prior express consent. — [FCC 24-17](https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal); [47 CFR 64.1200(a)(1)(iii)](https://www.law.cornell.edu/cfr/text/47/64.1200)
5. **Call 8am–8pm in the recipient's local time**, with a maximum of 3 attempts per person per 24h (the Maryland/Florida-safe standard). — [MD Ch. 413](https://mgaleg.maryland.gov/2023RS/chapters_noln/Ch_413_sb0090E.pdf)
6. **No cold marketing texts.** Text only someone who has given written consent (e.g. replied "text me", or booked via a form with clear consent wording), and honour STOP at once. — [47 CFR 64.1200(a)(10), (e)](https://www.law.cornell.edu/cfr/text/47/64.1200); [FL HB 761](https://flsenate.gov/Committees/BillSummaries/2023/html/761)
7. **Email:** truthful From and subject, postal address, a clear opt-out honoured within 10 business days (in practice the same day), and send from secondary domains. Verify every address and send only "valid". Keep bounces under ~2% and spam complaints under 0.1%. — [FTC CAN-SPAM](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business); [Google FAQ](https://support.google.com/mail/answer/14229414?hl=en)
8. **Log consent and opt-outs per contact**: source of the number, scrub date, call times, and any opt-out with its date. This is the safe-harbour evidence. — [47 CFR 64.1200(c)(2)(i)](https://www.law.cornell.edu/cfr/text/47/64.1200)
9. **Vendor contracts**: prefer monthly billing, diarise renewal-notice windows, and ask the vendor how it handles DROP deletions and opt-outs. — [BBB Seamless complaints](https://www.bbb.org/us/oh/columbus/profile/sales-lead-generation/seamlessai-0302-70104676/complaints); [CalPrivacy DROP](https://privacy.ca.gov/drop/)

### Inferences
- An email-first sequence followed by a human call to verified, DNC-clean numbers is lower legal risk than phone-heavy outreach to scraped mobiles. It is also the better fit for data quality, since mobile hit rates are 40–67% at best in the tests above.

### Gaps
- The TCPA statutory damages amount and the DNC "more than one call in 12 months" private-action trigger (47 U.S.C. 227(c)(5)) were not re-fetched. **UNVERIFIED** here.
- State telemarketer registration duties: not researched.
- **Have counsel review before launching phone or SMS outreach.**
