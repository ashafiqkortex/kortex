import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Financial view + approval chains (WORK_INVENTORY.md section 4). Built in our own software; the
// approver-away stand-in passed the end-to-end test on a fictional-company copy; the wider
// financial view is outside the release being prepared. Nothing moves money. The one number is
// from the approved own-system list (MESSAGING_BRIEF.md section 5) with its exact label.
// Partly built, so only under "What we can build": parallel approval policies, simulating a
// policy before switching it on, and complete send-back recovery paths (ORG-FLOWS OG-05).
// Accounting product names are not given (only one is proven).
export const metadata: Metadata = withShare({
  title: "Finance & approvals: see the document behind the number | Kortex",
  description:
    "A read-only financial view that ties figures to their documents and finds gaps before month end, and approvals that record exactly what the approver saw. Client work, name withheld; built and tested.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/finance-approvals" },
});

const D: WorkData = {
  area: "Finance & approvals",
  title: "See the document behind the number. Prove what the approver saw.",
  label: OWN_SOFTWARE_LABEL,
  lede:
    "A read-only view over your books and your documents that finds the gaps before month end, and an approval chain that records exactly what was put in front of the person who said yes.",
  friction: [
    "I can't see the document behind a number, and gaps show up at month end.",
    "Approvals happen in email, so nobody can prove what the approver actually looked at.",
  ],
  flow: <Flow spec={{
    id: "wfa",
    tag: "Workflow diagram · sample data",
    inLabel: "Read, not written",
    inputs: [["invoices and contracts", "doc"], "the ledger", "a payment request"],
    auto: ["Ties each fact to the ledger row it belongs to", "Fixed checks find the gaps", "Assembles the approval packet. No AI in this step"],
    ai: ["Reads invoices and contracts and takes out the facts"],
    check: { by: "the approver", cap: "The approver signs what they saw" },
    ready: { pill: "signed", out: "Bound to exactly the packet shown", gain: "The record keeps what they saw, and who, when and why." },
    held: { pill: "refused", out: "No one approves their own request." },
  }} />,
  checkStep: 3,
  steps: [
    { t: "It reads, it doesn't write", d: "Read-only over your accounting system plus a folder of documents it watches. Facts are taken from invoices and contracts and tied to the ledger rows they belong to." },
    { t: "Gaps are found by rules, not guesses", d: "Fixed checks look for a trial balance out of tie, documents missing from the books, and items gone stale. The database computes the figures, not the AI, and a figure the engine didn't produce is withheld." },
    { t: "The approval packet assembles itself", d: "The evidence chain, the payee's history, duplicate and separation-of-duties flags, the documents cited, and a rule-based recommendation. No AI in this step." },
    { t: "The approver signs what they saw", d: "The approval is bound to a fingerprint of exactly the packet shown, so the record keeps what they saw as well as who, when and why." },
    { t: "No one approves their own request", d: "The person who submitted can't decide it. A refused attempt is logged too." },
    { t: "Nobody away holds it up", d: "When the approver is away, a stand-in is picked. The stand-in's own permissions still apply, there is no passing it on again, and nothing approves itself. Sent-back requests can be fixed and resubmitted." },
    { t: "It doesn't move money", d: "Approval gates the human act of paying. Paying stays with your people and your bank." },
  ],
  panel: {
    app: "Financial view",
    company: "fictional company",
    screens: [
      {
        tab: "Gap found", title: "Credit not applied", sub: "Found by a fixed check · 1 Dec",
        rows: [
          { k: "Credit memo 118 · Velvet Comet Supplies", v: "$16,100", tag: "in documents", tone: "hi" },
          { k: "Ledger 6100 · supplier credits", v: "not applied", tag: "missing from books", tone: "warn" },
          { k: "Source", v: "credit-memo-118.pdf · p.1" },
        ],
      },
      {
        tab: "Packet", title: "Approval packet · apply credit 118", sub: "Assembled by rules, no AI",
        rows: [
          { k: "Evidence chain", v: "memo → RMA 5521 → ledger 6100", tone: "hi" },
          { k: "Payee history", v: "14 invoices, 0 disputes" },
          { k: "Duplicate check", tag: "none found", tone: "ok" },
          { k: "Separation of duties", tag: "submitter ≠ approver", tone: "ok" },
          { k: "Recommendation", v: "Apply" },
        ],
      },
      {
        tab: "Sign", title: "Controller approves", sub: "Bound to this exact packet",
        rows: [
          { k: "Packet fingerprint", v: "c71e…02b9", tag: "recorded", tone: "hi" },
          { k: "Who · when", v: "Controller · 2 Dec, 10:14" },
          { k: "Why", v: "Credit confirmed against RMA" },
        ],
        act: { ok: "Approve", who: "Controller decides" },
      },
      {
        tab: "Away", title: "Controller away until 9 Dec", sub: "Stand-in picked",
        rows: [
          { k: "Stand-in", v: "Finance manager", tag: "own permissions apply", tone: "hi" },
          { k: "Pass it on again", tag: "not allowed", tone: "dim" },
          { k: "Approve automatically", tag: "not allowed", tone: "dim" },
        ],
      },
      {
        tab: "Refused", title: "Approval refused", sub: "Logged",
        rows: [
          { k: "Submitter tried to approve their own request", tag: "refused", tone: "warn" },
          { k: "Logged", v: "2 Dec, 09:58" },
        ],
        note: "The refused attempt stays on the record next to the approval.",
      },
    ],
  },
  forYou: [
    "Each figure your controller signs can be followed back to its document",
    "Gaps are found during the month, not at close",
    "Approvals carry their evidence, so audit questions have answers",
    "An absent approver doesn't stall the queue, and doesn't loosen the rules",
    "Your books stay where they are: it reads them and doesn't change them",
  ],
  measured: [
    {
      n: "19,547",
      d: "financial figures, each one linked to the document it came from",
      src: "MEASURED ON THIS SYSTEM, WHICH WE BUILT AND RUN, NAME WITHHELD, MAY TO NOVEMBER 2026. NOT YET OFFERED AS A RELEASE.",
    },
  ],
  areas: [
    { label: "Finance & approvals", slug: "finance" },
    { label: "Field & operations", slug: "operations" },
  ],
  industries: [
    { label: "Accounting firms", slug: "accounting" },
    { label: "Business operations", slug: "operations" },
    { label: "Contractors", slug: "contractors" },
    { label: "Legal", slug: "legal" },
  ],
  status:
    "Client work, name withheld. The stand-in for an absent approver passed our end-to-end test on a copy with fictional companies; the wider financial view is built and tested and is not yet offered as a release.",
  buildable: [
    "Approval policies that run in parallel, with different approvers for different amounts or types",
    "Try a new approval policy on past requests before you switch it on",
    "A full path back for every rejection, so a refused request is fixed and re-raised, not lost",
  ],
  shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company and a fictional supplier. No real names or figures.",
  shots: [
    { src: "/work/finance-approvals/02_approval_packet.png", alt: "Approval packet: a bill that differs from its document, with the evidence attached", caption: "The approver sees the bill, its document and the difference before deciding. Their own approval limit still applies." },
    { src: "/work/finance-approvals/01_needs_a_human.png", alt: "Needs a human: findings to confirm or dismiss", caption: "What needs a person, in order: a bill that disagrees with its document, an invoice missing from the books." },
  ],
};

export default function FinanceApprovalsWork() {
  return <WorkPage d={D} />;
}
