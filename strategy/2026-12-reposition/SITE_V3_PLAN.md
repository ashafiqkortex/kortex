# Site v3: problems first, work across the business, process in detail (Asim, 3 Dec 2026)

## His ask (3 Dec)
"we only have one thing to show and it looks like we only did one work" — show the friction we solved across many
business operations: team intelligence (rooms; show what it does, not the name), legal case vault (KSA-Cases:
documents per case, encrypted, two-step login, local LLM so legal data never leaves), deal truth (SmartCRM / truth
ledger: deal intelligence, large-deal follow-ups, project truth), financial view + approval chains (FT), the automated
customer-support loop with the autonomy ladder (prepares the fix, comes back for a decision; autonomous above the
white paper's confidence until it fails). Use the NEW code the TF coordinator is building. "Our work" by industry or
area. A process page in extreme detail with pictures. Update SDR + GTM messaging. Journey: problems first, agents /
customer service come inside the solution. Industries: contractors, legal, accounting firms, sales orgs, business ops.

## Structure (proposed)
1. Home: pain -> how we solve it (business areas) -> proof -> process -> two offers.
2. What we solve (by business area, each = pain, what the platform does, the work behind it, what it does NOT do):
   Revenue & deals · Finance & approvals · Legal & documents · Team knowledge ("everyone works from the same facts") ·
   Customer support · Field & operations. Agents / customer service / receptionist / SDR pages stay for search and are
   linked from inside these areas as "how this part is built".
3. Industries: Contractors · Legal · Accounting firms · Sales organisations · Business operations. Each = their
   pains + which areas + which work.
4. Our work: ~6 pieces. Hot & Cold (client) + legal case vault (built for a client, anonymised, sample data) + four
   pieces built and run in our own software (team knowledge, deal truth, financial view & approvals, support loop +
   autonomy ladder). Each: the friction, what we built, screenshots (sample data, product names removed), what it does
   for a customer, measured numbers labelled "built and run by us, not client results".
5. Our process (extreme detail, pictures): the 7 steps with the actual artefacts at each (baseline sheet, decision
   table with monthly AI cost, test report on real files, approval map + action log, source trail, monthly report,
   autonomy ladder), what the client does at each step, what they receive.
6. SDR kit + GTM messaging (strategy/2026-12-reposition/sdr-kit, plan.html) rewritten to the same story.

## Rules carried
Never name TrueForecast, Mauji, Hyperfence products or the client behind the legal vault. Sample data only on every
screenshot. Screenshots from test copies on build servers, never his Chrome, never live customer data. TF is
hands-off: read code and records only, no TF writes, no Mauji writes from TF folders. Every capability claim read
from current code, not recall.

## Order
A. Discovery (read-only): current capability + proof per piece from the new code -> research-2026-12-03/WORK_INVENTORY.md
B. IA + pages on preview (areas, industries, our work x6, process).  C. Screenshots when the coordinator's test copy
has the features.  D. SDR/GTM update.  E. Independent checker, preview, his look, go live on his yes.

## Decided (3 Dec 2026, applied as recommendation; Asim can reverse any time)
- The four pieces from our own software are labelled "Built and run in our own software. Not client results."
  Reverse by: editing this line and the label constant on the work pages.
- The legal case vault (hyperfence.com/KSA-Cases, a legal platform for case evidence; Asim 3 Dec: built because his own
  companies had these problems) is labelled "Built and in use on a real legal matter. Names and data withheld.",
  sample data only on screen. Reverse by: changing this line.

## Added 3 Dec: Mauji's 600+ items as a source (his ask)
Read-only sweep -> research-2026-12-03/MAUJI_FOR_CUSTOMERS.md: customer-relevant capabilities in buyer words, live vs
planned, scenarios per industry, top 8 to feature. Feeds the "What we solve" areas, industry pages and the process
page. Only live items may be shown as work; planned items may appear only as "what we can build". Mauji never named.

## Facts that change what we may say (sweeps of 3 Dec; WORK_INVENTORY.md, MAUJI_FOR_CUSTOMERS.md)
- Legal case vault: live since 27 Nov with passkey sign-in, invite-only entry, Arabic/English, sealed read-only evidence.
  NOT true today: "local LLM, legal data never leaves" (AI steps call a hosted model) and "encrypted at rest" (no code
  found). Site describes only what is true; local AI + encryption are "what we can build for you".
- TrueForecast pieces: built and walked on a test copy with fake companies, not live for a customer (production on hold).
  Label: "Built and tested in our own software. Not client results." Never "live".
- Autonomy: paper "Earned Autonomy for AI Systems" (unpublished): promotion by outcome counts, error rates and a named
  human yes, demotion on failure. No single threshold. Support queue built, not connected.
- Mauji: 23 customer capabilities, 17 running in our own use, none with outside customers. Not claimable: earned
  autonomy as a client feature, two AI reviewers as a client feature, self-repair, spending caps, "zero hallucination".

## URL map (v3)
/v1/solutions (hub) + /v1/solutions/{revenue,finance,legal,knowledge,support,operations}
/v1/work (hub) + /v1/work/{field-operations (Hot & Cold), legal-case-vault, team-rooms, deal-truth, finance-approvals,
  support-loop}
/v1/industries (hub) + /v1/industries/{contractors,legal,accounting,sales,operations}
/v1/process (the seven steps in detail)
Visuals: no stock, no AI images, no visible placeholders. Use coded sample-data panels (like the home hero evidence),
labelled SAMPLE DATA, until real screenshots replace them.

## Step F (Asim 3 Dec): after the site and change list are final
Deep research per industry (Reddit + other forums, Codex web-search route, quotes spot-checked by a fresh session):
contractors, legal, accounting firms, sales organisations, business operations. His reason: "each of my companies had
these issues and it solved the problems for me, but we have to see what other problems people are complaining about
for each industry". Output feeds new pains into the work pages, industry pages and the whole site.

## Vault proof (Asim 3 Dec): "check the box that it works"
The vault demo proves we thought of local AI + an encrypted vault and implemented it. Speed is not a claim and is never
called slow anywhere: customers get their own hardware (more memory, GPUs), the model of their choice and their own
encryption choices. Site copy says what it does and that it runs; performance is sized per customer in the proposal.
