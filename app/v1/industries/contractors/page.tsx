import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { CLIENT_HOT_COLD_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Contractors industry page (site v3, 3 Dec 2026). Claims rules: Hot & Cold is the only named
// client; scenarios are SCENARIOS with sample data, built only from capabilities that run today
// in our own systems (research-2026-12-03/MAUJI_FOR_CUSTOMERS.md §3, LIVE items only). Portal
// automation is built but not live, so it appears only under "what we can build for you".
// Pains from research-2026-12-03/industries/SYNTHESIS.md; quotes VERIFIED in industries/QUOTE_CHECK.md
// (r/Carpentry) and research-2026-12-03/QUOTE_CHECK.md #1. Estimate handoff, crew readiness, stock checks
// and billing-packet checks are NEW, so they appear only under "what we can build for you".
export const metadata: Metadata = withShare({
  title: "AI + Automation for Contractors | Kortex",
  description:
    "For HVAC, plumbing, electrical, MEP and general contractors: the office problems we hear most, the parts of the business that fix them, and the work behind it, starting with Hot & Cold.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/contractors" },
});

const DATA: IndustryPageProps = {
  industry: "Contractors",
  title: "The office should run as well as the crews do.",
  lede:
    "We build AI + Automation platforms around how your company already works: field tickets, payroll, quotes and the books, connected so each job is typed once. Contractors are where our first client work lives.",
  audience: "contractors",
  pains: [
    ["Every job gets typed again and again.", "The field ticket, the timesheet, the client's portal and the invoice each get the same job entered again, by hand, by a different person."],
    ["The field app drops a form, and someone types it again.", "Lag and lost forms on site turn into re-entry in the office, and an invoice that can't be finished."],
    ["Finished work sits unbilled, or unpaid.", "A missing waiver or billing document holds the invoice past the cutoff, and the job waits for its money."],
    ["The software keeps costing more, and the office still does the work.", "License fees climb while someone in the back office still reworks the numbers to get an accurate financial statement."],
    ["Techs can't see their day.", "Dispatch lives in calls, texts and memory. Changes happen in a phone call, and whoever took it is the only one who knows."],
    ["The estimate doesn't follow the job.", "Quantities, assumptions and pricing get copied from the takeoff to a spreadsheet to the job system, and something drops on the way."],
    ["The answer to a site question gets lost.", "An RFI gets reworded on its way up, the answer comes back to a different question, and nobody can find the original."],
    ["Payroll and compliance problems show up at the deadline.", "Wage classes, overtime and fringe benefits are fixed at payroll time, so the exceptions surface when there is no time left to fix them."],
    ["Quotes go quiet and nobody chases them.", "Open quotes sit without a follow-up because the office is busy with today's jobs."],
  ],
  quotes: [
    { text: "I currently have two unpaid bills from the last year. One for $16k, one for $2k.", cite: "Posted in r/Carpentry on Reddit" },
    { text: "Everything else i spend more time checking the AIs work than it would take me to actually do it myself.", cite: "Posted in r/ConstructionManagers on Reddit" },
  ],
  unit: "business",
  areas: [
    ["/v1/solutions/operations", "Field & operations", "Each job typed once, used everywhere", "Field tickets that work offline, flow into payroll and the books, and give the office one place to see each job."],
    ["/v1/solutions/finance", "Finance & approvals", "Bills and payments with a clear sign-off", "Approvals that show the documents behind them, with a record of who approved exactly what."],
    ["/v1/solutions/revenue", "Revenue & deals", "Quotes that get followed up", "Follow-ups drafted for open quotes, sent only after a person approves them."],
    ["/v1/solutions/knowledge", "Team knowledge", "Answers from your own jobs and documents", "Ask about a job, a contract or a past decision and get the answer with the document it came from."],
  ],
  workTitle: "One client system, and the pieces we built to the same standard.",
  work: [
    { href: "/v1/work/field-operations", title: "Hot & Cold: from spreadsheets to one system", text: "A union mechanical contractor. Field tickets, union payroll and the books in one system. Union wage class applied as hours go in, fringe benefits reconciled to QuickBooks every month, tickets that work offline.", label: CLIENT_HOT_COLD_LABEL, client: true },
    { href: "/v1/work/finance-approvals", title: "Approvals that keep what the approver saw", text: "The approver sees the packet with its documents and duplicate checks. The record keeps exactly what was approved, and the person who asked can't approve their own request." },
    { href: "/v1/work/deal-truth", title: "Follow-ups that close the loop", text: "When a thread goes quiet, a nudge is drafted. A person presses Send. After repeated silence, the manager sees it." },
    { href: "/v1/work/team-rooms", title: "One room per job, with outsiders on a time limit", text: "Bring in a subcontractor as a guest with a named sponsor and an end date. When the date passes, access ends." },
  ],
  scenariosTitle: "Two scenarios, step by step.",
  screen: { shot: "/work/field-operations/04_union_hours.png", alt: "Union hours grouped by wage class", caption: "Real screen from the Hot & Cold system, filled with sample data." },
  flow: {
    id: "ctr",
    tag: "Workflow diagram · sample data",
    inLabel: "Open quotes",
    inputs: [["open quotes", "doc"], ["no reply from the customer", "mail"]],
    auto: ["A scheduled run lists open quotes with no reply", "Puts each draft in one inbox", "Sends an approved email once"],
    ai: ["Drafts a follow-up for each one, in the wording the owner set"],
    check: { by: "a person", cap: "The office manager reviews them" },
    ready: { pill: "approved", out: "The follow-up goes out once", gain: "Quotes stop going quiet by accident." },
    held: { pill: "to a person", out: "Sends wait for a person." },
  },
  scenarios: [
    {
      t: "Open quotes get followed up, and approved before they send",
      who: "An HVAC company with a busy office and an owner who spends the day on job sites.",
      steps: [
        "A scheduled run lists open quotes with no reply from the customer.",
        "It drafts a follow-up for each one, in the wording the owner set.",
        "The office manager reviews them in one inbox where everything waiting on a person lives.",
        "An approved email sends once, even if the connection drops mid-send.",
        "The owner approves the larger quotes from his phone between jobs.",
      ],
      res: "Quotes stop going quiet by accident. Sends wait for a person, and nobody gets the same email twice.",
    },
    {
      t: "Branch two gets branch one's working setup, checked before it runs",
      who: "A plumbing business with three branches and one way of dispatching that works.",
      steps: [
        "The dispatch and reporting workflow that works at branch one is packaged with its rules and checks.",
        "It installs at branch two switched off. Installing it turns nothing on.",
        "A dry run shows what it will read, what it is allowed to do and what it will cost, and writes nothing.",
        "A named person signs off, and only then does it start.",
        "Each branch sees its own jobs and customers, not the others'.",
      ],
      res: "A proven way of working spreads branch by branch, without a risky go-live day.",
    },
  ],
  build:
    "every site question and its answer kept on the job record, word for word, so the original is never lost; the estimate carried into the job, so scope, quantities and pricing are not retyped; a readiness check before a crew is sent, showing what still blocks the site; a stock check before a purchase order, so the same material isn't ordered twice; a billing packet checked for missing documents before the cutoff; and checks of supplier and permit portals run automatically, limited to the sites you allow, with screenshots kept as proof and a clear next step when a check fails.",
  trades: [
    ["/v1/mep-contractors", "MEP contractors"],
    ["/v1/hvac-operations-software", "HVAC"],
    ["/v1/plumbing-software", "Plumbing"],
    ["/v1/electrical-contractor-software", "Electrical"],
    ["/v1/construction-contractors", "Construction contractors"],
    ["/v1/builders-and-general-contractors", "Builders and general contractors"],
    ["/v1/certified-payroll", "Certified payroll"],
    ["/v1/custom-field-service-software", "Field-service software built for you"],
    ["/v1/custom-construction-software", "Construction software built for you"],
  ],
};

export default function ContractorsPage() {
  return <IndustryPage {...DATA} />;
}
