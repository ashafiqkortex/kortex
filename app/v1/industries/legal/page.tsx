import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import "../../home-v2.css";
import "../industries.css";

// Legal industry page (site v3, 3 Dec 2026). The case vault is described only as built
// (WORK_INVENTORY.md §2): read-only fingerprinted copies, passkey sign-in, invite-only entry,
// access log, counts from the evidence copies not the AI. NOT claimed: a local model or
// encryption at rest; both appear only under "what we can build for you". No client, country or
// language that could identify the matter. Scenarios use LIVE capabilities only (MAUJI_FOR_CUSTOMERS.md §3).
// Pains from research-2026-12-03/industries/SYNTHESIS.md; quotes VERIFIED in industries/QUOTE_CHECK.md.
// Deadline capture, records follow-up and status updates are NEW: "what we can build for you" only.
export const metadata: Metadata = withShare({
  title: "AI + Automation for Law Firms and Legal Teams | Kortex",
  description:
    "For law firms and in-house legal teams: evidence spread across mailboxes, client confidentiality and AI output nobody can verify. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/legal" },
});

const DATA: IndustryPageProps = {
  industry: "Legal",
  title: "AI + Automation a lawyer can check.",
  lede:
    "We build platforms around your matters, documents and confidentiality rules. Answers point to the document they came from, client material stays where your rules say, and anything that reaches a client waits for a lawyer’s approval.",
  audience: "legal teams",
  pains: [
    ["Everything is urgent, and the priorities keep moving.", "New work lands on top of old, a matter waits days for a lawyer's review, and nobody can see the whole pile at once."],
    ["Deadlines get checked line by line, by hand.", "Due dates are copied from documents into a spreadsheet or calendar, then checked again because nobody trusts the copy."],
    ["Records requests go out and come back incomplete.", "Follow-ups slip, pages are missing, and nobody can say at a glance what is still outstanding."],
    ["Clients call all day for an update.", "Each call stops real work to look up where the matter stands."],
    ["When someone leaves, the file is a mess.", "The next person inherits missing agreements and decisions that live in memory and email, and has to work out what they are even doing."],
    ["The evidence is spread across mailboxes and drives.", "Someone asks for “that email” and it takes a morning to find it, prove it hasn't changed and say who has seen it."],
    ["Staff are pasting client material into personal AI accounts.", "Nobody chose the tool, nobody agreed the terms, and nobody can say what left the firm."],
    ["Verifying the AI takes longer than doing the work.", "Drafts arrive with citations and figures that each need checking before anyone can rely on them."],
    ["Nobody can find what we agreed to in that contract.", "The clause exists somewhere in a signed PDF, an email chain or an earlier draft."],
  ],
  quotes: [
    { text: "i have been obsessively going line by line to make sure we arent missing some vital due date.", cite: "Posted in r/paralegal on Reddit" },
    { text: "Records are always missing, either entirely because i can’t stay consistent with follow ups or we received incomplete records.", cite: "Posted in r/paralegal on Reddit" },
  ],
  unit: "practice",
  areas: [
    ["/v1/solutions/operations", "Operations", "One list for everything waiting on a person", "Requests, reviews and stuck work in one place, each with its owner and next step, so the pile is visible."],
    ["/v1/solutions/legal", "Legal & documents", "Evidence and contracts you can search and prove", "Read-only copies of your documents, searchable in plain language, with each result pointing back to the original."],
    ["/v1/solutions/knowledge", "Team knowledge", "Decisions and their reasons, kept", "What was decided on a matter, by whom and why, so the next person starts from the record."],
    ["/v1/solutions/finance", "Finance & approvals", "Billing and payment approvals on the record", "The approver sees the documents behind a request, and the record keeps exactly what they approved."],
  ],
  workTitle: "Built for a real legal matter, and to the same standard since.",
  work: [
    { href: "/v1/work/legal-case-vault", title: "A secure evidence vault for a legal dispute", text: "Evidence from several mailboxes and drives copied read-only and fingerprinted, so anyone can show it is unaltered. Ask a question in plain language: the counts and emails shown come from the evidence copies, not from the AI, and it says so when nothing matches. Passkey sign-in, entry by invitation only, and a log of every view and download.", label: "Built and in use on a real legal matter. Names and data withheld." },
    { href: "/v1/work/team-rooms", title: "Matter rooms on a need-to-know basis", text: "Each answer runs with the asker's own access, so a room doesn't widen what anyone may see. Outside counsel can join as a guest with a sponsor and an end date." },
    { href: "/v1/work/finance-approvals", title: "Approvals that keep what the approver saw", text: "The packet shows the documents and duplicate checks. The person who asked can't approve their own request, and refused attempts are logged too." },
  ],
  scenariosTitle: "Three scenarios, step by step.",
  screen: { shot: "/work/legal-case-vault/02_overview.png", alt: "Evidence vault overview: sealed copies, documents and access log", note: "From a system in use on a real legal matter; names and data withheld." },
  flow: {
    id: "lgl",
    tag: "Workflow diagram · sample data",
    inLabel: "A client email",
    inputs: [["a client email to write", "mail"], ["the firm's wording rules", "doc"]],
    auto: ["Holds the rules with their exact wording", "Approval needs a fingerprint or face check", "Sends each approved email once"],
    ai: ["Helps the associate draft the email, inside those rules"],
    check: { by: "a partner", cap: "A partner approves each send" },
    ready: { pill: "approved", out: "The client email goes out once", gain: "Faster drafting, without loosening who decides." },
    held: { pill: "can't approve", out: "An old open session." },
  },
  scenarios: [
    {
      t: "Research memos that show their sources",
      who: "A firm whose associates prepare the same kind of research brief every week.",
      steps: [
        "A scheduled workflow runs the research brief with the firm's own steps and checklist.",
        "It returns verbatim quotes, not summaries, so the lawyer reads the actual words.",
        "Each answer carries a record of the sources it checked.",
        "Material from one client's matter is kept out of every other client's work.",
      ],
      res: "Partners review the sources, not a guess. Client walls hold inside the system.",
    },
    {
      t: "The firm's wording rules, built in",
      who: "A firm with rules about what client emails may say, for example no promises about outcomes.",
      steps: [
        "The rules are adopted with their exact wording, and changing them needs a partner's sign-off.",
        "Associates draft client emails with AI help, inside those rules.",
        "A partner approves each send with a fingerprint or face check. An old open session can't approve.",
        "Each approved email sends once.",
      ],
      res: "Faster drafting, without loosening who decides what reaches a client.",
    },
    {
      t: "A partner retires; the reasons stay",
      who: "A firm with matters that have run for years.",
      steps: [
        "Decisions and the reasons for them are captured as the work happens, with who had authority.",
        "The newest adopted decision comes first. A newer proposal doesn't quietly override it.",
        "The successor reads the record instead of searching old email.",
      ],
      res: "The matter's history outlasts the people who made it.",
    },
  ],
  build:
    "deadlines taken from the source document to a confirmed calendar entry, each with a named owner and a backup; records requests tracked for what came back and what is still missing, with follow-ups drafted for a person to send; matter status updates drafted from the work actually done, sent only after a person approves them; AI that runs on your own servers, so documents are not sent to an outside model; and an encrypted vault for the evidence. Where your data lives, and whether any model may learn from it, is agreed in writing before we start.",
};

export default function LegalPage() {
  return <IndustryPage {...DATA} />;
}
