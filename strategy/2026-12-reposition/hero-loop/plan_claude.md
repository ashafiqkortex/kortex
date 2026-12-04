# Plan A (independent Claude planner), 4 Dec 2026

1. Full-bleed on desktop, locked layout. Canvas spans the whole hero; ring/particles pass behind the headline, but the
real screen always lands in the right 55-60%. Left 45% gets a scrim (#1C1D1F at 0.92 -> transparent) so headline,
lede, both CTAs sit on near-solid ground (AA contrast). Headline + Straight Talk button are static HTML and paint
first; canvas fades in after 600 ms and only once the first screenshot decoded (never blocks LCP). Caption card bottom
right over the screen (AI/AUTOMATION tag + client/own + sample data). Scene dots + pause bottom right (WCAG 2.2.2).
HeroAsk moves directly below the hero. Phones (<900px): no full-bleed canvas; headline + CTAs first, then a 4:5 stage
showing a pre-zoomed crop of each screen cross-fading every 6 s, caption under the crop; particles cut to ~25% or a
still ring. Reduced motion: still, zoomed frame + caption, buttons step scenes.

2. Mix, but every scene is a buyer OUTCOME; engineering capabilities appear only as the caption's "how". 5 scenes ~7 s:
 1) client field ops, no AI: "2 labour lines have no rate yet" - "A plain rule stops an invoice going out under-billed.
    No AI needed." (first; carries the thesis)
 2) finance, AI: ledger 4,850 vs bill 4,120, 730 apart - "AI reads the bill against the books and flags the difference
    for a person."
 3) approvals = autonomy as outcome: "Needs a human" list with Confirm/Dismiss - "Risky steps wait for your yes."
 4) legal, local model: answer with source - "Answers show where they came from. Runs on your own server."
 5) AI watch tower + cost control (NEW lab screen): monitoring on fictional data, cost per job, a flagged bad answer -
    "We watch the AI after launch: what it costs, and when it's wrong."
 Cut as scenes: context optimisation, multi-model routing (plumbing; keep as orbit labels and in a "How we build"
 section). Rules: real screen, source line, AI vs AUTOMATION tag, no capability without a real screen.

3. Work cards: same language, user-driven not looped. Thumbnail starts full; on hover/focus (desktop) or once on
scroll-in (phone) a 600 ms CSS scale toward a per-card hotspot (--hx/--hy), thin amber outline, one-line outcome.
Pure CSS. Click opens the work page, which ideally opens already zoomed on the same hotspot. Home shows 3 cards,
hub 6, same component.

4. Ship 1 now: full-bleed hero + scenes 1-4, phone crop stage, reduced motion, pause, AVIF/WebP <=1600px, lazy after
first. Ship 2 (CSS only): card hover zoom. Ship 3 (lab): watch tower/cost screen, sharper legal answer crop, optional
2x approvals close-up (zoomed 1440px crops go soft); then scene 5. Cut: separate context/routing/multi-model scenes,
spinning fake numbers, any screen not ours.

5. Risks: generic AI look (orb+particles alone is every AI site; the differentiator is the real screen + exact flagged
line, so particles only form the frame in 2-3 s, time goes to the zoom); conversion (CTA static, high contrast, above
fold at 1280x720 and 390px; A/B vs current hero 2 weeks on bookings); speed (DPR<=2, pause off-screen/hidden tab,
LCP<2.5 s mid Android); legibility (zoom only to text >=14px after scaling); trust (missing labels or AI tag on a
non-AI scene; check captions against the client approval record each build).
References (from memory, not re-checked): Linear (product UI behind calm huge type; headline always wins), Stripe
(real surfaces acting out one action; zoom to the one line), Ramp (real finance screens with outcome captions).
