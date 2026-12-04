# Hero motion: final plan after the loop (4 Dec 2026)

Loop: independent plans (plan_claude.md, plan_codex.md) -> cross-critiques -> Codex synthesis (SYNTHESIS.md) ->
final check by the coordinator (this file). Changes made at the final check:
- Teal glow NOT reintroduced: CLAUDE.md section 6 (his 2 Dec ruling) replaced it with charcoal + amber; the motif is
  the amber neural ring. Section 7's "teal" wording is stale and should be updated.
- Headline NOT swapped (synthesis proposed the thesis line; he did not ask). Current headline and CTA order kept.
- Launch with 4 scenes, not 2: approvals and legal both have real screens; legal label corrected to the site's own
  wording ("built and in use on a real legal matter"), not "our own software".
- Deal scene cut. Orbiting technique labels cut (jargon). Context optimisation and multi-model routing are not scenes.

## Composition
Desktop: one canvas fills the whole hero behind static HTML messaging. Amber particle ring sits right of centre and
passes behind the headline under a charcoal scrim (text contrast >= 4.5:1). Each scene: particles stream into a
screen frame on the right, the real screen fades in, the camera pushes to the exact line, holds, dissolves back.
Labels and caption are HTML, outside the moving image. One cycle then stops on the ring with Replay; pause and
scene buttons always available. Phones (<900px): the ring stays behind the messaging (dim); below the CTAs a
readable pre-zoomed crop of each screen, still by default, Play to cycle. Reduced motion: still frame, buttons step.

## Scenes (7 s each: 1 s establish, 1.5 s push, 4 s hold, 0.5 s out)
| # | Screen | Who / what / data | Zoom lands on | Caption | Verify before publishing |
|---|---|---|---|---|---|
| 1 | field-operations/02_rate_missing.png | Client (Hot & Cold) · AUTOMATION, no AI · sample data | "2 labour lines have no rate yet - enter what you are charging this customer before invoicing." | Missing customer rates are flagged before invoicing. No AI needed. | Done 4 Dec: approved screens; fictional data. Say "flagged", not "blocked", until the block is shown in code. |
| 2 | finance-approvals/01_needs_a_human.png | Our own software · AI reads the document · sample data | "Bills that disagree with their documents ... 730.00 apart" + Confirm / Dismiss | The bill is read against its document. The $730 difference waits for a person. | Confirm extraction is AI-read in the shipped build. |
| 3 | finance-approvals/02_approval_packet.png | Our own software · AUTOMATION (approval limits) · sample data | "authority insufficient: this step needs approval authority of 4850.00; yours is 2500.00" | Approval limits are built in: a bill above yours goes to the person who can sign it. | none beyond the screen. |
| 4 | legal-case-vault/04_ask_the_evidence.png | Built for a real legal matter · AI on our own server · sample data | The question and the filters it became | A plain question becomes filters you can check. Results come only from the sealed copies. | Matches the vault work page wording. |
| 5 (later) | NEW-LAB monitoring / cost screen (names removed) | Our own software · AI watched by automation · fictional data | A cost threshold alert | See AI spending by task, and the alert that needs a person. | Real metering + alert shown before any claim. |

Owner capabilities -> scenes: autonomy levels = scenes 2-3 (what waits for a person, approval limits); cost control +
AI watch tower = scene 5 after a lab capture; context optimisation + multi-model = "How we build" section, not hero.

## Also
- HeroAsk moves below the hero as "Try a sample answer".
- Work cards (home + hub): 300 ms hover push toward the card's hotspot, stationary labels; click expands the screenshot
  into the work page (View Transitions, progressive). Touch opens immediately.
- Budgets: hero JS <= 35 KB gzip; first image <= 180 KB desktop / 90 KB phone; launch images <= 400 KB; canvas 30 fps,
  DPR <= 1.5, stopped off screen / hidden tab; p75 LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1.
- Success: qualified bookings per visitor (Fit Checks secondary) vs the current hero, with enough traffic.
