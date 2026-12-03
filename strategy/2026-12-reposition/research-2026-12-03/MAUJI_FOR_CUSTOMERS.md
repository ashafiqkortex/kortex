# What we have already built that a Kortex client could use (3 Dec 2026)

**Internal research note. The platform is never named publicly.** In this file it is "the platform". Everything here is what we *know how to build*, as proof and as patterns to build into a client's own system. We do not resell it.

## How this was read

| Source | What it gave | Date |
|---|---|---|
| `Viper/plans/layers-2026-11-27/RELEASE_TESTS.v5.json` | **The master item list: 633 items** (631 + RT-632/633), each with area, behaviour, test and state | 29 Nov |
| `mauji-code/CAPABILITY_MAP.md` + code mirror `mauji-code/live/control_plane/studio/` | Screens, building blocks, governance, from code with file:line | map 18 Oct; mirror refreshed 20 Oct |
| `layers-2026-11-27/WALK_TRACKER.md`, `WALK_COVERAGE.md`, `FROZEN_LIST_R2.v1.md`, `INVENTORY.md` | Where the whole-product test walk stands | 27 Nov to 2 Dec |
| `platform-2026-10-17/OWNER_REGISTER.md` (2,930 rows), `stepback-20261112/WHAT_MAKES_MAUJI_DIFFERENT.doctrine-draft.md` | Owner asks and the 16 intended differentiators | to 2 Dec |

**State of the 633 items (29 Nov):** live 140 · preview 58 · built, in review 56 · designed 194 · requested 166 · owner question open 13 · parked 6.

**Status words used below**
- **LIVE** = state `live`: running on the owner's own live platform. ⚠️ No outside customer uses it yet (RT-402/403 still designed/owner question), and the whole-product test walk has not passed: "ready 0 of 631" (ownerreport 27 Nov, quoted in `INVENTORY.md`); walk round 1 across 165 journey pairs: 1,994 steps passed, 1,034 failed, 4,378 not reached (`WALK_COVERAGE.md`). LIVE means "works in our own use", not "customer-proven".
- **BUILT-NOT-LIVE** = state `preview` or `built, in review`.
- **PLANNED** = `designed` / `requested`.

Pure plumbing was skipped (test copy, install order, worker heartbeats, build-server scaling, session handoffs, Git cutover, branding of the platform itself).

---

## 1. Capability table

Industries: **C** contractors · **L** legal · **A** accounting · **S** sales orgs · **O** business operations. Size: SMB / Mid / Ent.

