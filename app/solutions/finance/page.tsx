import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import { FALLS_ON_US } from "@/components/v1/answers";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Finance & approvals (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §4 and §6, MAUJI_FOR_CUSTOMERS.md #9 and #15, and the Hot & Cold
// case study. The financial view and approval packet are on main but outside the current release, so they
// are "not yet released". Not claimed: that every number traces to its document (binding not re-measured).
// Accounting products other than QuickBooks (Hot & Cold's own) are not named.
// #built (6 Dec 2026): the old /work/finance-approvals page, merged here. Nothing moves money. The one number is
// from the approved list with its exact label. Parallel policies and rehearsing a policy are partly built, so they
// sit under "What we can build". Lines already said in the pains are not repeated: those steps keep their title.
export const metadata: Metadata = withShare({
  title: "Finance and Approvals | What We Solve and What We Built | Kortex",
  description:
    "See the document behind each number, find gaps before month end, and prove what an approver saw, with the financial view and approvals we built on real screens. Client work, name withheld.",
  alternates: { canonical: "https://kortexconsulting.com/solutions/finance" },
});

const DATA: SolutionAreaProps = {
  area: "Finance & approvals",
  costExtra: [FALLS_ON_US],
  title: "See the document behind the number.",
  accent: "Prove what the approver saw.",
  lede:
    "We build AI + Automation around your books: a read-only view tied to the invoices and contracts behind each figure, gap checks that run before month end, and approvals with a record of exactly what was signed.",
  screen: { shot: "/work/finance-approvals/02_approval_packet.png", alt: "Approval packet showing what the approver saw and the approval limit" },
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
  built: {
    title: "A financial view tied to its documents, and approvals that keep what the approver saw.",
    label: OWN_SOFTWARE_LABEL,
    lede:
      "A read-only view over your books and your documents that finds the gaps before month end, and an approval chain that records exactly what was put in front of the person who said yes.",
    steps: [
      { t: "It reads, it doesn't write" },
      { t: "Gaps are found by rules, not guesses" },
      { t: "The approval packet assembles itself" },
      { t: "The approver signs what they saw", d: "The record keeps what they saw as well as who, when and why." },
      { t: "No one approves their own request" },
      { t: "Nobody away holds it up", d: "Sent-back requests can be fixed and resubmitted." },
      { t: "It doesn't move money" },
    ],
    forYou: [
      "Figures link back to the document they came from, so a controller can check before signing",
      "Gaps are found during the month, not at close",
      "Approvals carry their evidence, so audit questions have answers",
      "An absent approver doesn't stall the queue, and doesn't loosen the rules",
    ],
    measured: [
      {
        n: "19,547",
        d: "financial figures, each one linked to the document it came from",
        src: "MEASURED ON THIS SYSTEM, WHICH WE BUILT, NAME WITHHELD, MAY TO NOVEMBER 2026. BUILT AND TESTED.",
      },
    ],
    status:
      "The stand-in for an absent approver passed our end-to-end test on a copy with fictional companies; the wider financial view is built and tested.",
    buildable: [
      "A way back after a rejection, so a refused request can be fixed and re-raised, not lost",
    ],
    shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company and a fictional supplier. No real names or figures.",
    shots: [
      { src: "/work/finance-approvals/02_approval_packet.png", alt: "Approval packet: a bill that differs from its document, with the evidence attached", caption: "The approver sees the bill, its document and the difference before deciding. Their own approval limit still applies." },
      { src: "/work/finance-approvals/01_needs_a_human.png", alt: "Needs a human: findings to confirm or dismiss", caption: "What needs a person, in order: a bill that disagrees with its document, an invoice missing from the books." },
    ],
  },
  caps: [
    { name: "Invoices built from the job record", what: "At Hot & Cold the invoice comes from the same record as the field ticket, two-way with QuickBooks.", st: "client" },
    { name: "Fringe benefits reconciled monthly", what: "At Hot & Cold, fringe benefits are reconciled to QuickBooks every month.", st: "rolling" },
    { name: "AI drafts the email, a person sends it once", what: "Each send needs its own approval. An interrupted send is reconciled so it goes out exactly once.", st: "running" },
    { name: "AI cost covered before it is spent", what: "Each AI step is covered by an allowance before it runs, and a cost that isn't known yet shows as unknown, not zero.", st: "running" },
  ],
  statusKey: [
    "In use at a client: Hot & Cold, a union mechanical contractor.",
    "Client work, name withheld: in use.",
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
    ["/solutions/operations#built", "Hot & Cold", "Invoices built from the same record as the field ticket."],
  ],
  parts: [
    ["/ai-agent-development", "Custom AI + Automation", "How we build a system around your data."],
    ["/ai-employee", "What AI can safely handle", "And what should stay with a person."],
    ["/certified-payroll", "Certified payroll", "Prevailing wage and the WH-347, explained."],
  ],
  industries: [
    ["/industries/accounting", "Accounting firms"],
    ["/industries/operations", "Business operations"],
    ["/industries/contractors", "Contractors"],
  ],
};

export default function FinancePage() {
  return <SolutionArea {...DATA} />;
}
