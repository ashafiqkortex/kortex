import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { CLIENT_HOT_COLD_LABEL, NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Business operations industry page (site v3, 3 Dec 2026): multi-location and multi-team
// services businesses. Quote is VERIFIED (research-2026-12-03/QUOTE_CHECK.md #4). Scenarios use
// LIVE capabilities only (MAUJI_FOR_CUSTOMERS.md §3). Read-only discovery that proposes
// automations is built but not live, so it appears under "what we can build for you".
// Pains from research-2026-12-03/industries/SYNTHESIS.md; the r/Payroll and r/ExecutiveAssistants
// quotes are VERIFIED in industries/QUOTE_CHECK.md. Scheduling, joiner/leaver, billed-and-paid checks and
// stock across locations are NEW: "what we can build for you" only.
export const metadata: Metadata = withShare({
  title: "AI + Automation for Business Operations | Kortex",
  description:
    "For multi-location and multi-team services businesses: know-how that leaves with people, work stuck on an absent approver, changes with no undo and AI costs nobody can see. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/operations" },
});

const DATA: IndustryPageProps = {
  industry: "Business operations",
  title: "The same good way of working, at every location.",
  lede:
    "We build AI + Automation platforms for services businesses that run across sites and teams. Work waiting on a person is in one place, know-how stays when people leave, and changes can be checked, approved and undone.",
  audience: "operations leaders",
  pains: [
    ["A separate system for everything, and someone keys it into each.", "Payroll, scheduling, benefits and the books each need the same facts, typed again and fixed by hand when they disagree."],
    ["The office admin has become the catch-all.", "Every request lands on one person, promises live in memory and sticky notes, and small things start slipping."],
    ["“Where is this job?” takes three phone calls.", "Status lives in inboxes and heads, so managers chase people instead of running the work."],
    ["Scheduling is done by hand, every week.", "The booking system takes the job but doesn't roster the staff, so someone matches availability, travel and hours themselves."],
    ["Jobs get done, but not every one gets billed.", "There is no reliable check that each finished job was invoiced and each invoice was paid."],
    ["When the ops manager leaves, the know-how walks out.", "How things are really done, and why, was never written down anywhere a successor can find."],
    ["Work stops when one person is away.", "An approval waits on someone on leave, and nobody knows who else may sign."],
    ["Every location does it a little differently.", "What works at one site never quite makes it to the next."],
  ],
  quotes: [
    { text: "Currently, we have a separate system for everything; payroll, scheduling, 401k, insurances, etc.", cite: "Posted in r/Payroll on Reddit" },
    { text: "I am not sure what to do because I am the only admin in my small office. I do OM/EA responsibilities and whatever else.", cite: "Posted in r/ExecutiveAssistants on Reddit" },
    { text: "The things that stuck are the ones that run on their own without me opening anything.", cite: "Posted in r/smallbusiness on Reddit" },
  ],
  unit: "business",
  areas: [
    ["/v1/solutions/operations", "Field & operations", "One place for everything waiting on a person", "Requests, approvals and stuck work in one list, each with its next step and who can take it."],
    ["/v1/solutions/knowledge", "Team knowledge", "Everyone works from the same facts", "Decisions and the reasons for them, kept and searchable, with each answer showing its source."],
    ["/v1/solutions/support", "Customer support", "Support that fixes, with permission", "Requests answered with the customer's permission asked once, and drafts that wait for a person."],
    ["/v1/solutions/finance", "Finance & approvals", "Approvals that don't wait on one person", "When the approver is away, a stand-in covers within their own permissions."],
  ],
  workTitle: "One client system, and the pieces we built to the same standard.",
  work: [
    { href: "/v1/work/field-operations", title: "Hot & Cold: from spreadsheets to one system", text: "Field tickets, union payroll and the books in one system for a union mechanical contractor. Each job is typed once.", label: CLIENT_HOT_COLD_LABEL, client: true },
    { href: "/v1/work/support-loop", title: "Support that asks permission once", text: "After a customer files a request, support asks once whether it may open their page and fix the problem without them. The answer can be changed any time, and a no isn't asked again.", label: NOT_RELEASED_LABEL },
    { href: "/v1/work/team-rooms", title: "Rooms where departments decide together", text: "Each answer runs with the asker's own access. When two departments disagree, the room shows both statements and names which one owns that kind of fact." },
    { href: "/v1/work/finance-approvals", title: "Approvals with a stand-in when someone is away", text: "The approver sees the documents behind the request, and the record keeps what they approved. When they are away, a stand-in covers with their own permissions." },
  ],
  scenariosTitle: "Three scenarios, step by step.",
  screen: { shot: "/work/field-operations/03_send_back.png", alt: "A ticket sent back to the field with the reason attached", caption: "Real screen from the Hot & Cold system, filled with sample data." },
  flow: {
    id: "opsi",
    tag: "Workflow diagram · sample data",
    inLabel: "Across locations",
    inputs: ["requests", "approvals", "jobs"],
    auto: ["Lands them in one inbox: needs you, in progress, completed, failed", "Shows each item's whole journey", "Keeps approved, submitted and verified as separate states"],
    ai: [],
    aiNone: "Not needed to run the list. Rules sort it.",
    check: { by: "a rule", cap: "“Done” means checked, not just reported" },
    ready: { pill: "verified", out: "The manager runs the work from one list", gain: "Instead of from phone calls." },
    held: { pill: "failed", out: "Says why inside the item, with the next step and who may take it." },
  },
  scenarios: [
    {
      t: "One list for everything waiting on a person",
      who: "A services business with several locations and a manager who spends the day chasing status.",
      steps: [
        "Requests, approvals and jobs land in one inbox: needs you, in progress, completed, failed.",
        "Each item shows its whole journey, from the request to the finished work.",
        "A failed job says why inside the item, with the next step and who may take it.",
        "“Done” means checked, not just reported: approved, submitted and verified are separate states.",
      ],
      res: "The manager runs the work from one list instead of from phone calls.",
    },
    {
      t: "A new workflow rolled out without a bad Monday",
      who: "A 200-person operations team changing how work moves between locations.",
      steps: [
        "The workflow is drafted in a visual editor and compared with the current version.",
        "A rehearsal shows each stage, what it reads and what it would spend, and writes nothing.",
        "It goes live with sign-off, and rolls back in one step if something is wrong.",
        "Versions are kept, so you can see who changed what and restore the one that worked.",
      ],
      res: "Changes stop being a gamble.",
    },
    {
      t: "Ready for your IT team's review",
      who: "A larger company whose IT and security team must approve anything new.",
      steps: [
        "Who can do what is set by role and checked by the server on each action.",
        "Each connection key is locked to one project, shown once, and can be replaced or revoked.",
        "It can run on your own servers, with backup and restore.",
        "You choose which AI model does each job, and it doesn't switch to another provider without telling you.",
      ],
      res: "Your IT team reviews a system built to their questions, not a black box.",
    },
  ],
  build:
    "a read-only look across your existing systems that reports what it read, what it skipped and why, then proposes automations as cards you approve, change or reject; scheduling that checks staff availability, travel and hours before a job is booked; a new hire entered once and passed to payroll and the other systems, with each leaver flagged to whoever removes their access; a check that every finished job was invoiced and every invoice paid; and stock tracked across locations, with partial deliveries matched to the purchase order.",
};

export default function OperationsPage() {
  return <IndustryPage {...DATA} />;
}
