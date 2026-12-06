import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Customer support (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §5 and MAUJI_FOR_CUSTOMERS.md #7, #8 and #10. The support permission is
// built in our own software but not in a release; the support queue is built but not connected, so it sits
// under what we can build. Earned autonomy is presented as our METHOD, never as a running client feature;
// the paper is unpublished and its thresholds are not quoted. Never "autonomous support is live".
// #built (6 Dec 2026): the old /work/support-loop page, merged here. Built product parts: the once-asked
// permission, the "support was here" notice, read-only view-as and screenshots on tickets. Reproducing and
// preparing the fix is how support runs today, not a released feature. Its "ask for it" items were all already
// on this page (What we can build, earned autonomy), so they are not repeated.
export const metadata: Metadata = withShare({
  title: "Customer Support | What We Solve and What We Built | Kortex",
  description:
    "Support that answers repeat questions, reproduces the problem with permission, prepares the fix and brings the decision to a person, with the support parts we built. Client work, name withheld.",
  alternates: { canonical: "https://kortexconsulting.com/solutions/support" },
});

const DATA: SolutionAreaProps = {
  area: "Customer support",
  title: "Support that prepares the fix.",
  accent: "Then comes back to you for the decision.",
  lede:
    "We build AI + Automation that does the groundwork on each request: the reply drafted from your own answers, the problem reproduced with the customer’s permission, the fix prepared. A person decides, until that kind of work has earned more room.",
  screen: { shot: "/work/support-loop/01_permission_ask.png", alt: "The customer is asked once for permission before support looks at their screen" },
  flow: {
    id: "sup",
    tag: "Workflow diagram · sample data",
    inLabel: "A request comes in",
    inputs: [["a customer question", "mail"], "the customer's history", ["your help content", "doc"]],
    auto: ["Sorts requests by type", "Attaches the customer's history"],
    ai: ["Drafts the reply from your help content and the customer's record", "Shows the source"],
    check: { by: "a person", cap: "A person approves the reply before it goes out" },
    ready: { pill: "approved", out: "The reply goes out", gain: "Good people stop retyping answers already written down." },
    held: { pill: "to a person", out: "Until that kind of reply has earned the right to go on its own." },
  },
  pains: [
    {
      h: "Customers ask the same questions all day.",
      ctx: "Good people spend the day retyping answers that are already written down somewhere.",
      auto: "Requests sorted by type, with the customer's history attached.",
      ai: "Drafts the reply from your own help content and the customer's record, with the source shown.",
      you: "A person approves the reply before it goes out, until that kind of reply has earned the right to go on its own.",
    },
    {
      h: "Tickets wait for someone to reproduce the problem.",
      ctx: "The customer waits while support tries to see what they saw.",
      auto: "With the customer's permission, support opens their page and reproduces the problem without them.",
      ai: "Prepares the likely fix and the reply, with what it checked.",
      you: "A person decides. The customer sees a notice that support was in.",
    },
    {
      h: "Customers get asked the same permission question every time.",
      ctx: "And a no gets asked again next week.",
      auto: "Asked once, after a ticket is filed, not as a blocker. A yes can be permanent or limited to hours the customer picks; a no is not asked again.",
      ai: "No AI. One rule decides, before each unattended step, whether it is allowed right now.",
      you: "The customer can see and revoke it in their settings, and your company can switch it off.",
    },
    {
      h: "Nobody trusts an AI to fix things unattended.",
      ctx: "One bad reply to a customer undoes months of goodwill.",
      auto: "Each kind of work starts watched: a person sees it before it goes anywhere.",
      ai: "Earns more room one kind of work at a time, from its record of outcomes.",
      you: "You give the yes at each step up, and a failure steps it back down.",
    },
  ],
  built: {
    title: "The fix is prepared before anyone has to start. A person still decides.",
    label: NOT_RELEASED_LABEL,
    lede:
      "The customer is asked once whether support may work without them, can change that answer at any time, and is told when support was in. Behind it is how we run our own support today: the problem reproduced, the fix prepared, and a person deciding. That part is what we can build for you.",
    steps: [
      { t: "The customer files a ticket", d: "With screenshots attached to the ticket, so the problem arrives with what the customer saw." },
      { t: "Permission is asked once, after the ticket" },
      { t: "The answer is theirs to change" },
      { t: "Checked again before each step" },
      { t: "How we run our own support today: reproduce and prepare", d: "Support views the customer's page read-only, reproduces the problem and prepares the fix. This is our own support process, not a released feature; it is what we can build for you." },
      { t: "How we run our own support today: a person decides", d: "Nothing is pushed to the customer on the AI's say-so. We can build this step for you too." },
      { t: "The customer is told support was in" },
    ],
    forYou: [
      "Tickets arrive with what the customer saw",
      "Customers are asked about unattended support once, and stay in control of the answer",
      "Customers know when support has been in their account",
    ],
    status:
      "Built and tested: the permission asked once, the notice that support was in, read-only view-as and screenshots on tickets. Reproducing the problem and preparing the fix is how that client runs its support today, not a released feature. We have no resolution-time or satisfaction figures to show. Earned autonomy, below, is how we decide how far a system may act; it is our method, not a feature running for a client.",
    shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company. These are the customer-side parts that are built and tested.",
    shots: [
      { src: "/work/support-loop/01_permission_ask.png", alt: "Asking the customer once for permission to work their ticket unattended, during hours they choose", caption: "Asked once: may support work this ticket without you, and during which hours?" },
      { src: "/work/support-loop/02_support_was_here.png", alt: "A notice telling the user support viewed the app as them, when and why", caption: "Afterwards the user is told who looked, when, and why." },
    ],
  },
  caps: [
    { name: "Nothing runs until a person approves the plan", what: "Preparing a task doesn't run it; a changed plan asks again.", st: "running" },
    { name: "Dry run before anything happens", what: "Shows what a workflow will read, which permissions it uses and what it will spend, writing nothing.", st: "running" },
    { name: "Failed work explained, with the next step", what: "A failed job shows its evidence, the next step, its cost and who may take it.", st: "running" },
  ],
  statusKey: [
    "Client work, name withheld: in use.",
  ],
  build: [
    ["One support queue, email and in-app", "Each request gets a drafted reply that moves from waiting to approved to sent, and a reply goes out only after approval."],
    ["Fixes prepared before a person looks", "The problem reproduced, the fix and the reply prepared, then handed to a person to decide."],
    ["Calls answered with the context attached", "After-hours and overflow calls answered, with the caller's history passed to the person who calls back."],
  ],
  work: [
  ],
  parts: [
    ["/ai-customer-service", "AI customer service", "How the reply and routing parts are built."],
    ["/ai-receptionist", "Calls and bookings", "So callers reach a person or a booking."],
    ["/best-answering-service", "Choosing an answering service", "Live, AI and hybrid, side by side."],
    ["/ai-employee", "What AI can safely handle", "And what should stay with a person."],
  ],
  industries: [
    ["/industries/operations", "Business operations"],
    ["/industries/contractors", "Contractors"],
    ["/industries/accounting", "Accounting firms"],
    ["/industries/sales", "Sales organizations"],
  ],
  extra: (
    <section className="sec" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <p className="kx-eyebrow">Our method: earned autonomy</p>
        <h2>A system earns the right to do more, one kind of work at a time.</h2>
        <p className="sub">This is how we decide with you how much any system we build does on its own. The unit is a kind of work, like password resets or refund replies, not the whole system.</p>
        <ol className="sol-ladder">
          <li><b>Suggests</b>A person does the work, with the suggestion beside it.</li>
          <li><b>Drafts for approval</b>The system prepares it; a person approves before it goes anywhere.</li>
          <li><b>Acts on approval</b>Each action needs its own yes.</li>
          <li><b>Acts within limits</b>It acts inside the limits you set, then reports.</li>
          <li><b>Reports by exception</b>It acts and tells you only what needs you.</li>
        </ol>
        <ul className="check" style={{ marginTop: 28 }}>
          <li>Moving up takes a record of outcomes over time, a low error rate, and a named person&rsquo;s yes.</li>
          <li>A serious failure, a rising error rate, or a change to the model or its instructions steps it back down.</li>
          <li>Spending money, deleting, changing permissions and anything you can&rsquo;t undo stay behind a person&rsquo;s approval.</li>
        </ul>
      </div>
    </section>
  ),
};

export default function SupportPage() {
  return <SolutionArea {...DATA} />;
}