| # | Capability (buyer words) | What it does, plain | Status + evidence | Scenarios it solves | Industries | Size fit | Measured numbers (real only) |
|---|---|---|---|---|---|---|---|
| 1 | **One inbox where everything waiting on a person lives** | One list: Needs you, Discussions, In progress, Completed, Failed. Each item shows its whole journey from request to release. Rows show only project, title, status, next action; the "needs you" count shows in the browser tab | **LIVE** RT-127, 128, 129, 131, 108; code `static/ext/inbox.js` (CAPABILITY_MAP 1a) | Approvals lost in email; "where is this job?"; manager chasing status | C L A S O | SMB-Ent | none |
| 2 | **Approvals for money, permissions and releases need a fresh fingerprint/face sign-off** | Passkey sign-in on Mac, PC, iPhone, Android (no codes). Any approval needs a passkey within the last 2 minutes; an old open session cannot approve. Promoting someone to Owner/Admin needs a passkey | **LIVE** RT-016, 019, 025, 280; code `auth.py:111` ("last 120 seconds"), `require_fresh` in 20 files of the live mirror | Who approved this payment/refund/discount; stolen-laptop approvals; audit trail of sign-offs | L A S O | Mid-Ent | 120-second approval window (code) |
| 3 | **Role-based access, enforced on every action** | 4 workspace roles and 4 project roles enforced on the server on every call; every greyed-out button says which role it needs; archived projects are read-only | **LIVE** RT-023, 024, 030; **BUILT-NOT-LIVE** RT-027 (archive read-only), RT-028 (revoked person or device loses access at once, incl. queued work) | Partner vs associate vs staff; client portal vs internal; contractor office vs field | C L A S O | Mid-Ent | Walk proof: permission check held on 716 of 724 routes, the other 8 named as intentionally public (`FROZEN_LIST_R2.v1.md` W1R2-405). Test evidence, not a customer metric |
| 4 | **Company memory: decisions and the reason for them, searchable, survives staff leaving** | Decisions captured from chat and work with who had authority; newest *adopted* decision comes first; a newer *proposal* never silently overrides a ruling; reported words never become an approval; disagreements grouped into one item to resolve; context loads automatically; shortened records say so and link to full text | **LIVE** RT-147, 148, 149, 150, 152, 154, 160, 166, 169, 170, 498, 499, 501a-h. **BUILT-NOT-LIVE** RT-173 (search by meaning on a free local model), RT-164/164a | Senior person leaves and the "why" leaves with them; conflicting instructions; new hire onboarding | L A S O C | SMB-Ent | none published |
| 5 | **Every answer shows what it checked** | Answers carry a "context checked" receipt with scope and sources. When pointed at a client's own files, answers cite the file or record, or say unknown | **LIVE** RT-151 (receipt). **BUILT-NOT-LIVE** RT-342 (cite or say unknown). The measured "zero hallucination" rule is only CAPTURED (OWNER_REGISTER #1) | Lawyer or accountant needs to see where an answer came from before relying on it | L A S O | SMB-Ent | none |
| 6 | **One client's information never reaches another** | Recall in one project never reaches another; cross-project chat shows which projects informed the answer; a client key is locked to one project | **LIVE** RT-158, 159, 163, 405. **BUILT-NOT-LIVE** RT-135, 269 (each person woken only for rows they may read) | Law/accounting confidentiality between clients; multi-branch or franchise data separation | L A O | Mid-Ent | none |
| 7 | **Nothing runs until a person approves the exact plan** | Preparing a task never runs it; files and scope checked before any paid run; you see which worker will do it; an idea goes for research and a proposal but nothing starts until approved; a changed plan asks again | **LIVE** RT-087, 092, 095, 122. **BUILT-NOT-LIVE** RT-091 (exact plan approved with passkey, any change re-asks), RT-242 (approval binds target, cost, effects) | Fear of AI "doing things on its own"; regulated work; expensive actions | L A S O C | SMB-Ent | none |
| 8 | **Dry run before anything happens** | Rehearse a workflow: shows its stages, what it will read, what permissions it uses and what it will spend, writing nothing | **LIVE** RT-243; code `api_lines.py:17`, `api_canvas.py` rehearse (CAPABILITY_MAP §4) | Testing an automation on live client data without risk | L A O S | Mid-Ent | none |
| 9 | **AI spend is covered before it is spent, and never hidden** | Every AI call must be covered by an allowance or ledger before it is sent; a task's allowance covers plan, build, revisions and retries, and a stopped task resumes; unknown cost shows as unknown, never zero | **LIVE** RT-409, 408, 503; code `work_allowance.py`. **BUILT-NOT-LIVE** RT-228 (token use per step), RT-426 (who pays whom on every cost screen). **PLANNED** RT-406 per-customer cap and runaway stop, RT-407 estimated vs actual | Surprise AI bills; finance wants cost per task | O A S | SMB-Ent | none |
| 10 | **Failed work never leaves you stuck** | A failed job is explained inside the item: evidence, next step, its cost and who may do it; missing capabilities become tracked gaps; obsolete items closed with a reason, never deleted | **LIVE** RT-102, 507, 125; code `api_recovery.py`, `recovery.py`. **BUILT-NOT-LIVE** RT-100 (failed deployment cannot close the item), RT-105, 133. **PLANNED** RT-347, 371 (automatic bounded repair ending in one decision) | Jobs silently failing; "it says done but nothing happened" | C L A S O | SMB-Ent | none |
| 11 | **"Done" means verified, not "the AI said so"** | Approval, submission, release and verification are separate states; "verified live" only comes from a check of the released version; proof reports saved as receipts on the item | **LIVE** RT-098, 099, 508 | Status reports that overstate; audit of what was actually delivered | O S A | Mid-Ent | none |
| 12 | **Release with review, sign-off and one-click rollback** | Updates list with feedback, Apply and Roll back (passkey); release timing immediate / weekly / next major; exact final version and contents shown before publishing; configuration staged then promoted at the reviewed version | **LIVE** RT-271, 273, 275, 277, 280, 276. **BUILT-NOT-LIVE** RT-278 (full journey proven: request → plan → approval → build → preview → release → rollback) | Changes to a client's system that break things; no undo | O S L A | Mid-Ent | none |
| 13 | **Every version kept; compare and restore** | Every saved version listed, settings compared and restored; workflow versions with rollback; visual editor with drafts, compare and go-live of the exact version; parallel changes protected from stale edits | **LIVE** RT-517, 488, 490, 491; code `api_versions.py`, `api_lines.py` rollback | "Who changed the workflow and how do we undo it?" | O S | Mid-Ent | none |
| 14 | **Company rules the AI must follow, changed only with sign-off** | Rules adopted with exact wording and a fingerprint; reworded rules need fresh approval; proposed wording is never taken as approval; a set of protections that no add-on can switch off | **LIVE** RT-049, 050, 051, 058. **BUILT-NOT-LIVE** RT-042-047, 052 (Rules page; suspend, reinstate, replace; a rule change re-asks only the affected approvals; approver's access rechecked before a paid run) | Firm policies (pricing floors, engagement rules, compliance wording) enforced on AI work | L A S O | Mid-Ent | none |
| 15 | **AI drafts the email; a person sends it, exactly once** | Mailboxes, threads, drafts; each send needs exact approval, one send per approval; an interrupted send is reconciled to exactly one sent | **LIVE** RT-428, 428a, 428c; code `api_email.py` | Client follow-ups, quote chasers, collections letters without double-sends or unapproved sends | C L A S | SMB-Mid | none |
| 16 | **Scheduled, repeatable workflows built from your steps** | Ordered steps with a role, the knowledge it reads, an output contract, a critique-and-revise loop (max 3), a checklist; schedules with pause and resume; templates incl. a research brief that returns verbatim quotes | **LIVE** RT-521, 332; code `lines_v2.py:1-27`, `templates.py:18,63`. Limit: no branching or parallel steps (`lines_v2.py`); those are **PLANNED** RT-325 | Weekly reports, research briefs, recurring reviews | O S A L | SMB-Ent | none |
| 17 | **Packaged automations that install switched off** | Versioned packages of workflows, rules, triggers and checks; install with everything off; installing never activates anything; triggers enforce call, minute and retry budgets | **LIVE** RT-300, 303, 304, 306, 307. **BUILT-NOT-LIVE** RT-297, 309-315 (export without secrets, copy to another project with each part mapped, pinned to version, upgrade can be compared and rolled back) | Rolling the same proven automation to a second branch, team or client | O C A | Mid-Ent | none |
| 18 | **Point it at your existing systems and it shows what it found** | Read-only intake: shows what it read, counts, what it skipped and why, with a fingerprint; missing sources named with a next step; then proposes "day two" automations as approve / change / reject cards; a reject can be raised again; short-lived read-only audited access | **BUILT-NOT-LIVE** RT-340, 341, 343, 344, 349, 350. **LIVE** connectors: RT-427 (connections verify/enable/disable), 355 (GitHub), 522 (document upload), 354 (refresh when source changes) | Discovery phase of an engagement; "what could we automate here?" | C L A S O | SMB-Ent | none |
| 19 | **Locked-down execution with screenshots as proof** | Jobs cannot reach other files, network, credentials or projects; held to CPU, memory, time limits; browser checks only reach a project's allowed sites, each job its own session, pictures shown in the task | **BUILT-NOT-LIVE** RT-234, 235, 251, 252, 254. **LIVE** RT-255 (before/after screenshots kept), RT-239, 241, 433 (no destructive action without a check; every build writes a new folder) | Automating web portals (supplier, permit, court, tax portals) safely | C L A O | Mid-Ent | none |
| 20 | **Keys and passwords handled properly** | A client key is locked to one project, never shown again, replaceable, revocable; widening access needs a passkey; secrets never committed to code | **LIVE** RT-405, 437. Credential vault screen **PLANNED/unclear** (RT-546-551 requested; CAPABILITY_MAP: "not determined") | Security review by a client's IT or insurer | L A O | Mid-Ent | none |
| 21 | **Run it from your phone** | Whole app on phone (Home, Inbox, More, every project section); chat opens as a sheet | **LIVE** RT-367, 368. **PLANNED** push alerts RT-361-366 | Owner approving from the job site or between meetings | C S O | SMB-Mid | none |
| 22 | **Environments with backup and restore** | Plan, approve, run, health, backup, restore, retire on own servers (Proxmox); costs and credit applications tracked | **LIVE** RT-430, 432. **BUILT-NOT-LIVE** RT-452 (48-hour snapshots, failures become a card). **PLANNED** RT-451 (recovery in minutes, off-site copy) | Client wants it on its own servers | O L A | Mid-Ent | none |
| 23 | **Choose the AI model per job** | Model recipe per project, workflow, agent and request; providers set up without ever pasting secrets into chat; no silent fallback to another provider or bill | **LIVE** RT-203, 209, 211, 213 | Privacy-sensitive firm wants a local or specific model; cost tuning | L A O | SMB-Ent | none |

**Counted:** 23 customer-relevant capabilities, drawn from about 150 of the 633 items. Of the 23, 17 have their core LIVE (in our own use); 6 rest mainly on BUILT-NOT-LIVE or have their headline part PLANNED (5, 18, 19, 20, plus the PLANNED halves noted in 9, 10, 21, 22).

**Intended differentiators that are NOT built as product (do not present as capability):** earned autonomy (RT-397-400, 564 designed/requested), two independent AI reviewers as a customer feature (RT-195-205 designed), automatic repair of stuck work (RT-347, 371 designed), upkeep lines that keep things current (RT-370, 382 designed), marketplace (RT-423-424, 544-545 requested), pay-for-results pricing (differentiator #8, no item built), voice (RT-369 requested). We *practise* two-model critique in how we build; that can be described as our method, not as a feature the client gets.

---

## 2. Top 8 to feature on the site

1. **One inbox for everything waiting on a person** (#1): the most visible fix for "approvals live in email"; LIVE.
2. **Fingerprint/face sign-off for money, permissions and releases** (#2): concrete, easy to grasp, answers "can AI spend our money?"; LIVE, 2-minute window in code.
3. **Company memory that keeps the why** (#4, with #6): speaks to the staff-turnover fear in every industry, and confidentiality between clients; LIVE.
4. **Answers show what they checked** (#5): the trust point for legal and accounting buyers; receipt LIVE (say "shows its sources", not "never wrong").
5. **Nothing runs until you approve the exact plan, and you can dry-run it first** (#7 + #8): the direct answer to fear of autonomous AI; LIVE.
6. **AI spend covered before it is spent, never hidden** (#9): CFO language; allowance-before-dispatch LIVE (do not promise a spending cap or alerts yet).
7. **Failed work never leaves you stuck; "done" means verified** (#10 + #11): the anti-"vibe coder" proof; LIVE.
8. **Every change reviewed, signed off and reversible in one click** (#12 + #13): procurement-review language; LIVE.

---

## 3. Scenarios by industry (built only from the capabilities above)

### Contractors (HVAC, plumbing, electrical, roofing)
1. **A 25-truck HVAC company, quote follow-up:** the system drafts follow-up emails for open quotes; the office manager approves each from one inbox and it sends exactly once, even if the connection drops (#15, #1). The owner approves from his phone on a job site (#21).
2. **A roofing company with a supplier and permit portal:** a locked-down browser job checks order status on the allowed portal only and puts screenshots in the task; if it fails, the item says why and what to do next (#19, #10).
3. **A 3-branch plumbing business:** a proven dispatch or reporting workflow is packaged and installed at the second branch switched off, dry-run first, then turned on with sign-off; each branch sees only its own data (#17, #8, #6).

### Legal
1. **A 30-lawyer firm, research memos:** a scheduled research-brief workflow returns verbatim quotes, and each answer carries a receipt of the sources checked; files from one client matter never inform another (#16, #5, #6).
2. **Engagement rules:** the firm's wording rules (e.g. no outcome promises in client emails) are adopted as rules; changing them needs partner sign-off; associates draft, partners approve sends with a fingerprint (#14, #15, #2, #3).
3. **Partner retires:** the decisions on long-running matters and the reasons are in company memory, newest ruling first, so the successor does not rely on email archaeology (#4).

### Accounting
1. **A 40-person accounting firm at tax season:** document-chasing emails are drafted for every client with missing items; staff approve sends from one inbox, no double-sends; the managing partner sees every stuck item with its next step (#15, #1, #10).
2. **Client confidentiality:** each client is its own project; recall never crosses between them, and every AI answer shows which records it used (#6, #5).
3. **Cost control for the firm's AI use:** every AI step is covered before it runs, cost per task is visible, and unknown cost is shown as unknown, not zero (#9).

### Sales organisations
1. **A 60-rep B2B sales team, discount approvals:** discount requests above policy land in the inbox with the full history; the approver signs with a fingerprint within the 2-minute window; the pricing rule itself changes only with sign-off (#1, #2, #14).
2. **Account research before meetings:** a scheduled workflow produces briefs with sources shown, dry-run first so the team sees what it reads and spends (#16, #5, #8).
3. **Rep leaves mid-quarter:** account decisions and why they were made stay in company memory for the next rep (#4).

### Business operations
1. **A 200-person operations team rolling out a new automated workflow:** visual editor with drafts, compare, rehearsal, then release with sign-off and one-click rollback; every version kept (#13, #8, #12).
2. **Discovery for a mid-market client:** read-only intake of their systems shows what it found and what it could not reach, then proposes automations as approve/reject cards (#18). *(BUILT-NOT-LIVE: describe as our method, not a delivered product.)*
3. **Enterprise IT review:** role-based access on every action, revoked access cut at once, keys locked per project, runs on the client's own servers with backup and restore (#3, #20, #22).

---

## 4. What must not be said

**Names:** the platform's name (Mauji), ALBUS, Viper, TrueForecast (separate product), "factory", "fleet", "lines", "stations", "lanes", "builder-0x", "Studio", "Continuity bundle", "Experience Quality", Claude/Codex model version caps, internal ids (RT-xxx, W1R2-xxx), server names.

**Unbuilt items presented as built:** earned autonomy; two independent AI reviewers checking each other *as a client feature*; automatic self-repair of stuck work; upkeep that keeps automations current by itself; per-customer spending caps, runaway stop, alerts before overspend, cost calculator; pay only for accepted results; push notifications/phone alerts; voice assistant; marketplace / public catalogue / selling automations; branching or parallel workflows; custom branding or domain; self-serve signup; credential vault; backups "recoverable in minutes" or off-site copies; unified audit trail of approvals and spend (audit today is sign-in/access history only, CAPABILITY_MAP §3).

**Unproven claims:** "zero hallucination" or "never wrong" (only a captured rule); "production-proven with customers" (no outside customers; ready 0 of 631; walk round 1 had 1,034 failed and 4,378 unreached steps); "600+ features" or "hundreds of tested behaviours" (most are designed/requested, and the test walk is not passed); any time or money saved (no outcome measurement exists); any security certification.

**Safe phrasing:** "We have built systems that…" / "This is the pattern we use…" for LIVE items; "We are building…" only if the site wants to show direction, and never as client proof.

---

## 5. What I could not verify

- **builder-04 not reachable:** the hostname does not resolve from this Mac and is not in `~/.ssh/config`. So `/srv/factory/ownerreport/latest.md` and `/srv/lanes/control/plan_items.json` were **not read**. Current state comes from `RELEASE_TESTS.v5.json` (29 Nov), `WALK_TRACKER.md` (2 Dec) and the "ready 0 of 631" figure quoted in `INVENTORY.md` (27 Nov). Items may have moved since.
- **Code mirror is old:** `mauji-code/REFRESHED_AT` = 2026-10-20T05:10Z. Code-level checks (passkey window, allowance, recovery, rollback) confirm the Oct code only; later changes were not checked.
- **"LIVE" is a register state,** not a fresh check on the live server. No live system was touched.
- **Owner register (1.7 MB, 2,930 rows):** read for status counts, headings and the first rows only, not row by row.
- **Credentials screen** and its back end: "not determined" in CAPABILITY_MAP; listed as requested in the item list.
- **Open defects that touch featured capabilities:** role semantics (workspace owner/admin become project owner before explicit grants, RV-5, 24 of 64 actor pairs) and an intermittent first-upload error (W1R2-507, blocks release). Both affect #3 and #18 claims until fixed.
- **No measured customer-outcome numbers** exist for any capability; the only numbers here are code constants and test results.
