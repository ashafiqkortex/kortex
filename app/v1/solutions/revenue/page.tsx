import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Revenue & deals (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §3 and §6 and MAUJI_FOR_CUSTOMERS.md #15. The deal pieces are
// built and tested on copies with sample companies, never "live". There is no large-deal threshold in
// the code: the follow-up watch covers every follow-up. Outreach sending and calling are not built.
export const metadata: Metadata = withShare({
  title: "Revenue and deals: AI + Automation for pipeline truth and follow-up | Kortex",
  description:
    "Deal records filled from real email, follow-ups that get chased before deals go quiet, and quotes that respect your margin. AI + Automation built around your pipeline, owned by you.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/solutions/revenue" },
});

const DATA: SolutionAreaProps = {
  area: "Revenue & deals",
  title: "Know which deals are real.",
  accent: "Keep deals from going quiet.",
  lede:
    "We build AI + Automation around your pipeline: records filled from the email your team already sends, follow-ups that get chased, and quotes that respect your margin. It works inside the tools your people already use.",
  screen: { shot: "/work/deal-truth/01_pipeline_verdict.png", alt: "Pipeline view with a verdict on each deal and the evidence behind it", note: "Client work, name withheld. Built and tested." },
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
  caps: [
    { name: "Deal page with the evidence", what: "Verdict, buying committee, tone and the buyer's words, each linked to its source email, with a prepared next move.", st: "tested" },
    { name: "Records that fill themselves", what: "Opportunities proposed from real senders only, accepted by a person. CRM claims that contradict email are flagged, not overwritten.", st: "tested" },
    { name: "Follow-ups that get chased", what: "Thread watched after sending, nudge drafted after three business days, manager told after two unanswered nudges.", st: "tested" },
    { name: "Leader call with a reason", what: "Accept or override each forecast call with a reason, freeze it, escalate from manager up to CEO.", st: "tested" },
    { name: "Quote approvals with margin guardrails", what: "Cost and margin visible by role, approve, reject and resubmit.", st: "tested" },
    { name: "AI drafts the email, a person sends it once", what: "Each send needs its own approval. An interrupted send is reconciled so it goes out exactly once.", st: "running" },
  ],
  statusKey: [
    "Client work, name withheld: built and tested on copies with sample companies.",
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
    ["/v1/work/deal-truth", "Deal truth", "Pipeline read from email, follow-ups, quote approvals."],
    ["/v1/work/team-rooms", "Team rooms", "Sales, finance and delivery deciding on one deal together."],
  ],
  parts: [
    ["/v1/ai-sdr", "Quote and lead follow-up", "How the follow-up part is built."],
    ["/v1/ai-receptionist", "Calls and bookings", "So inbound buyers reach a person or a booking."],
    ["/v1/answer-engine-optimization", "Showing up in AI search", "So buyers who ask an AI find you."],
    ["/v1/ai-agents-for-business", "AI agents, in practice", "What an agent should and shouldn't do on its own."],
  ],
  industries: [
    ["/v1/industries/sales", "Sales organizations"],
    ["/v1/industries/contractors", "Contractors"],
    ["/v1/industries/operations", "Business operations"],
  ],
};

export default function RevenuePage() {
  return <SolutionArea {...DATA} />;
}
