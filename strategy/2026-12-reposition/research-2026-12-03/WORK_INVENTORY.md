# Work inventory: business friction we solved by building systems

Read-only discovery, 3 Dec 2026 (~03:15Z). Nothing was run, nothing written anywhere but this file.

**Sources, in order of trust**

1. TF code at GitHub `origin/main` **23a85d3d5** (2 Dec 2026 19:51 ET), read with `git show`/`git grep` in `~/Documents/AntiGravity/ForeCastiQ`. The local `main` checkout is stale (30 Oct), so every TF path below means `origin/main:<path>`.
2. The newest walk inventory: `~/Documents/AntiGravity/tf-mainsite-v1-20261203/website/mainsite-v1/INVENTORY.md` (commit 1aa01d6d8, 2 Dec 22:01 ET). It grades every customer journey from the 27-28 Nov test-copy walks as PROVEN, FIXED-AWAITING-RE-WALK or NOT IN THIS RELEASE, and cites file:line for each grade. Below, "INVENTORY row XX" means that file.
3. Coordinator records: `tf-records/` and memory `SESSION_STATE_tf_walk_fix_rounds.md` (top box 3 Dec 01:45Z).
4. Doctrine (`tf-doctrine`, last commit 12 Oct) and the 1-2 Dec Kortex summaries (`strategy/2026-12-reposition/deep_tf_modules.md`). These are used only for the production numbers, which I could not re-measure.

**Status vocabulary in this file**

- **LIVE (prod, dated)**: ran on TF production over real data at the date given. The two production companies are the owner's own dogfood firms, not arm's-length customers.
- **ON MAIN, WALKED**: in the release code and walked on a test copy with fake companies.
- **ON MAIN, NOT IN RELEASE**: in the code but outside the release now being prepared.
- **BUILT, NOT WIRED**: the code exists but nothing calls it.
- **DESIGNED**: a specification only.

**The fact that governs every TF claim.** Production is on an owner hold: no restarts or migrations until he answers one production list (`SESSION_STATE_tf_walk_fix_rounds.md`: "ALL RELEASE CODE MERGED, main 23a85d3d5 ... ONE production list SENT ... Waiting on his answers"). A holding page has been live on trueforecast.ai since 3 Dec 02:00Z. So nothing merged after the late-November rounds is in production yet. **"On main" never means "live for a customer."**

**Test copy and screenshots.** The walk copy ran on TF-build-02, at app `http://10.10.20.155:8000` and site `:8091/v1/`, with 9 fake companies and 74 sign-ins across 24 roles (`memory/project_tf_full_walk_27nov.md:32`). It is internal-network only, and the copy is rebuilt per round (`rebuild_and_sweep.v24.sh`). Fictional screenshots are already committed at `origin/main:site/src/proof-shots/`: deals-found, forecast-found/proof, money-approval, money-desk, money-found/proof, northwind-draft/found/proof, projects-draft/found/grade. Their `PROVENANCE.json` states `"fictional": true`, tenant "Vellora Example Studio", fixture `app/eval/evidence/fixtures/fictional_deals.json`, with "Illustrations, not live customer or business-outcome evidence". The sales kit also names the fictional demo company **"Alder Systems"** (`docs/sales/one-pagers.md`). Any new screenshot must come from that kind of fake-company copy.

---

## 1. Team intelligence rooms (TF "Rooms")

**(a) Friction, in a buyer's words.** "Sales, finance and delivery each have half the picture. To decide anything about a deal we forward emails and screenshots, and someone always sees a number they shouldn't."

