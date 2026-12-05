import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Team knowledge (WORK_INVENTORY.md section 1). Built in our own software and walked on a test
// copy with fake companies; not live for a customer. No product or feature names. The
// "two departments disagree" behavior is described, with no claim to be first.
// In flight / not built, so only under "What we can build": partner workspace with its own
// scoped assistant (RM5), weekly what-changed digest (DK8).
export const metadata: Metadata = withShare({
  title: "Team knowledge: everyone decides from the same facts | Kortex",
  description:
    "A shared space where sales, finance and delivery decide together, the AI answers with each person's own access, and disagreements between departments are shown, not hidden. Client work, name withheld; built and tested.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/team-rooms" },
});

const D: WorkData = {
  area: "Team knowledge",
  title: "Everyone decides from the same facts, and nobody sees a number they shouldn't.",
  label: OWN_SOFTWARE_LABEL,
  lede:
    "A shared space for one deal, job or decision. The people who need to decide are in it, the AI answers inside it, and what each person may see stays exactly what it was before they joined.",
  friction: [
    "Sales, finance and delivery each have half the picture.",
    "To decide anything about a deal we forward emails and screenshots, and someone always sees a number they shouldn't.",
  ],
  flow: <Flow spec={{
    id: "wtr",
    tag: "Workflow diagram · sample data",
    inLabel: "One space",
    inputs: [["files posted in the space", "doc"], "a question", "a department's view"],
    auto: ["Keeps files with the members", "Fixed rules name which department owns a fact", "Checks each record is visible to the members"],
    ai: ["Reads the files to answer", "Answers with the asker's own access", "Asks the entitled person for a restricted figure"],
    check: { by: "a person", cap: "The entitled person chooses what to share" },
    ready: { pill: "released", out: "An answer the whole space may see", gain: "Everyone decides from the same facts." },
    held: { pill: "not released", out: "When visibility can't be checked." },
  }} />,
  checkStep: 3,
  steps: [
    { t: "Open a space on a deal or a topic", d: "Add the colleagues who need to decide. An outsider can join as a guest with a named sponsor and an end date; after that date the guest is refused." },
    { t: "Files stay with the people in it", d: "Files posted in the space are for its members. The AI reads them to answer, but they are not filed into company-wide search or deal records unless someone publishes them." },
    { t: "The AI answers with the asker's own access", d: "Anyone can ask the AI or bring in a department's view: finance, projects or sales. Joining a space never widens what a person may see." },
    { t: "A restricted figure is asked for, not leaked", d: "If the asker isn't entitled to a figure and someone who is entitled is present, the AI asks that person: share the figure, a range, or team level only. The answer covers that moment, and a consent record is kept." },
    { t: "When departments disagree, you see both", d: "If projects says a milestone slipped while finance says the invoice is clean, the space shows both statements and names which department owns that kind of fact. Fixed rules decide this, not the AI, and the result can be replayed." },
    { t: "Nothing goes out that a member can't see", d: "Answers, attachments, citations and summaries are released only if each record they draw on is visible to the members. If that can't be checked, nothing is released." },
    { t: "Threads, mentions and an AI budget", d: "Conversations stay threaded with read markers and @mentions, and each space has its own budget for AI spend." },
  ],
  panel: {
    app: "Shared decision space",
    company: "fictional company",
    screens: [
      {
        tab: "Members", title: "Corbin retrofit · decision space", sub: "5 members · 1 guest",
        rows: [
          { k: "Sales lead", tag: "member" },
          { k: "Finance lead", tag: "member" },
          { k: "Delivery manager", tag: "member" },
          { k: "Mechanical subcontractor (guest)", v: "sponsor: Delivery manager · ends 31 Jan", tag: "guest", tone: "hi" },
        ],
      },
      {
        tab: "Ask", title: "Sales lead asks: “What margin are we at on this job?”", sub: "The asker can't see job margin",
        rows: [
          { k: "Finance lead is in this space", tag: "entitled", tone: "hi" },
          { k: "Share the figure" },
          { k: "Share a range" },
          { k: "Team level only" },
        ],
        act: { ok: "Share a range", who: "Finance lead decides" },
      },
      {
        tab: "Two views", title: "Departments disagree on phase 2", sub: "Both statements shown",
        rows: [
          { k: "Projects: milestone 3 slipped 9 days", tag: "owns dates", tone: "hi" },
          { k: "Finance: invoice 4471 is clean", tag: "owns billing" },
        ],
        note: "Fixed rules name which department owns each fact. The AI doesn't pick a winner.",
      },
      {
        tab: "Release check", title: "Summary for the space", sub: "Checked before it is shown",
        rows: [
          { k: "Milestone dates", tag: "all members can see", tone: "ok" },
          { k: "Job margin (range)", tag: "shared with consent", tone: "ok" },
          { k: "Supplier price list", tag: "withheld: guest can't see", tone: "warn" },
        ],
        note: "Anything a member can't see is held back from the shared summary.",
      },
    ],
  },
  forYou: [
    "The people deciding see the same facts, in one place, instead of forwarded screenshots",
    "Inviting a subcontractor, client or partner doesn't open up your numbers",
    "Sensitive figures are shared on purpose, by the person who owns them, with a record",
    "Disagreements between departments show up while you can still act on them",
    "AI spend stays visible per decision space",
  ],
  areas: [
    { label: "Team knowledge", slug: "knowledge" },
    { label: "Revenue & deals", slug: "revenue" },
    { label: "Field & operations", slug: "operations" },
  ],
  industries: [
    { label: "Contractors", slug: "contractors" },
    { label: "Legal", slug: "legal" },
    { label: "Accounting firms", slug: "accounting" },
    { label: "Sales organizations", slug: "sales" },
    { label: "Business operations", slug: "operations" },
  ],
  status:
    "Client work, name withheld. Tested end to end on a copy with fictional companies; not yet in daily use, and we have no usage numbers to show.",
  buildable: [
    "A workspace for a partner or customer with their own assistant, limited to what you share",
    "A weekly “what changed” summary for each decision space",
  ],
  shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company and fictional people. No real names or figures.",
  shots: [
    { src: "/work/team-rooms/01_team_space.png", alt: "A team space for one renewal: conversation, members with their access level, and the sources in the space", caption: "Sales, delivery and leadership in one space for one renewal. Each person sees only what their own access allows." },
  ],
};

export default function TeamRoomsWork() {
  return <WorkPage d={D} />;
}
