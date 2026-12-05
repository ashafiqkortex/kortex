import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Deal truth (WORK_INVENTORY.md section 3). Built in our own software and walked on a test copy
// with fake companies; not live for a customer. There is no "large deal" threshold in code: the
// follow-up loop covers every follow-up, so the page does not say "large deals". It runs beside
// the CRM without writing to it, so it never says "keeps your CRM up to date". Production deal
// counts (dogfood firms, Sep 2026) are not in the approved number list and are left out.
// Project reality is on main but outside the release, so it sits under "What we can build".
export const metadata: Metadata = withShare({
  title: "Deal truth: what your pipeline really says | Kortex",
  description:
    "Deal records that read the buyer's own emails, follow-ups that don't go quiet unnoticed, and a forecast call leaders can stand behind. Client work, name withheld; built and tested.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/deal-truth" },
});

const D: WorkData = {
  area: "Revenue & deals",
  title: "What your pipeline really says, from the buyer's own words.",
  label: OWN_SOFTWARE_LABEL,
  lede:
    "Each deal is read from the emails behind it, not from what someone typed into the CRM. Follow-ups are watched until they close, and leaders make the forecast call with the evidence in front of them.",
  friction: [
    "The CRM is either empty or wrong. Reps don't update it.",
    "Deals go quiet and we only learn at quarter end, and nobody connects what was sold to what delivery can carry.",
  ],
  flow: <Flow spec={{
    id: "wdt",
    tag: "Workflow diagram · sample data",
    inLabel: "Behind each deal",
    inputs: [["the buyer's emails", "mail"], "the CRM"],
    auto: ["Proposes opportunities only from real people writing in", "Flags where the CRM and the emails disagree", "Watches each follow-up thread"],
    ai: ["Reads the emails behind each deal", "Shows the buyer's own words, with the email", "Drafts the nudge or the meeting booking"],
    check: { by: "a person", cap: "A person presses Send" },
    ready: { pill: "sent", out: "The follow-up goes out", gain: "Leaders make the call with the evidence." },
    held: { pill: "gone quiet", out: "After 2 nudges with no answer, the manager sees it." },
  }} />,
  checkStep: 4,
  steps: [
    { t: "Each deal shows what the buyer actually said", d: "A verdict on the deal, the buying committee, the tone, the buyer's own words with the email they came from, and a prepared next move." },
    { t: "New opportunities are proposed from real buyers", d: "Without AI, it proposes opportunities only from real people writing in. Automated senders, your own staff, vendors and competitors are filtered out. A person accepts each one." },
    { t: "Contradictions are flagged", d: "Where the CRM says one thing and the emails say another, the deal is flagged. It reads alongside your CRM and does not write to it." },
    { t: "Follow-ups are watched until they close", d: "After someone sends a follow-up, the thread is watched. No answer in 3 business days drafts a nudge. After 2 nudges with no answer, the deal is marked as gone quiet and the person's manager sees it. A reply that names a time drafts a meeting booking." },
    { t: "A person presses Send", d: "Drafts wait for a person. Anything that came from the follow-up loop can't be sent on its own." },
    { t: "Leaders make the call with the evidence", d: "A forecast verdict, what changed since yesterday, and a call mode: accept or override with a reason, then freeze. Leaders pick deals that need them and approve a recovery plan. Escalation runs from manager up to the CEO." },
    { t: "Quotes with margin guardrails", d: "Quote cost and margin are visible only to the seats allowed to see them, and quotes go through approve, reject and resubmit." },
  ],
  panel: {
    app: "Deal evidence",
    company: "fictional company",
    screens: [
      {
        tab: "Deal", title: "Lakeview annual service", sub: "Stage in CRM: closing this month",
        rows: [
          { k: "Verdict", v: "At risk", tag: "evidence", tone: "warn" },
          { k: "Buyer: “Could you send revised pricing for a three-year term?”", v: "email · 15 Nov", tone: "hi", tag: "source" },
          { k: "Buying committee", v: "Procurement, Facilities" },
          { k: "Next move", v: "Send three-year pricing" },
        ],
      },
      {
        tab: "Flag", title: "CRM and email disagree", sub: "Flagged for the rep",
        rows: [
          { k: "CRM: “verbal yes, paperwork pending”", tag: "claim", tone: "dim" },
          { k: "Email: pricing request unanswered since 15 Nov", tag: "evidence", tone: "warn" },
        ],
        note: "It reads alongside your CRM. It doesn't write to it.",
      },
      {
        tab: "Follow-up", title: "Follow-up on revised pricing", sub: "Sent by the rep · 2 Dec",
        rows: [
          { k: "No reply after 3 business days", tag: "nudge drafted", tone: "hi" },
          { k: "Nudge 1", v: "draft", tag: "waiting for you" },
        ],
        act: { ok: "Send nudge 1", who: "Rep presses Send" },
      },
      {
        tab: "Gone quiet", title: "Gone quiet · 2 nudges, no reply", sub: "Now visible to the rep's manager",
        rows: [
          { k: "Lakeview annual service", tag: "gone quiet", tone: "warn" },
          { k: "Last buyer reply", v: "15 Nov" },
          { k: "Suggested", v: "Manager calls Procurement" },
        ],
      },
      {
        tab: "Leader call", title: "Forecast call · this month", sub: "What changed since yesterday: 1 deal at risk",
        rows: [
          { k: "Lakeview annual service", tag: "override: push to next month", tone: "hi" },
          { k: "Reason", v: "Pricing unanswered, no buyer reply in 17 days" },
          { k: "Recovery plan", tag: "approved by sales leader" },
        ],
        act: { ok: "Freeze the call", who: "Sales leader decides" },
      },
    ],
  },
  forYou: [
    "You see each deal through the buyer's own words, with the email behind them",
    "Deals that go quiet are visible to the manager before quarter end, not after",
    "Reps send fewer, better follow-ups, drafted for them, sent by them",
    "The forecast call carries its reasons, so the next meeting starts from facts",
    "Margin stays with the people who should see it",
  ],
  areas: [
    { label: "Revenue & deals", slug: "revenue" },
    { label: "Team knowledge", slug: "knowledge" },
  ],
  industries: [
    { label: "Sales organizations", slug: "sales" },
    { label: "Contractors", slug: "contractors" },
    { label: "Business operations", slug: "operations" },
  ],
  status:
    "Client work, name withheld. Tested end to end on a copy with fictional companies; no accuracy or revenue figures are claimed.",
  buildable: [
    "Project reality: read your project tool, flag slipped and blocked work, and draft plan fields from the contract with the clause they came from",
    "One lead followed from website inquiry to quote, delivery, invoice and payment, so no hand-off loses it",
    "Outreach sent from inside the system with a real send receipt and consent records",
  ],
  shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company and fictional deals. No real names or figures.",
  shots: [
    { src: "/work/deal-truth/01_pipeline_verdict.png", alt: "Pipeline view: forecast verdict comparing the CRM forecast with what customer behavior backs", caption: "The pipeline in one verdict: what the CRM says, what the buyers' own behavior backs, and the gap between them." },
    { src: "/work/deal-truth/02_suggestions_to_confirm.png", alt: "Deal ledger suggestions with accept, edit and reject", caption: "Suggested record changes, each with the evidence behind it. Nothing lands until a person accepts it." },
    { src: "/work/deal-truth/03_next_move.png", alt: "A deal's next move: ask the buyer about the budget review", caption: "One deal's next move, taken from what the buyer last said, with a follow-up email one click away." },
  ],
};

export default function DealTruthWork() {
  return <WorkPage d={D} />;
}