**(b) What it does, step by step.**
1. A person opens a room on a deal or topic and adds colleagues. They can also add an outsider as a Guest with a named sponsor and an end date. An expired guest is refused.
2. Files posted in the room stay members-only. They are read for answers but never filed into the wider company search or deal records unless someone explicitly publishes them (`app/services/room_doc_intel.py` docstring).
3. Anyone can call the AI ("@Caddi") or "bring in" a module's view (finance, projects, sales). Each answer runs with the asker's own access, so a room never widens what anyone may see (`app/services/rooms.py:1-20`).
4. If the asker isn't entitled to a figure and an entitled person is present, the AI doesn't decide. It asks that person in the room ("share the figure, a range, or team level only?"). The grant covers that moment only, and a consent record is written (`rooms.py` "Gate 2").
5. When two modules disagree (for example, projects says a milestone slipped while finance says the invoice is clean), the room shows **both** statements and names which module owns that type of fact. It never silently picks one, and no AI is involved: the rules are deterministic and replayable (`app/services/room_arbitration.py:1-20`).
6. Outputs (answers, attachments, citations, summaries) are released only if every record they draw on is currently visible to **every** member. If that can't be checked, nothing is released (`app/services/room_source_authority.py`).
7. Rooms have threads, read markers, @mentions and an AI-spend budget per room (`room_threads.py`, `rooms_budget.py`, `RoomsAIBudgetPanel.tsx`).

**(c) Status.**
- **ON MAIN, WALKED, in the release being prepared.** RM2 (guest with sponsor and end date) and RM3 (share partner work and revoke it) are PROVEN. RM1 (thread, members, members-only files, share a figure, @Caddi answers) and RM4 (membership changes) are FIXED-AWAITING-RE-WALK (INVENTORY rows RM1-RM4). The 28 Nov re-walk found "@Caddi dropped" (high), fixed in batch CF.
- **NOT IN THIS RELEASE:** RM5, a partner or customer with a licensed workspace and its own gated AI (INVENTORY RM5).
- TF's sales kit marks Rooms "Availability: selling", but adds "there is no site proof id for Rooms yet; claims beyond what the code and tests show are UNKNOWN" (`docs/sales/one-pagers.md:33-44`, last changed 31 Oct).
- The production state of Rooms today is unverified.

**(d) Measured.** No usage or outcome measurement of Rooms was found. The walk is pass/fail only.

**(e) Screens.** `/rooms` (`app/frontend/src/pages/RoomsPage.tsx`), the room action-review panel, the shared-with-you list, the guest/sponsor admin and the AI budget panel. A static design render exists at `origin/main:design/renders/deal-room.html`. Shoot on a fake-company test copy.

**(f) Do not show.** Product names (TrueForecast, Caddi, Rooms, "brains"), the design-partner companies, and anything from production. The "contradiction between modules" mechanism is marked "flagged in the wave report as invented", so describe the behaviour and claim no first.

---

## 2. Legal case vault (hyperfence.com/KSA-Cases), CONFIDENTIAL

**(a) Friction.** "Our dispute evidence is spread across several people's mailboxes and drives, in two languages. The lawyers keep asking for 'that email' and nobody can find it fast, prove it is unaltered, or say who has seen it."

**(b) What it does** (`~/Documents/AntiGravity/Rewterz/ksa_site_v2_20261127/app.py:1-12`, `auth.py:1-10`).
1. Evidence mailboxes and drives are copied read-only, fingerprinted (sha256) and "sealed" into search indexes (session record: "WAVE 2 SEALED ... sha 76512fe6"). The site opens those indexes read-only (`app.py` `Index.db()` uses `mode=ro`).
2. **Overview per case:** deadlines, open items (answer and attach), the case's files and evidence sets. Six case pages were live per the session record (18:51Z, 27 Nov).
3. **Ask the evidence:** a plain-language question is turned into search filters by AI. Every count and email shown comes from the sealed index, never from the AI. Page text: "Every count and email comes from the sealed copies, never from the AI." / "Nothing matches. The page never fills gaps."
4. **Add evidence:** upload, fingerprint, then describe it yourself or accept a suggested description.
5. **Legal research:** AI with web search limited to an allowlist of official Saudi government and legal domains (`app.py:263-267`), with results labelled as research.
6. The whole interface switches between English and Arabic, with Arabic in a formal legal register (cached translation).
7. **Sign-in:** passkeys only (Face ID, Touch ID, Windows Hello, security key), with no passwords. A passkey works only on that site, so it can't be phished. Entry is by a one-time owner invite (72 h) or an access request the owner approves. Sessions last 12 h, and removing a person ends their sessions at once. Every view and download goes to an access log.
8. Traffic path: a Cloudflare worker forwards `/KSA-Cases` to the records server over an outbound tunnel (`ksa_cases_proxy_worker_v2.js`).

