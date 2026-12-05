import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Team knowledge (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §1 and MAUJI_FOR_CUSTOMERS.md #4, #5, #6 and #14. Rooms are built
// and tested on copies with sample companies; company memory, source receipts and rules run in our own
// software. "Cite or say unknown" on a client's files is built but not live, so it sits under what we can build.
export const metadata: Metadata = withShare({
  title: "Team knowledge: AI + Automation so everyone works from the same facts | Kortex",
  description:
    "Shared rooms that respect who may see what, answers that show their source, and company memory that keeps the reason for each decision. AI + Automation built around your team, owned by you.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/solutions/knowledge" },
});

const DATA: SolutionAreaProps = {
  area: "Team knowledge",
  title: "Everyone works from the same facts.",
  accent: "Each answer shows its source.",
  lede:
    "We build AI + Automation that brings your documents, email and systems into one place your team can ask, with each answer showing where it came from and each person seeing only what they are allowed to.",
  screen: { shot: "/work/team-rooms/01_team_space.png", alt: "A team space for one renewal: conversation, members with their access, and sources", note: "Client work, name withheld. Built and tested." },
  flow: {
    id: "know",
    tag: "Workflow diagram · sample data",
    inLabel: "Where the answer is",
    inputs: [["an email", "mail"], ["a PDF", "doc"], ["a drawer", "box"]],
    auto: ["Keeps documents, email and records searchable as they change", "Tags each with who may see it"],
    ai: ["Reads the sources behind the question", "Answers in plain language", "Shows the source it used"],
    check: { by: "you", cap: "You decide what is trusted" },
    ready: { pill: "shows its source", out: "One answer your team can open and check", gain: "Everyone works from the same facts." },
    held: { pill: "can't back it", out: "When the sources can't back an answer, the answer should say so." },
  },
  pains: [
    {
      h: "The answer is in there somewhere: an email, a PDF, a drawer.",
      ctx: "Finding it, checking it is current and pulling it out is the job.",
      auto: "Documents, email and records kept searchable as they change, each with who may see it.",
      ai: "Answers in plain language and shows the source it used, so you can open it and check.",
      you: "When the sources can't back an answer, the answer should say so. You decide what is trusted.",
    },
    {
      h: "Sales, finance and delivery each have half the picture.",
      ctx: "Decisions happen by forwarding screenshots, and someone sees a number they shouldn't.",
      auto: "Open a room on a deal or a topic. Files posted there stay with its members. When two departments disagree, the room shows both and names which one owns that fact, by rule.",
      ai: "Answers inside the room using each person's own access, and can bring in the finance, projects or sales view.",
      you: "If someone asks for a figure they may not see, the person entitled to it is asked in the room: share it, give a range, or keep it at team level. The choice is recorded.",
    },
    {
      h: "When someone leaves, the know-how walks out.",
      ctx: "And new hires take months to learn where everything is.",
      auto: "Decisions captured from the work, with who made them and who had the authority.",
      ai: "Brings back the decision and the reason when the question comes up again, newest ruling first.",
      you: "A newer suggestion doesn't quietly override a decision you made. Changing it takes a person.",
    },
    {
      h: "We spend more time checking the AI's work than doing it ourselves.",
      ctx: "Each answer has to be traced by hand before anyone relies on it.",
      auto: "We measure how long the work takes before we build, checking included, and report against it each month.",
      ai: "Shows what it checked for each answer: the scope and the sources.",
      you: "Risky steps wait for your approval, so checking goes where it matters.",
    },
    {
      h: "Everyone uses a different AI tool, and nobody knows what's true.",
      ctx: "Personal accounts, different answers, no record of who asked what.",
      auto: "One place, with the model you choose per job and AI cost covered before it is spent.",
      ai: "Follows company rules adopted with their exact wording.",
      you: "You approve the rules. A reworded rule needs a fresh sign-off.",
    },
  ],
  caps: [
    { name: "Shared rooms with members-only files", what: "Rooms on a deal or topic, with threads, mentions and files that stay with the members.", st: "tested" },
    { name: "Answers under each person's own access", what: "A room doesn't widen what anyone may see. If a figure is restricted, the entitled person is asked, and consent is recorded.", st: "tested" },
    { name: "Guests with a sponsor and an end date", what: "Invite an outsider with a named sponsor; access ends on the date set.", st: "tested" },
    { name: "Both sides shown when departments disagree", what: "Named owner per type of fact, decided by rules, not AI.", st: "tested" },
    { name: "Company memory that keeps the reason", what: "Decisions with who had authority, newest adopted decision first; a newer proposal doesn't override a ruling.", st: "running" },
    { name: "Answers that show what they checked", what: "Each answer carries a receipt of the scope and sources it used.", st: "running" },
    { name: "Each client's information kept apart", what: "Work in one space doesn't inform another's, and answers show which spaces they drew on.", st: "running" },
    { name: "Rules the AI follows, changed with sign-off", what: "Adopted with exact wording; reworded rules need a fresh approval.", st: "running" },
  ],
  statusKey: [
    "Client work, name withheld: built and tested on copies with sample companies.",
    "Client work, name withheld: in use.",
  ],
  // Later items: NEW frictions from research-2026-12-03/industries/SYNTHESIS.md, not built yet.
  build: [
    ["Cite or say unknown, on your own files", "Answers over your documents that cite the file or record, or say they don't know."],
    ["A Monday view of what changed", "One short digest of what moved across the business last week."],
    ["Security questionnaires from approved answers", "Answers drafted from your approved library, each with its source, owner and the date it was last checked, routed to security or legal to sign off."],
    ["Procedures people can find and follow", "Your SOPs in one searchable place, each answer pointing to the step it came from."],
    ["The question kept with the answer", "A site question or RFI kept with its drawings, revisions and the answer, so nobody answers a reworded version."],
    ["Partners and clients in the room", "An outside partner or client invited in, with their own limited assistant."],
  ],
  work: [
    ["/v1/work/team-rooms", "Team rooms", "Departments deciding together, without anyone seeing more than they should."],
    ["/v1/work/legal-case-vault", "Legal case vault", "Plain-language questions over documents, answered from the source."],
  ],
  parts: [
    ["/v1/ai-agents-for-business", "AI agents, in practice", "What an agent should and shouldn't do on its own."],
    ["/v1/ai-agent-development", "Custom AI + Automation", "How we build a system around your data."],
    ["/v1/ai-employee", "What AI can safely handle", "And what should stay with a person."],
  ],
  industries: [
    ["/v1/industries/contractors", "Contractors"],
    ["/v1/industries/legal", "Legal"],
    ["/v1/industries/accounting", "Accounting firms"],
    ["/v1/industries/sales", "Sales organizations"],
    ["/v1/industries/operations", "Business operations"],
  ],
};

export default function KnowledgePage() {
  return <SolutionArea {...DATA} />;
}
