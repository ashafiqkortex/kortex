import type { Metadata } from "next";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { CLIENT_HOT_COLD_LABEL, NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Business operations industry page (site v3, 3 Dec 2026): multi-location and multi-team
// services businesses. Quote is VERIFIED (research-2026-12-03/QUOTE_CHECK.md #4). Scenarios use
// LIVE capabilities only (MAUJI_FOR_CUSTOMERS.md §3). Read-only discovery that proposes
// automations is built but not live, so it appears under "what we can build for you".
export const metadata: Metadata = {
  title: "AI + Automation for Business Operations | Kortex",
  description:
    "For multi-location and multi-team services businesses: know-how that leaves with people, work stuck on an absent approver, changes with no undo and AI costs nobody can see. What we build, and the work behind it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/operations" },
};

const DATA: IndustryPageProps = {
  industry: "Business operations",
  title: "The same good way of working, at every location.",
  lede:
    "We build AI + Automation platforms for services businesses that run across sites and teams. Work waiting on a person is in one place, know-how stays when people leave, and changes can be checked, approved and undone.",
  audience: "operations leaders",
  pains: [
    ["“Where is this job?” takes three phone calls.", "Status lives in inboxes and heads, so managers chase people instead of running the work."],
    ["When the ops manager leaves, the know-how walks out.", "How things are really done, and why, was never written down anywhere a successor can find."],
    ["Work stops when one person is away.", "An approval waits on someone on leave, and nobody knows who else may sign."],
    ["Every location does it a little differently.", "What works at one site never quite makes it to the next."],
    ["A change goes live and something breaks, with no undo.", "Nobody can say who changed the workflow, or put back the version that worked."],
    ["Staff use their own AI accounts and nobody knows what's in them.", "Company and customer data goes into tools nobody approved, and the answers can't be checked."],
  ],
  quote: {
    text: "The things that stuck are the ones that run on their own without me opening anything.",
    cite: "POSTED IN A SMALL-BUSINESS FORUM ON REDDIT",
  },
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
    "a read-only look across your existing systems that reports what it read, what it skipped and why, then proposes automations as cards you approve, change or reject.",
};

export default function OperationsPage() {
  return <IndustryPage {...DATA} />;
}
