import type { Metadata } from "next";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Accounting firms industry page (site v3, 3 Dec 2026). Pains from research-2026-12-03
// (MID_MARKET.md T1-T3, SMB.md; paraphrased, no quotes). Scenarios use LIVE capabilities only
// (MAUJI_FOR_CUSTOMERS.md §3). The ledger-and-documents gap check is outside the current
// release (WORK_INVENTORY.md §4), so it appears only under "what we can build for you".
export const metadata: Metadata = {
  title: "AI + Automation for Accounting Firms | Kortex",
  description:
    "For accounting firms: chasing client documents, AI that fails on real files, confidentiality between clients and approvals with no record. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/accounting" },
};

const DATA: IndustryPageProps = {
  industry: "Accounting firms",
  title: "Less chasing. Answers your reviewers can check.",
  lede:
    "We build AI + Automation platforms around your clients, documents and review steps. Each answer shows the records it used, each client stays separate, and anything that leaves the firm waits for a person’s approval.",
  audience: "accounting firms",
  pains: [
    ["Tax season is spent chasing documents.", "Staff write the same “we're still missing…” email to client after client, and track the replies by hand."],
    ["The AI looked fine in the demo and fell apart on real files.", "Workpapers too basic to use, or answers that are wrong just often enough that nobody trusts them."],
    ["One client's information must never touch another's.", "Every AI tool raises the same question: what else did it read when it wrote this answer?"],
    ["Approvals happen in email.", "Nobody can prove later what the approver actually looked at when they said yes."],
    ["Nobody can say what the firm's AI use costs.", "Licences and usage pile up with no cost per task and no sense of whether it paid for itself."],
    ["Leadership expects AI to do the judgement work.", "The expectation runs ahead of what the tools can safely do, and staff carry the gap."],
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
    "a read-only view over your clients’ books and documents that ties invoices and contracts to ledger rows and flags what is missing, with each figure computed by the system rather than written by the AI.",
};

export default function AccountingPage() {
  return <IndustryPage {...DATA} />;
}
