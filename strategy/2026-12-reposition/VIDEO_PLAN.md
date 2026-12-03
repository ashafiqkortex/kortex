
## 2 Dec 2026: "That's my problem" shot list (Asim records with Cap; I cut, caption and place)

Rules for every recording: fictional company names and numbers only; product names and logos hidden (CLAUDE.md §3);
never real client, tenant or dispute data. Hot & Cold may be named (permission on file); blur names on its screens.
Shape of each clip: 3 s of the pain (a caption in the buyer's words) → 15–30 s of the screen doing it → 3 s end card
with the proof line. Silent-first with captions (most views are muted), voiceover optional.

| # | Hook caption (the pain) | What you record | Where it goes |
|---|---|---|---|
| 1 | "Where did that number come from?" | Finance view: click a figure, land on the invoice line it came from (revenue platform, demo company) | Home hero loop; Finance problem card; blog on traceable numbers |
| 2 | "Which deals are really closing?" | Deal page: buyer quotes linked to their emails, next move waiting for approval | Sales problem card; How we work, mid-market |
| 3 | "We find out projects are late when it's too late." | Project history replayed: date moved 4 times, first warning weeks before due | Leadership card; proof tile "1,297 slips" |
| 4 | "My techs hate paperwork." | Hot & Cold: dictate a ticket, it becomes a clean entry; office approves; lands in QuickBooks | Home client section; How we work, small business |
| 5 | "Union payroll is wrong every week." | Hot & Cold: wage class set as hours go in | Contractors hub; certified-payroll page |
| 6 | "Our evidence is everywhere." | Legal cases tool with FAKE cases: deadlines board, ask a plain question, matching emails, Arabic toggle | Legal problem card; legal blog |
| 7 | "What's waiting on me?" | Phone assistant answering for one role; another role sees a different view | Hero (role views); Leadership card |
| 8 | "Nothing goes live untested." | Build-platform canvas: draft, compare, rehearse, activate a version; one-tap roll back | Day-two journey (Guard/Run); IT/enterprise page |
| 9 | "One inbox for everything that needs me." | Inbox: Needs you / In progress / Done / Failed | Enterprise scenario; Leadership |
| 10 | "Is the AI worth what it costs?" | Cost view: AI calls and dollars per day, per task | Proof tile "$19.26"; day-two Run step |

Hero background loop: 8–12 s, no text, slowed and darkened: clips 1, 4 and 7 cut together, amber highlight on the
clicked source. Process videos for blogs: one 60–90 s walk per article, same caption style.
Hotel: no demo site exists; enterprise scenario uses an animated mock (shared library → three brand sites), built by us.

## Revised 3 Dec 2026 (Asim): a demo stage, not screen recording
- Each product's REAL code at a pinned commit runs on a demo server with synthetic data and fake names
  (Hot & Cold app from its repo, read-only deploy key on builder-01 ~/.ssh/kortex_demo_hc_ro; TF pieces from their
  existing test copy; the vault from its synthetic copy). Outside connections (accounting, email, telematics) stubbed.
- Pictures AND videos come from the same scripted walks: Playwright (open source) takes the stills and records
  the video; ffmpeg cuts; whisper captions; ElevenLabs voice. Asim records nothing.
- Upkeep: when a product's code changes, the walk re-runs and regenerates its pictures and clips.
- Honesty: real screens from real code; only the data is invented, labelled "Sample data". Nothing drawn or generated.
- Host (measured 3 Dec 05:15Z, read-only): proxmox2 10.10.20.17 has 32 threads (load ~3), 440 GB RAM (171 GB available),
  VM_ZFS 134 TB free (HDD raidz2: slow on heavy disk writes), local-lvm 332 GB free. Demo stage needs ~4 vCPU, 16 GB, 100 GB.
- No screen-recorder app needed: Playwright records the browser itself on the server.
- Asim 3 Dec, standing pipeline: whatever he builds in any product is productized on the Kortex site. Flow: feature
  works in its product -> runs on the demo stage with sample data -> scripted walk makes stills + clip -> work page
  updated -> claims check (label per MESSAGING_BRIEF: client work / built in our own software / built on sample data,
  not yet in use) -> preview -> live on his yes. Features built only on the demo stage are labelled as such, never as live.
- Asim 3 Dec: videos are mainly for campaigns (YouTube, Meta, Google, TikTok), so voice-over is standard.
  One walk -> one script (claims-checked against MESSAGING_BRIEF) -> ElevenLabs voice (his own cloned voice preferred,
  needs his one-time recording + consent in ElevenLabs; else a stock voice) -> whisper captions burned in (most feeds
  play muted) -> Remotion renders every channel cut from the same source: 16:9 YouTube/Google (60-120 s),
  9:16 Shorts/Reels/TikTok (15-45 s, hook in first 2 s), 4:5 Meta feed (15-30 s). Platform AI-content labels ticked
  wherever a platform requires them for a synthetic voice. SUPERSEDED same day (Asim): we run it end to end, see below.
  Website keeps silent loops/stills; videos there are optional.

## Asim 3 Dec 2026: we run the whole line end to end
His idea -> code from his apps or a demo-stage build -> research and ideas become blog posts -> products become
work pages -> video campaigns on YouTube, Meta, Google, TikTok -> the walk at the end is the proof. Nobody hands off
to an outside party.

## Tools for the "billion-dollar AI company" look (researched 3 Dec, recommendation)
- The look comes from REAL product screens with precise motion and type (camera moves over the UI, the node motif,
  brand amber on charcoal), built in Remotion from the site's own design tokens. Free for teams of up to 3.
- Generative video (Veo, Kling, Runway, Seedance; open-source Wan 2.2 under Apache 2.0) is used ONLY for brand
  atmosphere and b-roll (abstract, materials, environments). Never for product screens, never for people presented
  as clients or staff, never for anything a viewer would read as proof.
- Seedance: strong multi-reference control, but official API access outside China and its commercial terms are
  unclear (resellers only, conflicting prices). Not used until terms are confirmed from ByteDance/BytePlus.
- Next: a bake-off of 3 brand shots across Wan (self-hosted needs a 24-48 GB GPU), Veo, Kling, judged side by side.
- GPU check 3 Dec: Asim's Tesla M10 (2016, Maxwell) is four separate 8 GB GPUs on one board, made for virtual desktops,
  not one 32 GB GPU; no fast half-precision. PyTorch's current CUDA builds dropped Maxwell; the last legacy wheels end at
  PyTorch 2.14. Self-hosted video models (Wan needs 24-48 GB on ONE GPU) will not run usefully. Decision: generative
  b-roll via pay-per-use (a few seconds per video); revisit our own GPU only if monthly generation spend exceeds the cost of
  a modern 24 GB+ card.
- 3 Dec: Asim did not know he had ElevenLabs; the Creator plan comes only from CLAUDE.md section 10 (May 2026), UNCONFIRMED. Same for CapCut/HeyGen/Canva. Confirm each account before relying on it.
- 3 Dec: ElevenLabs CONFIRMED = Free plan (10,000 credits/month; no commercial licence or voice cloning listed). Pricing page 3 Dec: Starter $6/mo (commercial, instant clone), Creator $22/mo (121k credits, commercial, professional clone), Pro $99. Recommended Creator; awaiting his money yes.
