import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Accounting firms industry page (site v3, 3 Dec 2026). Pains from research-2026-12-03
// (MID_MARKET.md T1-T3, SMB.md, industries/SYNTHESIS.md). Quotes VERIFIED in industries/QUOTE_CHECK.md
// (the r/Bookkeeping one is a fragment, kept without a full stop). Close checks, adjustment log, cleanup
// scope and payroll-to-ledger checks are NEW: "what we can build for you" only. Scenarios use LIVE capabilities only
// (MAUJI_FOR_CUSTOMERS.md §3). The ledger-and-documents gap check is outside the current
// release (WORK_INVENTORY.md §4), so it appears only under "what we can build for you".
export const metadata: Metadata = withShare({
  title: "AI + Automation for Accounting Firms | Kortex",
  description:
    "For accounting firms: chasing client documents, AI that fails on real files, confidentiality between clients and approvals with no record. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/accounting" },
});

const DATA: IndustryPageProps = {
  industry: "Accounting firms",
  title: "Less chasing. Answers your reviewers can check.",
  lede:
    "We build AI + Automation platforms around your clients, documents and review steps. Each answer shows the records it used, each client stays separate, and anything that leaves the firm waits for a person’s approval.",
  audience: "accounting firms",
  pains: [
    ["The work keeps circling because something is missing.", "Receipts, statements and answers rarely arrive in one go. Staff write the same “we're still missing…” email to client after client, and track the replies by hand."],
    ["Reconciled doesn't always mean right.", "Bank feeds add the same transaction twice, inherited books hide balances in an opening entry, and the cleanup gets done again."],
    ["Reviewing the tool's answers takes longer than doing the work.", "False flags and misread forms mean a manager checks every line, and the saving is gone."],
    ["Fixed-fee cleanup grows, and the margin disappears.", "The project stalls on follow-ups, the same file gets reopened, and nobody tracks effort against the fee."],
    ["The workflow board stops matching the work.", "Clients from last season still show as open, and nobody can tell which are waiting on the client and which on the firm."],
    ["Someone changes the books, and the reason is lost.", "An adjustment appears with no note, and the next person has to guess why."],
    ["One client's information must never touch another's.", "Every AI tool raises the same question: what else did it read when it wrote this answer?"],
    ["Approvals happen in email.", "Nobody can prove later what the approver actually looked at when they said yes."],
  ],
  quotes: [
    { text: "There are no receipts for anything and the client is really struggling to recall much of what they purchased last year", cite: "Posted in r/Bookkeeping on Reddit" },
    { text: "A year later and it still flags a ton of false positives, can’t read checkboxes, and takes more time to review its answers than our managers just doing it manually.", cite: "Posted in r/taxpros on Reddit" },
  ],
  unit: "firm",
  areas: [
    ["/v1/solutions/finance", "Finance & approvals", "Approvals with the evidence attached", "Each request carries its documents and checks, and the record keeps exactly what was approved."],
    ["/v1/solutions/knowledge", "Team knowledge", "Answers that show which records they used", "Each client kept separate, and each answer showing the records behind it."],
    ["/v1/solutions/operations", "Field & operations", "Recurring work that runs on schedule", "Document chasing, reminders and reports that run on their own and wait for a person where it matters."],
  ],
  workTitle: "Pieces we built and tested to the standard your reviewers expect.",
  work: [
    { href: "/v1/work/finance-approvals", title: "Approvals that keep what the approver saw", text: "The approver sees the packet with its documents, payee history and duplicate checks. The person who asked can't approve their own request. When the approver is away, a stand-in covers with their own permissions." },
    { href: "/v1/work/team-rooms", title: "One room per client engagement", text: "Each answer runs with the asker's own access. When two departments' figures disagree, the room shows both and names which one owns that kind of fact." },
    { href: "/v1/work/support-loop", title: "Client support that asks permission once", text: "After a client files a request, support asks once whether it may open their page and fix the problem without them. The client can change the answer at any time.", label: NOT_RELEASED_LABEL },
  ],
  scenariosTitle: "Three scenarios, step by step.",
  screen: { shot: "/work/finance-approvals/01_needs_a_human.png", alt: "Findings that need a person, each with its source document", note: "Client work, name withheld. Built and tested." },
  flow: {
    id: "acct",
    tag: "Workflow diagram · sample data",
    inLabel: "Tax season",
    inputs: [["each client's file", "doc"], "items still missing"],
    auto: ["Finds each client with missing items", "Puts the sends in one inbox for staff", "Sends an approved email once, even if the connection drops"],
    ai: ["Drafts a chaser email listing exactly what is still needed"],
    check: { by: "staff", cap: "Staff approve the sends" },
    ready: { pill: "approved", out: "The chaser goes out once", gain: "Chasing becomes a review task, not a writing task." },
    held: { pill: "stuck", out: "Says why inside the item, with the next step and who can take it." },
  },
  scenarios: [
    {
      t: "Document chasing at tax season, approved before it sends",
      who: "A 40-person firm with hundreds of clients and the same missing items every year.",
      steps: [
        "For each client with missing items, a chaser email is drafted listing exactly what is still needed.",
        "Staff approve the sends from one inbox where everything waiting on a person lives.",
        "An approved email sends once, even if the connection drops.",
        "A job that fails says why inside the item, with the next step and who can take it.",
        "The managing partner sees every stuck item and what it is waiting on.",
      ],
      res: "Chasing becomes a review task, not a writing task, and nothing stuck goes unseen.",
    },
    {
      t: "Each client is its own space",
      who: "A firm whose clients include competitors in the same industry.",
      steps: [
        "Each client's work lives in its own project.",
        "What the system learns on one client is not recalled for another.",
        "Each answer shows which records it used, so a reviewer can check it.",
      ],
      res: "Staff use AI on client work without guessing what it might have mixed in.",
    },
    {
      t: "AI cost the firm can see",
      who: "A firm that wants to know what its AI use costs per task before it scales it.",
      steps: [
        "Each AI step is covered by an agreed allowance before it runs.",
        "When a cost can't be known, it shows as unknown, not as zero.",
      ],
      res: "The partners decide where AI is worth it from numbers, not from the vendor's pitch.",
    },
  ],
  build:
    "a read-only view over your clients’ books and documents that ties invoices and contracts to ledger rows and flags what is missing, with each figure computed by the system rather than written by the AI; checks before the close for duplicate imports, missing periods and unexplained opening balances, with a reviewer's sign-off; a change log that keeps the reason and the evidence with each adjustment; a scope baseline for cleanup work that shows effort against the fee and pauses for approval before extra work; and a check that payroll and the ledger agree.",
};

export default function AccountingPage() {
  return <IndustryPage {...DATA} />;
}
