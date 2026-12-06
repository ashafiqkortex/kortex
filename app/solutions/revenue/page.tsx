import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Revenue & deals (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §3 and §6 and MAUJI_FOR_CUSTOMERS.md #15. The deal pieces are
// built and tested on copies with sample companies, never "live". There is no large-deal threshold in
// the code: the follow-up watch covers every follow-up. Outreach sending and calling are not built.
// #built (6 Dec 2026): the old /work/deal-truth page, merged here. It runs beside the CRM without writing to it,
// so it never says "keeps your CRM up to date". Production deal counts are not in the approved number list.
// Project reality is outside the release, so it sits under "ask for it". Lines already said in the pains are
// not repeated: those steps keep only their title.
export const metadata: Metadata = withShare({
  title: "Revenue and Deals | What We Solve and What We Built | Kortex",
  description:
    "Deal records filled from real email, follow-ups chased before deals go quiet, and quotes that respect your margin, with the system we built on real screens. Client work, name withheld.",
  alternates: { canonical: "https://kortexconsulting.com/solutions/revenue" },
});

const DATA: SolutionAreaProps = {
  area: "Revenue & deals",
  title: "Know which deals are real.",
  accent: "Keep deals from going quiet.",
  lede:
    "We build AI + Automation around your pipeline: records filled from the email your team already sends, follow-ups that get chased, and quotes that respect your margin. It works inside the tools your people already use.",
  screen: { shot: "/work/deal-truth/01_pipeline_verdict.png", alt: "Pipeline view with a verdict on each deal and the evidence behind it" },
  flow: {
    id: "rev",
    tag: "Workflow diagram · sample data",
    inLabel: "After a follow-up goes out",
    inputs: [["the follow-up thread", "mail"], ["the buyer's reply", "mail"]],
    auto: ["Watches the thread", "No answer in three business days drafts a nudge", "Two nudges with no answer tells the manager"],
    ai: ["Drafts the nudge", "When the buyer replies with a time, drafts the meeting booking"],
    check: { by: "a person", cap: "It goes out only when a person presses Send" },
    ready: { pill: "sent", out: "The nudge or the booking goes out", gain: "Deals are kept from going quiet." },
    held: { pill: "gone quiet", out: "The manager is told." },
  },
  pains: [
    {
      h: "The CRM is empty or wrong, and someone is updating it by hand.",
      ctx: "Reps don't update it, so leaders rebuild the pipeline from email before every meeting.",
      auto: "New opportunities are proposed only from real people writing in. Robots, your own staff, vendors and competitors are filtered out.",
      ai: "Reads the email behind each deal and shows the buying committee, the tone and the buyer's own words, linked to the source email.",
      you: "A person accepts each proposed record. Where the CRM says one thing and the email says another, it is flagged for you, not changed.",
    },
    {
      h: "Big deals go quiet, and we find out at quarter end.",
      ctx: "The follow-up was sent. Nobody noticed the reply never came.",
      auto: "After a follow-up goes out, the thread is watched. No answer in three business days drafts a nudge. Two nudges with no answer marks the deal gone quiet and tells the manager.",
      ai: "Drafts the nudge. When the buyer replies with a time, it drafts the meeting booking.",
      you: "A follow-up goes out only when a person presses Send. Leaders pick the deals that need them and approve a recovery plan.",
    },
    {
      h: "We can't tell which deals in the forecast are real.",
      ctx: "Every deal looks fine until the week it slips.",
      auto: "Leaders see what changed since yesterday on each deal. Escalation runs from the manager up to the CEO.",
      ai: "Gives each deal a verdict from the evidence, with the emails it relied on, and prepares a next move.",
      you: "Leaders accept or override the call with a reason, then freeze it, so the forecast you sign is the one on record.",
    },
    {
      h: "Quotes go out under margin, or sit in someone's inbox.",
      ctx: "Or the owner is back to quoting in the evenings and weekends.",
      auto: "Quote cost and margin are visible only to the roles you allow, and each quote goes to the person who signs off before it goes out.",
      ai: "Often not needed: rules handle the margin. Where quoting eats your evenings, we can build drafting from the job or deal record.",
      you: "Approve, reject or send back for changes. The resubmitted quote keeps its history.",
    },
  ],
  built: {
    title: "What your pipeline really says, from the buyer's own words.",
    label: OWN_SOFTWARE_LABEL,
    lede:
      "Each deal is read from the emails behind it, not from what someone typed into the CRM. Follow-ups are watched until they close, and leaders make the forecast call with the evidence in front of them.",
    steps: [
      { t: "Each deal shows what the buyer actually said" },
      { t: "New opportunities are proposed from real buyers" },
      { t: "Contradictions are flagged", d: "It reads alongside your CRM and does not write to it." },
      { t: "Follow-ups are watched until they close" },
      { t: "A person presses Send", d: "Anything that came from the follow-up loop can't be sent on its own." },
      { t: "Leaders make the call with the evidence" },
      { t: "Quotes with margin guardrails" },
    ],
    forYou: [
      "You see each deal through the buyer's own words, with the email behind them",
      "Deals that go quiet are visible to the manager before quarter end, not after",
      "Reps send fewer, better follow-ups, drafted for them, sent by them",
      "The forecast call carries its reasons, so the next meeting starts from facts",
      "Margin stays with the people who should see it",
    ],
    status: "Tested end to end on a copy with fictional companies; no accuracy or revenue figures are claimed.",
    buildable: [
      "Project reality: read your project tool, flag slipped and blocked work, and draft plan fields from the contract with the clause they came from",
    ],
    shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company and fictional deals. No real names or figures.",
    shots: [
      { src: "/work/deal-truth/01_pipeline_verdict.png", alt: "Pipeline view: forecast verdict comparing the CRM forecast with what customer behavior backs", caption: "The pipeline in one verdict: what the CRM says, what the buyers' own behavior backs, and the gap between them." },
      { src: "/work/deal-truth/02_suggestions_to_confirm.png", alt: "Deal ledger suggestions with accept, edit and reject", caption: "Suggested record changes, each with the evidence behind it. Nothing lands until a person accepts it." },
      { src: "/work/deal-truth/03_next_move.png", alt: "A deal's next move: ask the buyer about the budget review", caption: "One deal's next move, taken from what the buyer last said, with a follow-up email one click away." },
    ],
  },
  caps: [
    { name: "AI drafts the email, a person sends it once", what: "Each send needs its own approval. An interrupted send is reconciled so it goes out exactly once.", st: "running" },
  ],
  statusKey: [
    "Client work, name withheld: in use.",
  ],
  // Later items: NEW frictions from research-2026-12-03/industries/SYNTHESIS.md, not built yet.
  build: [
    ["Quotes drafted from the record", "The quote starts from the deal or job record, so nothing is typed twice and the owner gets the evening back."],
    ["One lead, every role knows where it stands", "From website inquiry to quote, delivery, invoice and payment, without a hand-off dropping the lead or its source."],
    ["Outreach from inside your system", "Prospecting and calling with consent records and a receipt for each send."],
    ["A Monday view of what changed", "One short digest of the deals that moved, slipped or went quiet last week."],
    ["Commissions you can check", "Each closed deal tied to the plan in force and the payout, with any gap shown with its evidence."],
    ["Contact data you can sell from", "Duplicate and outdated records found, and the feeds still filling them, merged or retired once a person confirms."],
  ],
  work: [
    ["/solutions/knowledge#built", "Team rooms", "Sales, finance and delivery deciding on one deal together."],
  ],
  parts: [
    ["/ai-sdr", "Quote and lead follow-up", "How the follow-up part is built."],
    ["/ai-receptionist", "Calls and bookings", "So inbound buyers reach a person or a booking."],
    ["/answer-engine-optimization", "Showing up in AI search", "So buyers who ask an AI find you."],
    ["/ai-agents-for-business", "AI agents, in practice", "What an agent should and shouldn't do on its own."],
  ],
  industries: [
    ["/industries/sales", "Sales organizations"],
    ["/industries/contractors", "Contractors"],
    ["/industries/operations", "Business operations"],
  ],
};

export default function RevenuePage() {
  return <SolutionArea {...DATA} />;
}
