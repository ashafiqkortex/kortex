import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Support loop (WORK_INVENTORY.md section 5). Built and tested: the once-asked permission for
// unattended support, checked before each unattended step; the "support was here" notice;
// read-only "view as"; screenshots on tickets. Those are the only built product parts. Reproducing
// the problem, preparing the fix and coming back for a decision is how WE run our own support (our
// internal build line), shown as "how we run our own support today, and what we can build for you",
// matching solutions/support where it sits under "What we can build". The autonomy ladder is OUR METHOD
// (unpublished paper "Earned Autonomy for AI Systems"; thresholds unvalidated), not a live client
// feature, so it carries no thresholds or numbers here. The unified queue with drafted replies is
// built but not connected, so it sits under "What we can build". No resolution or speed numbers exist.
export const metadata: Metadata = withShare({
  title: "Support loop: the fix is prepared, a person decides | Kortex",
  description:
    "Support that asks the customer's permission once, tells them when support was in, and attaches what they saw to the ticket. Client work, name withheld; built and tested, not yet released. Reproducing the problem and preparing the fix is how that client runs its support today, and what we can build for you.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/support-loop" },
});

const D: WorkData = {
  area: "Customer support",
  title: "The fix is prepared before anyone has to start. A person still decides.",
  label: NOT_RELEASED_LABEL,
  lede:
    "The customer is asked once whether support may work without them, can change that answer at any time, and is told when support was in. Behind it is how we run our own support today: the problem reproduced, the fix prepared, and a person deciding. That part is what we can build for you.",
  friction: [
    "Support tickets wait for a person to reproduce the problem.",
    "Customers get asked the same permission question every time, and nobody trusts an AI to fix things unattended.",
  ],
  flow: <Flow spec={{
    id: "wsl",
    tag: "Workflow diagram · sample data",
    inLabel: "A ticket comes in",
    inputs: [["a ticket with screenshots", "mail"], "the customer's permission"],
    auto: ["Asks permission once, after the ticket", "One rule checks “allowed right now” before each unattended step", "Tells the customer support was in"],
    ai: ["Prepares the likely fix", "Shows what it checked"],
    check: { by: "a person", cap: "The prepared fix goes to a person who decides" },
    ready: { pill: "decided", out: "The person's decision goes ahead", gain: "The customer is told support was in." },
    held: { pill: "withdrawn", out: "A withdrawn yes takes effect at once." },
  }} />,
  checkStep: 5,
  steps: [
    { t: "The customer files a ticket", d: "With screenshots attached to the ticket, so the problem arrives with what the customer saw." },
    { t: "Permission is asked once, after the ticket", d: "Not before it and not as a blocker: may support open your page, reproduce the problem and fix it without you? A yes can be permanent or limited to hours the customer picks, in their own time zone." },
    { t: "The answer is theirs to change", d: "The permission is visible and can be withdrawn in the customer's settings. A no isn't asked again, and the company can switch unattended support off entirely." },
    { t: "Checked again before each step", d: "One rule decides “allowed right now” before each unattended step, so a withdrawn yes takes effect at once." },
    { t: "How we run our own support today: reproduce and prepare", d: "Support views the customer's page read-only, reproduces the problem and prepares the fix. This is our own support process, not a released feature; it is what we can build for you." },
    { t: "How we run our own support today: a person decides", d: "The prepared fix goes to a person who decides. Nothing is pushed to the customer on the AI's say-so. We can build this step for you too." },
    { t: "The customer is told support was in", d: "A notice tells the user that support was in their account, so nothing happens behind their back." },
  ],
  panel: {
    app: "Support",
    company: "fictional company",
    screens: [
      {
        tab: "Ticket", title: "Ticket 2207 · “Export fails for last year's report”", sub: "Filed by a customer user",
        rows: [
          { k: "Screenshot attached", tag: "export-error.png", tone: "hi" },
          { k: "Account", v: "Harbor Facilities Group" },
          { k: "Filed", v: "2 Dec, 08:41" },
        ],
      },
      {
        tab: "Permission", title: "May support fix this without you?", sub: "Asked once, after the ticket",
        rows: [
          { k: "Yes, any time", tag: "permanent" },
          { k: "Yes, between 8 pm and 6 am my time", tag: "hours I choose", tone: "hi" },
          { k: "No", tag: "won't be asked again", tone: "dim" },
        ],
        note: "Visible and changeable in your settings.",
      },
      {
        tab: "Reproduced", title: "Reproduced on a read-only view", sub: "How we run our own support today · what we can build for you",
        rows: [
          { k: "Export fails for date ranges over 12 months", tag: "reproduced", tone: "hi" },
          { k: "Prepared fix", v: "split export into monthly parts" },
        ],
        note: "Our own support process, not a released feature.",
      },
      {
        tab: "Decision", title: "Prepared fix waiting for a decision", sub: "How we run our own support today · what we can build for you",
        rows: [
          { k: "What changes", v: "Exports over 12 months run in parts" },
          { k: "What the customer will see", v: "One file, as before" },
        ],
        act: { ok: "Approve the fix", who: "Support lead decides" },
      },
      {
        tab: "Notice", title: "Shown to the customer", sub: "Next time they sign in",
        rows: [
          { k: "Support was in your account on 2 Dec to fix ticket 2207", tone: "hi", tag: "notice" },
          { k: "Change unattended support", tag: "settings" },
        ],
      },
    ],
  },
  forYou: [
    "Tickets arrive with what the customer saw",
    "Customers are asked about unattended support once, and stay in control of the answer",
    "Customers know when support has been in their account",
  ],
  areas: [
    { label: "Customer support", slug: "support" },
    { label: "Field & operations", slug: "operations" },
  ],
  industries: [
    { label: "Business operations", slug: "operations" },
    { label: "Contractors", slug: "contractors" },
    { label: "Accounting firms", slug: "accounting" },
    { label: "Sales organizations", slug: "sales" },
  ],
  status:
    "Client work, name withheld. Built and tested, not yet released: the permission asked once, the notice that support was in, read-only view-as and screenshots on tickets. Reproducing the problem and preparing the fix is how that client runs its support today, not a released feature. We have no resolution-time or satisfaction figures to show. Earned autonomy, below, is how we decide how far a system may act; it is our method, not a feature running for a client.",
  buildable: [
    "How we run our own support today: the problem reproduced on a read-only view and the fix prepared, then a person decides on each prepared fix, with what changes and how to undo it",
    "One queue for in-app reports and your support mailbox, each with a drafted reply that a person approves before it is sent",
    "Earned autonomy, our method: a system starts by suggesting, then drafting for approval. It earns the next step only on its outcome record (enough outcomes, few enough errors, over enough time) and a named person's yes",
    "It loses that step on failure: a serious error, a customer coming back on the same issue, or a change to the model or its instructions moves it back down",
    "Some actions stay with a person for good: spending, deleting, permissions, credentials, anything irreversible, sending messages, publishing and live systems",
  ],
  shotsNote: "Screenshots of a client system (name withheld), filled with a fictional company. These are the customer-side parts that are built and tested.",
  shots: [
    { src: "/work/support-loop/01_permission_ask.png", alt: "Asking the customer once for permission to work their ticket unattended, during hours they choose", caption: "Asked once: may support work this ticket without you, and during which hours?" },
    { src: "/work/support-loop/02_support_was_here.png", alt: "A notice telling the user support viewed the app as them, when and why", caption: "Afterwards the user is told who looked, when, and why." },
  ],
};

export default function SupportLoopWork() {
  return <WorkPage d={D} />;
}
