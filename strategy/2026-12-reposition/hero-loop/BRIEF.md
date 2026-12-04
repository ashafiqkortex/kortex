# Hero motion: design question for an independent plan (4 Dec 2026)

## The owner's words
"1. can it be full screen like the animation is somehow in the back with our hero banner with our messaging?
also should we show this zooming effect showing our work or things we do (context optimization, autonomy layers,
cost optimization, multi-modeling, AI Watch Tower or something like that) we have plenty of those tools in [our
internal platform]. I am just thinking because we already have the customer / our work with clickable links, may be
those should be animated as well?"

## What exists
- Render v1 (working prototype): scratchpad copy at strategy/2026-12-reposition/hero-loop/render-v1.html (read the
  <script> and <style>; ignore the base64 images). Right-side stage beside the headline: amber particle ring ("AI core")
  with 8 technique labels orbiting; each scene the particles form a screen frame, a REAL screenshot fades in, the
  camera zooms to the hotspot where the technique works, a caption says what it is and whether it is AI or plain
  automation. 4 scenes: client field-ops rule (no AI), finance document check, legal local-model search, deal
  behaviour signals. Reference the owner liked: a Dribbble AI landing page (black stage, site in a floating frame the
  camera pushes into, particle torus with small orbiting numbers, huge thin type).
- Live home: components/v1/home-v2.tsx (hero = headline + lede + 2 CTAs + a "HeroAsk" interactive sample panel;
  then client section, problems, decide, proof, start). Work hub: app/v1/work/page.tsx (cards with real-screen
  thumbnails, clickable to 6 work pages). Styles: app/v1/home-v2.css, app/v1/design-system.css, app/v1/work/work.css.
- Real screenshots available now: public/work/** (client field ops x5, own-software finance x2, deal x3, legal vault x5,
  support x2, team rooms x1). A sealed lab can shoot more real screens of our own systems on fictional data.

## Hard rules (from the project contract and the owner)
- Brand: charcoal #1C1D1F + amber #F0A020; real screens/photos only, no generated imagery shown as our work.
- Never name the internal platforms (the sales platform or the internal build platform) publicly. Capabilities may be
  described, never by product name. Never name competitors.
- Every claim true today and labelled: client work vs our own software; AI vs plain automation; "sample data".
- Thesis: "Most of your business doesn't need AI. The part that does needs it built right." Buyer: owners and
  C-level of SMB to enterprise (first campaign: contractors). One offer: free 30-minute Straight Talk call + Fit Check.
- Must hold up as a $1B-company site: legible headline over any motion, fast (Cloudflare Workers; client-side
  canvas only), works on phones, honours reduced-motion, accessible.

## Questions to answer, each with a recommendation and why
1. Full-bleed background animation behind the headline, or keep a stage beside it? How is the headline kept legible
   and the CTA still the first thing seen? What happens on phones?
2. What should the zoom show: (a) our client / product work screens, (b) internal engineering capabilities
   (context optimisation, autonomy levels with approvals, cost control, multi-model routing, an AI watch tower that
   monitors AI in production), or (c) a mix? Judge it from the buyer's eye: what makes an owner book the call? Which
   capabilities are buyer outcomes vs internal plumbing, and how would each be shown truthfully with a real screen?
3. Should the work cards (hub and home) get the same zoom/animation language? What exactly, without hurting
   speed or clarity?
4. Sequencing: what ships first, what needs new lab screenshots, what is cut.
5. Risks: what would make this look like every other AI site, or make it slower, or hurt conversion.
Keep it to ~1 page. Name the 2-3 best real-world sites doing this well and what to take from each.