**(c) Status.** **LIVE as of 27 Nov 2026 19:00Z, per the session record** (`memory/SESSION_STATE_rewterz_astc_preservation.md:54`: "KSA-Cases v2 LIVE: own passkey login ..."). Two accounts were active (owner and one partner). I did not check that it is still up today. The code is a Mac copy dated 27 Nov. There is no git history for it.

**⚠️ Three claims in the brief are NOT supported by the code:**
- **"Local LLM, legal data never leaves": FALSE as built.** Every AI step calls the owner's Claude account through the `claude -p` command-line tool (`app.py:203-218`, section header "AI (the owner's Claude account)"). Question-to-filters, translation, evidence description and research all leave the server to Anthropic's API. What does hold: the AI never sees or produces the counts or result rows, which come only from the local index. Translation prompts, however, do send document text. `config.ai` can switch AI off entirely. If the site is to say "never leaves", the build must first move to a hosted local model.
- **"Encrypted": unverified.** "Sealed" in the code and records means fingerprinted and read-only. I found no encryption-at-rest code. Transport is HTTPS through Cloudflare. Disk encryption on the records server was not checked.
- **"Two-step verification": the accurate wording is passkey sign-in** (device possession plus biometric or PIN, phishing-resistant), plus invite-only entry and owner approval. There is no separate second factor in the code.

**(d) Measured.** Evidence volume: 4 Google accounts, 166 GB in wave 1 (session record, 24 Nov), and about 300 GB chosen for the long-term records copy (27 Nov). These are internal sizing figures. No usage measurement exists.

**(e) Screens.** Login, overview, case page, ask-the-evidence results and the Arabic view. **Do not screenshot the live instance: it holds real dispute evidence.** A mock-up v3 exists ("scratchpad ksa_site_mock_v3", 27 Nov 17:18Z; the session scratchpad may be gone). A clean demo would need the v2 app run against an invented index with `dev: true` (`config.mac_dev.json` has `dev: true` and `ai: false`).

**(f) Do not show.** The client, the dispute, the countries, party or employee names, case names, amounts, the domain path, screenshots of real data, and the fact that it sits on a security company's domain. The case work (damages files, employee matters) must never surface. Describe it only as "a secure evidence vault for a legal dispute, built for a client."

---

## 3. "SmartCRM" / truth ledger: deal intelligence, large-deal follow-ups, project truth

"SmartCRM" appears **nowhere** in TF code, doctrine or memory (`git grep -i "smart.\?crm"` returns nothing). The pieces it most likely means are below.

**(a) Friction.** "The CRM is either empty or wrong. Reps don't update it, big deals go quiet and we only learn at quarter end, and nobody connects what was sold to what delivery can carry."

