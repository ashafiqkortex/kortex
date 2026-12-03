import type { Metadata } from "next";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Sales organisations industry page (site v3, 3 Dec 2026). Quote is VERIFIED in
// research-2026-12-03/QUOTE_CHECK.md (#6). Scenarios use LIVE capabilities only
// (MAUJI_FOR_CUSTOMERS.md §3). Self-filling deal records are shown as built and tested (deal-truth),
// not under "what we can build for you".
export const metadata: Metadata = {
  title: "AI + Automation for Sales Organisations | Kortex",
  description:
    "For sales teams and revenue leaders: several CRMs to update, big deals going quiet, discount approvals in email and account knowledge that leaves with the rep. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/sales" },
};

const DATA: IndustryPageProps = {
  industry: "Sales organisations",
  title: "Less updating. More selling.",
  lede:
    "We build AI + Automation platforms that read the deal from the evidence: emails, calls and documents. Follow-ups are drafted for a person to send, approvals carry their history, and the account’s story stays when the rep moves on.",
  audience: "sales teams",
  pains: [
    ["Reps update the same deal in several places.", "The real selling happens in email, phone and spreadsheets. The systems get updated afterwards, if at all."],
    ["The CRM is empty or wrong.", "Leaders forecast from records that reps didn't have time to fill in."],
    ["Big deals go quiet and we hear at quarter end.", "A follow-up slips, then another, and nobody above the rep sees it until it's too late."],
    ["Discount approvals live in email threads.", "The approver can't see the history, and nobody can prove later what they approved."],
    ["When a rep leaves, the account history leaves too.", "Why a price was agreed, who the real buyer is, what was promised: gone with the inbox."],
    ["Leadership wants an AI win every week.", "The ask is a magic agent. The need is less admin and fewer deals falling through the cracks."],
  ],
  quote: {
    text: "It just became 4 different CRMs or CRM adjacent files.",
    cite: "POSTED IN A SALES FORUM ON REDDIT",
  },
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
    "quotes drafted from the deal record, so nothing is typed twice, and one short Monday digest of the deals that moved, slipped or went quiet last week.",
};

export default function SalesPage() {
  return <IndustryPage {...DATA} />;
}
