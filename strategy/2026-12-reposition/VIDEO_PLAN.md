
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
  wherever a platform requires them for a synthetic voice. The marketing partner runs the channels; we make the assets.
  Website keeps silent loops/stills; videos there are optional.