**(b) What it does.**
- **Deal page and Command Center:** for each deal it shows a verdict, the buying committee, tone, the buyer's own words with the source email, and a prepared next move. Leaders get a forecast verdict, "what changed since yesterday", Call mode (accept or override with a reason, then freeze) and escalation Manager → Director → VP → CRO → CEO (INVENTORY RT1-RT12).
- **Records that fill themselves:** a no-AI "Record Steward" proposes new opportunities only from real human senders. Robots, the company's own staff, vendors and competitors are filtered out (`app/services/opportunity_signals.py:1-12`). A person accepts each one. Where a CRM claim contradicts email evidence, it is flagged. The ledger API runs in "Shadow mode … no CRM writes" (`app/api/truth_ledger.py:1-5`).
- **Follow-ups that close:** after a person sends a follow-up, the system watches the thread. With no answer in 3 business days a nudge is drafted. After 2 nudges with no answer the deal is marked "gone quiet" and the person's **manager** sees it. A reply naming a time drafts a meeting booking. **Nothing sends without a person pressing Send.** The send core refuses autonomous dispatch of anything that came from a follow-up (`app/services/caddi_followup_loop.py:1-16`; manager or admin fallback at `:1572`). There is **no "large deal" threshold**: the loop covers every follow-up. Leaders separately pick deals needing intervention and approve a recovery plan (RT8, `ExecutiveInterventionPanel.tsx`).
- **Quotes with margin guardrails:** quote cost and margin are visible only to allowed seats, and quotes go through approve, reject and resubmit (TL2, TL4).
- **Project truth:** reads the existing PM tool, flags slipped and blocked work, and drafts contract-to-plan fields with the source clause and a confidence (`app/services/project_truth/`).

**(c) Status.**
- **ON MAIN, WALKED:** PROVEN are RT6, RT8 (leader approves a recovery plan), RT9, TL4 (quote approval), TL5 and TL9. FIXED-AWAITING-RE-WALK are RT1-RT5, RT7, RT10-RT12, TL1 (ledger as the CRM), TL2 and TL7. The follow-up loop (CA3, CA4) is FIXED-AWAITING-RE-WALK; the 28 Nov re-walk found "Caddi still drafts nothing" (high), fixed in batch CE.
- **Project Truth: NOT IN THIS RELEASE** (INVENTORY X2).
- The sales kit still says Truth Ledger is "not yet offered" (one-pagers, 31 Oct).
- **LIVE (prod, dated) for deal reading:** 579 deals and 16,926 communications in production on 1 Sep 2026, and 364 projects with 259 past their target date and none re-baselined. These are from `memory/project_tf_module_gap_audit.md`, quoted in `deep_tf_modules.md`. I did not re-measure them.

**(d) Measured.** The production counts above (1 Sep). On 28 Aug, 529,200 deal-evidence chunks for one company (`deep_tf_modules.md`). There is no accuracy, revenue or outcome measurement. The one backtest was negative ("broken promises predict churn", 3.6% vs 3.7%), so never claim it.

**(e) Screens.** `/command-center` and `/truth-ledger` already exist as fictional proof shots (`forecast-found.png`, `forecast-proof.png`, `deals-found.png`). The deal page `/deal/:id`, quote screens and Desk can be shot on the test copy.

**(f) Do not show.** Product and module names, the production companies, and any production count tied to a named company. Don't say "keeps your CRM up to date for you", and don't call autonomous agents shipped.

---

## 4. Financial view and approval chains (TF "Financial Truth")

**(a) Friction.** "I can't see the document behind a number, gaps show up at month end, and approvals happen in email, so nobody can prove what the approver actually looked at."

**(b) What it does.**
- **Read-only** over the accounting system plus a watched document folder. It extracts facts from invoices and contracts, ties them to ledger rows and runs deterministic gap checks (trial balance out of tie, documents missing from the books, stale items). SQL computes every figure and the AI none, and a validator withholds any digit the engine did not produce (`docs/FT_TRUST_STACK.md`, per `deep_tf_modules.md`).
- **Approvals** (`app/services/cash_truth/approvals.py:1-13`):
  1. The system assembles the approval packet: evidence chain, payee history, duplicate and segregation-of-duties flags, document citations and a deterministic recommendation, with no AI.
  2. The approver approves a **fingerprint of exactly the packet shown**, so the record keeps what they saw as well as who, when and why.
  3. The submitter can never decide their own request.
  4. A refused attempt is logged too.
  5. **Nothing moves money:** approval gates the human act of paying.
- **Delegation:** when the approver is away (absence from HR or set by hand), one resolver picks a stand-in. The stand-in's own permissions still apply. There is no re-delegation and no automatic approval (`app/services/approval_delegation.py:1-12`; kinds are FT approval, close and trial balance). Recovery escalation exists in `approval_cover_escalation.py`. Send-back and resubmit are built (`tf-records/orgflows-20261124/ORG-FLOWS.v2.md` OG-05).

