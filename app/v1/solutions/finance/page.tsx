import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Finance & approvals (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §4 and §6, MAUJI_FOR_CUSTOMERS.md #9 and #15, and the Hot & Cold
// case study. The financial view and approval packet are on main but outside the current release, so they
// are "not yet released". Not claimed: that every number traces to its document (binding not re-measured).
// Accounting products other than QuickBooks (Hot & Cold's own) are not named.
export const metadata: Metadata = withShare({
  title: "Finance and approvals: AI + Automation for the books, approvals and receivables | Kortex",
  description:
    "See the document behind each number, find gaps before month end, and prove what an approver saw. AI + Automation built around your books, owned by you.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/solutions/finance" },
});

const DATA: SolutionAreaProps = {
  area: "Finance & approvals",
  title: "See the document behind the number.",
  accent: "Prove what the approver saw.",
  lede:
    "We build AI + Automation around your books: a read-only view tied to the invoices and contracts behind each figure, gap checks that run before month end, and approvals with a record of exactly what was signed.",
  screen: { shot: "/work/finance-approvals/02_approval_packet.png", alt: "Approval packet showing what the approver saw and the approval limit", note: "Client work, name withheld. Built and tested." },
  flow: {
    id: "fin",
    tag: "Workflow diagram · sample data",
    inLabel: "From your books",
    inputs: ["a late invoice", "the customer's history", ["the email thread", "mail"]],
    auto: ["Pulls late invoices from your books", "Adds their age and the customer's history", "Refreshes on a schedule"],
    ai: ["Reads the invoice and the email thread", "Drafts the reminder or collections letter"],
    check: { by: "a person", cap: "A person approves each send" },
    ready: { pill: "approved", out: "The reminder goes out once", gain: "Chasing late invoices stops waiting for a spare hour." },
    held: { pill: "stays with you", out: "Disputes and payment plans." },
  },
  pains: [
    {
      h: "QuickBooks runs the office, and nothing talks to it.",
      ctx: "Invoices, contracts and bills sit in folders the books never see.",
      auto: "Reads your accounting system and a watched document folder, read-only. Facts from invoices and contracts are tied to the ledger rows they belong to.",
      ai: "Reads the invoices and contracts and pulls out the facts. The database computes the figures, and a number the engine did not produce is held back rather than shown.",
      you: "The view is read-only. Your books stay where they are, in the system your team already uses.",
    },
    {
      h: "Gaps show up at month end.",
      ctx: "A missing bill or a trial balance out of tie turns up after the close, when it costs the most.",
      auto: "Rule-based checks run without AI: trial balance out of tie, documents missing from the books, items gone stale.",
      ai: "Not needed to find the gap. AI helps only where a document has to be read to explain it.",
      you: "Your controller sees each gap with the document behind it and decides what happens next.",
    },
    {
      h: "Approvals happen in email, and nobody can prove what the approver saw.",
      ctx: "When a payment is questioned later, all you have is a thread that says yes.",
      auto: "The approval packet is assembled for the approver: evidence, payee history, duplicate and segregation-of-duties flags, document citations and a recommendation from your rules.",
      ai: "Not used for the recommendation. It comes from your rules, so the same packet gets the same answer twice.",
      you: "The approver signs a fingerprint of exactly the packet shown. The person who asked can't approve their own request, refused attempts are logged, and paying stays a human act.",
    },
    {
      h: "The approver is away, and the work stops.",
      ctx: "Payments and closes wait a week for one signature.",
      auto: "A stand-in is picked when the approver is away, set by hand or taken from HR. The stand-in's own permissions still apply, and uncovered work escalates.",
      ai: "No AI involved. This is a rule, and it should behave the same way every time.",
      you: "No automatic approvals, and the stand-in can't hand it on again.",
    },
    {
      h: "We don't trust our own receivables number.",
      ctx: "And chasing late invoices falls to whoever has a spare hour.",
      auto: "Late invoices pulled from your books with their age and the customer's history, refreshed on a schedule.",
      ai: "Drafts the reminder or collections letter from the invoice and the email thread.",
      you: "A person approves each send, and it goes out once. Disputes and payment plans stay with you.",
    },
  ],
  caps: [
    { name: "Read-only financial view", what: "Reads the accounting system and a document folder, extracts facts from invoices and contracts and ties them to ledger rows. Figures come from the database, not the AI.", st: "tested" },
    { name: "Gap checks without AI", what: "Trial balance out of tie, documents missing from the books, stale items.", st: "tested" },
    { name: "Approval packet with a fingerprint", what: "Evidence, payee history, duplicate and segregation-of-duties flags, a rules-based recommendation, and a record of exactly what the approver saw.", st: "built" },
    { name: "A stand-in when the approver is away", what: "Picks one cover, keeps their own permissions, no re-delegation and no automatic approval.", st: "tested" },
    { name: "Invoices built from the job record", what: "At Hot & Cold the invoice comes from the same record as the field ticket, two-way with QuickBooks.", st: "client" },
    { name: "Fringe benefits reconciled monthly", what: "At Hot & Cold, fringe benefits are reconciled to QuickBooks every month.", st: "rolling" },
    { name: "AI drafts the email, a person sends it once", what: "Each send needs its own approval. An interrupted send is reconciled so it goes out exactly once.", st: "running" },
    { name: "AI cost covered before it is spent", what: "Each AI step is covered by an allowance before it runs, and a cost that isn't known yet shows as unknown, not zero.", st: "running" },
  ],
  statusKey: [
    "In use at a client: Hot & Cold, a union mechanical contractor.",
    "Client work, name withheld: in use.",
    "Client work, name withheld: built and tested on copies with sample companies.",
  ],
  // Later items: NEW frictions from research-2026-12-03/industries/SYNTHESIS.md, not built yet.
  build: [
    ["Receivables you can act on", "Late invoices ranked by what is holding up cash, with reminders drafted for a person to send."],
    ["Approval rules you can rehearse", "Try a new approval policy on past requests before switching it on, and run approvals in parallel where your policy allows."],
    ["Signed scope to invoice", "Signed scope, customer acceptance and invoice eligibility joined up, so billable work is billed."],
    ["Every finished job billed and paid", "A check that each finished job has its billing documents before the cutoff, was invoiced, and was paid, with the gaps listed for a person to chase."],
    ["Books you can trust after a cleanup", "Duplicate bank-feed imports, missing periods and unexplained opening balances flagged before the close, with a reviewer's sign-off."],
    ["The reason kept with each adjustment", "Every change to the books carries its before and after, the reason and the document behind it."],
    ["Payroll and the ledger in agreement", "Each pay run compared with the books, with mismatches in one list instead of a manual check of every run."],
  ],
  work: [
    ["/v1/work/finance-approvals", "Financial view and approvals", "Documents behind the numbers, packets an approver can trust."],
    ["/v1/work/field-operations", "Hot & Cold", "Invoices built from the same record as the field ticket."],
  ],
  parts: [
    ["/v1/ai-agent-development", "Custom AI + Automation", "How we build a system around your data."],
    ["/v1/ai-employee", "What AI can safely handle", "And what should stay with a person."],
    ["/v1/certified-payroll", "Certified payroll", "Prevailing wage and the WH-347, explained."],
  ],
  industries: [
    ["/v1/industries/accounting", "Accounting firms"],
    ["/v1/industries/operations", "Business operations"],
    ["/v1/industries/contractors", "Contractors"],
  ],
};

export default function FinancePage() {
  return <SolutionArea {...DATA} />;
}
