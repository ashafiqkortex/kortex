import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Sales organizations industry page (site v3, 3 Dec 2026). Quote is VERIFIED in
// research-2026-12-03/QUOTE_CHECK.md (#6). Scenarios use LIVE capabilities only
// (MAUJI_FOR_CUSTOMERS.md §3). Self-filling deal records are shown as built and tested (deal-truth),
// not under "what we can build for you". Pains from research-2026-12-03/industries/SYNTHESIS.md; the
// CRM-admin pain is paraphrased (the forum quote was UNREACHABLE in the check), so no quote marks.
// Commission checks, contact cleanup and security questionnaires are NEW: "what we can build" only.
export const metadata: Metadata = withShare({
  title: "AI + Automation for Sales Organizations | Kortex",
  description:
    "For sales teams and revenue leaders: several CRMs to update, big deals going quiet, discount approvals in email and account knowledge that leaves with the rep. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/sales" },
});

const DATA: IndustryPageProps = {
  industry: "Sales organizations",
  title: "Less updating. More selling.",
  lede:
    "We build AI + Automation platforms that read the deal from the evidence: emails, calls and documents. Follow-ups are drafted for a person to send, approvals carry their history, and the account’s story stays when the rep moves on.",
  audience: "sales teams",
  pains: [
    ["Reps update the same deal in several places.", "Every call means a note, a field and a stage to update by hand. The real selling happens in email and phone, and the systems get updated afterwards, if at all."],
    ["The CRM is full of old and duplicate records.", "Contacts from a past market, duplicates and dead numbers, still being fed by workflows nobody switched off."],
    ["Deals look solid until the last week of the quarter.", "A follow-up slips, a buyer blocker never makes it into the record, and nobody above the rep sees it until it's too late."],
    ["Nobody is sure the commission is right.", "Closed deals go missing between the CRM and finance, plans change mid-year, and reps check their own payouts by hand."],
    ["A stack of tools per rep, and forecasting is still a guess.", "Every new seat adds a login and a bill, and the number leadership needs still comes from a spreadsheet."],
    ["The tools watch reps instead of helping them.", "Activity tracking turns into a scoreboard, and the time goes into looking busy rather than selling."],
    ["A security questionnaire holds up the deal.", "Long questionnaires, answered again from scratch, waiting on someone in security or legal."],
    ["Discount approvals live in email threads.", "The approver can't see the history, and nobody can prove later what they approved."],
    ["When a rep leaves, the account history leaves too.", "Why a price was agreed, who the real buyer is, what was promised: gone with the inbox."],
  ],
  quotes: [
    { text: "It just became 4 different CRMs or CRM adjacent files.", cite: "Posted in r/sales on Reddit" },
  ],
  unit: "business",
  areas: [
    ["/v1/solutions/revenue", "Revenue & deals", "Each deal's real state, from the evidence", "The buyer's own words with the source email, and a prepared next move, instead of a field a rep forgot to update."],
    ["/v1/solutions/finance", "Finance & approvals", "Discounts and margins with a clear sign-off", "Requests above policy go to the right approver with the history attached, and the pricing rule itself is protected."],
    ["/v1/solutions/knowledge", "Team knowledge", "Account history that stays", "Decisions and the reasons for them, kept with the account, not in one rep's inbox."],
  ],
  workTitle: "Pieces we built and tested for revenue teams.",
  work: [
    { href: "/v1/work/deal-truth", title: "Deals read from the evidence, follow-ups that close the loop", text: "Each deal shows the buyer's own words with the source email and a prepared next move. When a thread goes quiet, a nudge is drafted and a person presses Send. After repeated silence, the manager sees it." },
    { href: "/v1/work/team-rooms", title: "Deal rooms where sales, finance and delivery decide together", text: "Each answer runs with the asker's own access. If someone isn't cleared to see a figure, the room asks a person who is, rather than deciding on its own." },
    { href: "/v1/work/support-loop", title: "After the sale: support that asks permission once", text: "After a customer files a request, support asks once whether it may open their page and fix the problem without them. The customer can change the answer at any time.", label: NOT_RELEASED_LABEL },
  ],
  scenariosTitle: "Three scenarios, step by step.",
  screen: { shot: "/work/deal-truth/02_suggestions_to_confirm.png", alt: "Suggested CRM updates waiting for the rep to confirm", note: "Client work, name withheld. Built and tested." },
  flow: {
    id: "sal",
    tag: "Workflow diagram · sample data",
    inLabel: "Above policy",
    inputs: ["a discount request", ["the deal's full history", "doc"]],
    auto: ["Lands the request in one inbox with the deal's history", "Holds the pricing rule with its exact wording", "Approval needs a fingerprint or face check"],
    ai: [],
    aiNone: "Not needed. The pricing rule decides what needs a yes.",
    check: { by: "a director", cap: "A director signs off" },
    ready: { pill: "approved", out: "A fast answer for the rep", gain: "A record finance can rely on." },
    held: { pill: "can't approve", out: "An old open session." },
  },
  scenarios: [
    {
      t: "Discount approvals that carry their history",
      who: "A B2B sales team where discounts above policy need a director's yes.",
      steps: [
        "A discount request above policy lands in one inbox with the deal's full history.",
        "The approver signs off with a fingerprint or face check. An old open session can't approve.",
        "The pricing rule itself is adopted with its exact wording, and changing it needs sign-off.",
      ],
      res: "Fast answers for reps, and a record finance can rely on.",
    },
    {
      t: "Account briefs before the meeting, with sources",
      who: "A team that walks into first meetings having read too little.",
      steps: [
        "A scheduled workflow builds a brief on each account before the meeting.",
        "Each answer in the brief shows the sources it checked.",
        "The first run is a dry run: the team sees what it will read and what it will cost, before it writes anything.",
      ],
      res: "Reps walk in prepared, and can check where each point came from.",
    },
    {
      t: "A rep leaves mid-quarter; the accounts don't go cold",
      who: "A team with long sales cycles and the usual turnover.",
      steps: [
        "Decisions on each account, and why they were made, are kept as the work happens.",
        "The newest agreed decision comes first. A later proposal doesn't quietly replace it.",
        "The next rep reads the record and picks up where the last one stopped.",
      ],
      res: "Customers don't have to explain themselves twice.",
    },
  ],
  build:
    "quotes drafted from the deal record, so nothing is typed twice; one short Monday digest of the deals that moved, slipped or went quiet last week; commission checks that tie each closed deal to the plan in force and the payout, with any gap shown with its evidence; duplicate and outdated records found, and the feeds still filling them, merged or retired once a person confirms; and security questionnaires drafted from your approved answers and routed to security or legal to sign off, each with its source, its owner and the date it was last checked.",
};

export default function SalesPage() {
  return <IndustryPage {...DATA} />;
}