**(c) Status.**
- **NOT IN THIS RELEASE.** Financial Truth journeys J40-J46 and FINANCE-01..06 are "outside the release" (INVENTORY X1).
- The approver-away stand-in, shown through the Desk, is PROVEN (DK3).
- The approval engine is ON MAIN. OG-05 is "partly": configurable parallel policies, simulation and every rejection-recovery path are not complete.
- **LIVE (prod, dated) for read and extraction:** on 28 Aug 2026 one company had 1,437 documents, 17,148 extracted facts and 1,302 engine runs; on 1 Sep both companies had 2,032 documents and 22,015 facts. On 6 Aug a real trial-balance mismatch was found in production (`gap_engine.py` docstring, via `deep_tf_modules.md`). I did not verify whether approvals ran in production.

**(d) Measured.** The counts above (Aug-Sep; not re-measured). On 28 Aug, **0 of 17,148 facts were bound to their source document**. Later binding work exists but has not been re-measured. Don't claim "every number traces to its document" as measured.

**(e) Screens.** Fictional shots exist: `money-approval.png`, `money-desk.png`, `money-found.png`, `money-proof.png`. Images `ft-approvals.png` and `ft-approval-refused.png` are at `origin/main:renders/web4/proposal/img/`; provenance was not checked, so confirm they are fictional before use.

**(f) Do not show.** The finance dogfood company, its receivables and its trial-balance finding (confidential), the accounting product names it connects to (only QuickBooks Desktop is proven), and the module name.

---

## 5. Automated customer-support loop and the autonomy ladder

**Which building.** The loop that "does the work, prepares the fix and comes back for a decision" is the **Mauji factory's Customer Support line**, which works TF customers' tickets. TF supplies the customer-side pieces. Both are described below and kept separate.

**(a) Friction.** "Support tickets wait for a person to reproduce the problem. Customers get asked the same permission question every time, and nobody trusts an AI to fix things unattended."

**(b) What it does.**
- **TF side, ON MAIN:**
  - **Unattended-support permission, asked once.** After a ticket is filed, never before it and never as a blocker, the customer is asked whether support may open their page, reproduce the problem and fix it without them. A yes can be permanent, within hours they choose in their own time zone. It is visible and revocable in their settings, a "no" is never asked again, and the company can switch it off. One rule decides "allowed now" before **each** unattended step (`app/services/support_permission.py:1-20`; doctrine `tf-doctrine/3-what-we-do-next/UNATTENDED_SUPPORT_PERMISSION.md`).
  - A banner tells the user support was in, plus "view as" read-only (SU15) and screenshot attachments on tickets (`migrations/069_ticket_loop.sql`).
- **TF side, BUILT, NOT WIRED:** a unified support queue (in-app reports plus a support@ mailbox through Microsoft Graph). Each item gets a drafted reply in the states waiting → approved → sent, and "a reply is never sent unapproved" (`app/services/support_queue_unified.py`, `support_mailbox_intake.py`; last changed 14 Nov). `git grep` finds no caller of either outside tests.
- **Factory side (Mauji, not TF):** a 7-station Customer Support line with 25 questions (`tf-doctrine/3-what-we-do-next/THE_AUTONOMY_LADDER.md`). It is the only factory line that has ever run: 26 hops over about 4 runs, recording 132 objections (`memory/feedback_only_customer_support_was_commissioned.md`, `project_before_and_after_is_the_proof.md`). I did not verify its current state or how many tickets it has handled.

**The autonomy ladder.**
- **Doctrine (4 Sep 2026, owner's definition):** the unit is a class of work, not a ticket. There are three rungs:
  - **Watched:** he sees it before it goes anywhere.
  - **Monitored:** it runs, but he sees the result before the customer does.
  - **Auto:** it runs and completes.
- Promotion was proposed at 5 consecutive clean runs per rung, and the number was left as his call. Any one of three facts demotes a class immediately: he sent back an autopilot result, the customer came back on the same issue, or the line stopped on routine work (`THE_AUTONOMY_LADDER.md`). This is **DESIGNED**, and the demotion and promotion machinery was not found live.
- **The white paper:** "Earned Autonomy for AI Systems: A Practitioner's Record, a Prototype Kit, and Proposed Statistical Extensions", by Asim, dated 23 Oct 2026. Files: `~/Documents/AntiGravity/as1m-blog/private/research-paper/earned-autonomy-paper-v5.pdf` and `paper-v5.html`; a copy is in `~/Downloads/old downloads/earned-autonomy-paper.pdf`. It is unpublished: the blog's ladder page says "Draft: built only in dev and preview until Asim approves it".
  - **Levels:** L0 suggest, L1 draft for approval, L2 act on approval per action, L3 act within limits then report, L4 act and report by exception.
  - **Promotion bars:**

    | step | outcomes needed | days | max error rate |
    |---|---|---|---|
    | L0 → L1 | 30 | 7 | 3% |
    | L1 → L2 | 50 | 14 | 2% |
    | L2 → L3 | 100 | 21 | 1% |
    | L3 → L4 | 200 | 30 | 0.5% |

    Every step also needs a named human approval.
  - **Step-down:** a critical (severity-4) failure restarts at L0. A serious failure, a crossed boundary, a rising error rate (rolling window of 50) or a model, prompt or tool change also steps down.
  - **Nine hard ceilings cap at L2 forever:** spending, deleting, permissions, credentials, irreversible actions, sending messages, publishing, external actions and live systems.
  - **The statistical point:** zero failures in n trials bounds the error rate at 95% confidence. It takes 299 clean outcomes to bound it below 1%, and about 2,995 for 0.1%. The paper says plainly: "its operating thresholds remain unvalidated" and "This is not evidence that autonomy has been safely earned."
  - So **there is no single "confidence threshold" in the paper.** The bar is outcome counts plus error rates plus a human yes.
- **The confidence threshold in TF code** is separate: the action-autonomy resolver needs a per-engine **confidence floor of 0.95** before autonomy can even be offered. It also needs per-person opt-in, an "ask anyway" floor (c-level, never-emailed contacts, recent bounces, cost above a ceiling), an economic ceiling, and proof that acting beats not acting. Default is always "preview": a person edits and sends (`app/services/action_autonomy.py:1-45`; used by the actions hub, sequences and True Control). True Control is "coming soon" and outside the release (INVENTORY X6).

**(c) Status summary.**

| piece | status |
|---|---|
| Permission | ON MAIN (route wired via `app/api/support_permission_api.py`, `help.py`) |
| Support queue and mailbox intake | BUILT, NOT WIRED |
| Factory support line | ran about 4 times in Sep (Mauji); current state unverified |
| Ladder | DESIGNED (doctrine) plus a prototype kit with a checker that "passed 13 of 13 software scenarios" (paper) |
| Autonomy resolver | ON MAIN; its consumers are mostly outside the release |

Platform-staff support surfaces (J67-J72) are "not customer-facing" and not in the release.

**(d) Measured.** From the paper: 1,121 review verdicts with no approval (the factory's review layer, not support), and the kit checker at 13/13 scenarios. From the factory record: 26 hops and 132 objections. There are **no support-resolution, speed or satisfaction numbers.**

**(e) Screens.** The TF permission prompt and settings toggle (SupportPermission.tsx), the "support was here" banner (SupportViewedBanner.tsx) and the admin SupportPage. The factory's floor or graph views live in Mauji, a separate product; don't screenshot them for Kortex without the owner's yes.

**(f) Do not show.** Mauji (own company and product), the factory/fleet vocabulary, the review-layer failure statistic (unflattering and internal), and the draft paper as if published. Never say "autonomous support is live."

---

## 6. Other TF work that removes clear friction (ON MAIN, WALKED, in the release)

- **"What's waiting on me", from the phone.** The phone layout at 400 px has a bottom bar, install and an offline notice (CA10, PROVEN). Finishing waiting work on the phone (CA9) is FIXED-AWAITING-RE-WALK.
- **Work never stalls on an absent person.** A task whose owner left goes to their manager (DK2, PROVEN). When an approver is away the work escalates and a stand-in covers (DK3, PROVEN). Due reminders escalate to the manager when overdue (DK7, FIXED-AWAITING). Scheduled sends can be held, resumed or cancelled (DK4, FIXED-AWAITING).
- **A manager gives a rep an evidenced fix, and the rep accepts** (DK1, FIXED-AWAITING).
- **Access without tickets to IT.** Each role sees only its own doors, and a forbidden page names the boundary (SU5). People request access when denied and an admin decides (SU16, PROVEN). Departures revoke access (SU17). Admins can view as someone, read-only (SU15).
- **Self-serve setup.**
  - First-admin invite (SU1) and connecting your own mailbox (SU6) are PROVEN.
  - CRM connect with stage mapping and data health (SU9) and pipeline changes without losing open deals (TL9) are PROVEN.
  - An AI policy with its cost is shown to the admin (SU13, PROVEN).
- **Privacy built in.** A person in company B never sees anything of company A (PR1, PROVEN on the test copy; the production proof is still owed). Company data export (PR2) and erasure of a person (PR3) are FIXED-AWAITING.
- **Engineering proof points** (prod, dated; not re-measured):
  - 1.9M AI calls cost $639.74 between 28 Apr and 19 Aug 2026.
  - About 148K citations, with 573 fabricated citations caught (19 Aug).
  - 530 of 588 tables are isolated per company (28 Aug).
  - Source: `deep_tf_modules.md` §12.
- **Outside the release, sellable as "how we build":** HR compliance join, demand-to-revenue, governed AI outreach and the CEO exposure view. All are BUILT-not-live (see `deep_tf_modules.md` §5, 7, 8, 9).

---

## In flight via the coordinator (NOT done; keep strictly apart from the sections above)

Read from `SESSION_STATE_tf_walk_fix_rounds.md` (3 Dec 01:45Z), `tf-mainsite-v1-20261203/.../INVENTORY.md`, `tf-records/leadjourney-20261124/LEAD-TO-CASH.v2.md`, `orgflows-20261124/ORG-FLOWS.v2.md`, `FINAL_PLAN_50.v1.md`, `OWNER_TODO.md`, `OWNER_ISSUES_TRACKER.md`, `LINE_MAP_20261124.md` and `DESIGNED_NOT_LIVE.md`.

**Read the dates before relying on these.** `DESIGNED_NOT_LIVE.md` is dated 11 Nov. Its 203 rows are mostly Mauji factory and machinery. `FINAL_PLAN_50`, `LINE_MAP` and `OWNER_ISSUES_TRACKER` are about the build line itself (throughput, landings, walks), not customer features. None of those is buyer material.

| item, in buyer words | what it will do for a customer | stage, with evidence | fits |
|---|---|---|---|
| **The "Revenue release"**: deal reality, Command Center, self-filling records, quotes, AI follow-ups, Desk, Rooms, CRM connect | the sections above, delivered to real companies | **Code merged on main 23a85d3d5.** Waiting on the owner's answers to one production list (PROD_LIST.v6). Then a re-walk of the 46 FIXED-AWAITING journeys on the release copy. Release-blocking count is 9, and "none needs code" (session state, 3 Dec). | sales orgs, business ops |
| **One lead, every role knows where it stands** (lead to cash: website enquiry → rep → SE → quote → finance sees it early → delivery → invoice → payment) | no hand-off drops a lead or loses its source; finance sees likely revenue before it is booked | **9 of 9 gaps "partly" built, 0 complete** (LEAD-TO-CASH.v2.md:5, rows LGC-01..09). The lead-to-cash end is outside this release (INVENTORY RT12). | contractors (quote→job→invoice), sales orgs, accounting firms |
| **Cross-function org flows** (OG-01..18): approval recovery and simulation, signed scope → acceptance → invoice eligibility, capacity-checked promises, renewal and churn recovery, commission disputes, partner work | the departments' hand-offs close by themselves, with receipts | **All 18 "partly"** (ORG-FLOWS.v2.md). The walk shows 27 of 36 org flows never walked and 0 fully (INVENTORY X7). **NOT IN THIS RELEASE.** | business ops, accounting firms, contractors |
| **Financial view + approval chains in the product release** | as section 4 | Code on main. **Outside this release** (INVENTORY X1). No date. | accounting firms, business ops |
| **Project reality** | as section 3 (project part) | Code on main. **Outside this release** (X2). | contractors, agencies |
| **Partner/customer workspace with its own gated AI** (RM5) | invite a client or subcontractor into a room with their own scoped assistant | **Not built / not walked** (INVENTORY RM5). | contractors, legal, accounting |
| **Weekly "what changed" review on the Desk** (DK8) | a Monday digest of what moved | **Not built**: "no weekly review exists" (INVENTORY DK8). | all |
| **AI outreach with a real send receipt; calling from the product** (SD3, SD4) | prospecting from inside the system, with consent records | **Not in release.** Sending is a "build item"; the phone provider is held for the owner (INVENTORY SD3, SD4). | sales orgs |
| **Unattended support queue** (drafted replies, approve-before-send) | tickets answered faster; nothing sent unapproved | **Built, not wired** (section 5). | all |
| **Public TF main site** | product page | **Preview committed 2 Dec (1aa01d6d8); copy pending** because the Codex run was blocked ("workspace out of credits") (INVENTORY.md:196). | n/a |

---

## Industry fit

| piece | contractors | legal | accounting firms | sales orgs | business operations |
|---|---|---|---|---|---|
| 1 Team rooms | ✓ (job rooms with subs as guests) | ✓ (matter rooms, need-to-know) | ✓ (client engagement rooms) | ✓ (deal rooms) | ✓ |
| 2 Evidence vault | – | ✓✓ | ✓ (audit evidence) | – | ✓ (HR or dispute files) |
| 3 Deal/record intelligence + follow-ups | ✓ (quotes that go quiet) | – | – | ✓✓ | ✓ |
| 4 Financial view + approvals | ✓ (job costing, bills) | ✓ (trust/billing approvals) | ✓✓ | – | ✓✓ |
| 5 Support loop + earned autonomy | ✓ (service requests) | – | ✓ | ✓ | ✓✓ |
| 6 Desk, escalation, phone, access | ✓✓ (field and phone) | ✓ | ✓ | ✓ | ✓✓ |

## Gaps: what I could not verify

1. **Whether anything is in TF production today.** Production is on hold and I had no access. Every production number is from Aug-Sep memory files, not re-measured.
2. **Rooms, Desk and Caddi in production**: no usage numbers anywhere.
3. **KSA vault:** whether it is still up; encryption at rest; that no local model exists anywhere (the code uses a cloud model); the current user count.
4. **"SmartCRM"**: the name is not found anywhere. There is no "large-deal" threshold for follow-ups in code.
5. **FT approvals in production**: not verified. The FT document-binding fix has not been re-measured since "0 of 17,148" (28 Aug).
6. **The support loop**: the factory line's current state and ticket count; whether the TF support queue will be wired; no resolution metrics exist.
7. **Autonomy ladder**: no evidence that promotion or demotion is running anywhere. The paper's thresholds are self-described as unvalidated, and the paper is unpublished.
8. **Proof-shot provenance** for `renders/web4/proposal/img/*` (not checked). The `site/src/proof-shots/` set is confirmed fictional.
9. **FIXED-AWAITING-RE-WALK rows (46)** can still fail the final re-walk. The site inventory says to drop any sentence citing a row that fails.
