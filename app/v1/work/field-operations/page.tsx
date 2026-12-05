import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import { CLIENT_HOT_COLD_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Hot & Cold: the one named client. Facts and quotes reused verbatim from
// app/v1/case-studies/hot-and-cold/page.tsx (quotes permitted 24 Aug 2026).
// 5-6 hrs/week and 1 hr every Monday are the BEFORE burden counted by the client, never a saving
// (MESSAGING_BRIEF.md section 5). The panel uses fictional jobs, not Hot & Cold's records.
// Flow read from the client app's own user guide, 3 Dec 2026 (research-2026-12-03/FIELD_OPS_APP_FINDINGS.md).
// Designed-not-live items are listed only under buildable.
export const metadata: Metadata = withShare({
  title: "Field operations: each job typed once | Kortex",
  description:
    "How Kortex replaced a thirty-person mechanical contractor's office spreadsheet with one record from the job ticket to the invoice. Client work for Hot & Cold Corporation.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/field-operations" },
});

const D: WorkData = {
  area: "Field & operations",
  title: "From one spreadsheet anyone could edit to each job typed once.",
  label: CLIENT_HOT_COLD_LABEL,
  lede:
    "Hot & Cold is a commercial mechanical contractor in Maryland: thirty people, service and projects side by side. The whole office ran on one spreadsheet that anyone could edit, and service calls disappeared when somebody deleted a row. We built one record that runs from the job to the invoice.",
  friction: [
    "We were running a multimillion dollar business on spreadsheets, which is insane.",
    "He is the point of contact and also the point of failure.",
  ],
  isQuote: true,
  frictionBy: "COO · HOT & COLD (THE SECOND ON HER FATHER, FORTY YEARS IN THE BUSINESS)",
  flow: <Flow spec={{
    id: "wfo",
    tag: "Workflow diagram · Hot & Cold build",
    inLabel: "One job",
    inputs: ["the call, logged once", ["the ticket on each phone", "phone"], "photos and receipts"],
    auto: ["Assigning the crew creates one ticket", "Fills in the machine's history", "Classifies union hours as they're logged"],
    ai: ["Fill by Voice: takes speech in any language and writes the field in English"],
    check: { by: "a rule", cap: "Not invoiced while a labor line has no rate" },
    ready: { pill: "ready to invoice", out: "Handed to a named person in the office", gain: "Each job typed once." },
    held: { pill: "held", out: "Customer rates are typed on review first." },
  }} />,
  checkStep: 6,
  steps: [
    { t: "The office logs the call once", d: "Pick the customer and the contract it bills to, straight from the accounting system, write the problem in the customer's words, and choose the job-site address from suggestions, so the crew drives to the right building." },
    { t: "Assigning the crew creates the ticket", d: "The job appears on each technician's phone at once, as one ticket the office and the field both work on. Never two copies to reconcile." },
    { t: "The machine remembers its history", d: "At the unit, the technician picks the machine and its model, serial and what was done last visit fill themselves in. A machine nobody has recorded yet is added the first time it is typed." },
    { t: "Speak it instead of typing it", d: "Fill by Voice takes speech in any language and writes the field in English. Model and serial numbers stay typed on purpose, because one wrong character there matters." },
    { t: "Photos and receipts stay on the job", d: "Work photos stay with the ticket, and receipts are filed apart so they never reach the customer." },
    { t: "Handed to a named person, not a pile", d: "The technician answers three questions (complete? anything left? ready to invoice?) and forwards it to a named person in the office, or hands it to a teammate with all the work intact. Sent back, it returns to the phone with the note." },
    { t: "The office can't bill a job at cost by accident", d: "Customer rates are typed on review, and the system will not mark a ticket invoiced while any labor line has no rate. Before, an untouched ticket billed the customer exactly what the job cost." },
    { t: "Union hours are classified as they're logged", d: "The contract, the shift window, the holiday calendar and the week's hours decide the category at entry." },
  ],
  panel: {
    app: "Job record",
    company: "fictional jobs, not client records",
    screens: [
      {
        tab: "Call", title: "New service call · Lakeview Clinic", sub: "Logged once by the office",
        rows: [
          { k: "Customer · contract", v: "Lakeview Clinic · annual service", tag: "from the books" },
          { k: "Problem", v: "“Unit 7 is blowing warm air”" },
          { k: "Job site", v: "1200 Lakeview Dr, rear roof access", tag: "address match", tone: "hi" },
          { k: "Priority", v: "Urgent · phone" },
        ],
        act: { ok: "Assign two technicians", who: "Ticket appears on both phones" },
      },
      {
        tab: "Unit", title: "RTU-07 · Lakeview Clinic", sub: "Picked on the phone at the unit",
        rows: [
          { k: "Model · serial", v: "filled from the record", tag: "auto", tone: "hi" },
          { k: "Last visit", v: "Belt replaced, coil cleaned", tag: "history" },
          { k: "Same fault before?", v: "Yes, 14 months ago", tone: "warn", tag: "repeat" },
        ],
        note: "The technician knows the machine's story before opening the panel.",
      },
      {
        tab: "Voice", title: "Work performed", sub: "Spoken in any language, written in English",
        rows: [
          { k: "Spoken", v: "🎙 22 seconds", tag: "voice" },
          { k: "Written", v: "Replaced condenser fan motor, checked amps, unit cooling", tone: "hi" },
          { k: "Serial number", v: "typed by hand", tone: "dim", tag: "never by voice" },
        ],
      },
      {
        tab: "Review", title: "Ticket 1182 · office review", sub: "Forwarded to a named person",
        rows: [
          { k: "Labor · 3.5 h", v: "rate missing", tone: "warn", tag: "blocks invoicing" },
          { k: "Materials · fan motor", v: "1 unit" },
          { k: "PO coverage", v: "Billed extra", tag: "decided" },
          { k: "Photos", v: "on the ticket", tag: "kept" },
        ],
        act: { ok: "Enter the customer rate", who: "Office reviews" },
      },
      {
        tab: "Owner", title: "This month at a glance", sub: "One view across the whole business",
        rows: [
          { k: "Revenue · margin · expenses", v: "this month vs last", tag: "money" },
          { k: "Receivables", v: "above threshold", tone: "warn", tag: "flagged" },
          { k: "Harbor St. project · PO coverage", v: "5 tickets not decided", tone: "warn" },
          { k: "Fringe return vs the books", v: "1 difference, reasons listed", tone: "hi" },
        ],
        note: "The owner reads the business from one place, from anywhere.",
      },
    ],
  },
  forYou: [
    "A job is typed once, by the person who did it, and the office stops retyping it",
    "Technicians speak instead of type, in whatever language they think in",
    "The owner gets one view of money, work and what is waiting on a decision",
    "Approval follows the reporting line: a supervisor approves their own crew, and nobody approves their own hours",
    "Only what this business uses was built, so it doesn't pay for features nobody opens",
  ],
  measured: [
    { n: "5–6 hrs", d: "a week on timesheets and tickets, before the build", src: "COUNTED BY THE CLIENT, BEFORE THE BUILD" },
    { n: "1 hr", d: "every Monday typing last week off paper, before the build", src: "COUNTED BY THE CLIENT, BEFORE THE BUILD" },
  ],
  areas: [
    { label: "Field & operations", slug: "operations" },
    { label: "Finance & approvals", slug: "finance" },
  ],
  industries: [
    { label: "Contractors", slug: "contractors" },
    { label: "Business operations", slug: "operations" },
  ],
  status: "Client work. Running in the business at Hot & Cold. The figures above are what the old way cost, counted before the build, not a saving we are claiming.",
  buildable: [
    "Calls and emails read by AI and turned into a service call for the office to confirm",
    "Paper timesheets and supplier receipts photographed and turned into entries the technician confirms",
    "Certified payroll reports produced from hours already approved",
    "A retroactive union rate change replayed across past hours, with back pay per person",
    "Usage and feedback watched after hand-off: friction found, unused or stale pieces retired, so AI, automation and hosting costs stay tied to what you use",
  ],
  shotsNote: "Screenshots of the client's real system, filled with a fictional company, fictional staff and fictional customers. No real names, records or rates.",
  shots: [
    { src: "/work/field-operations/01_service_calls.png", alt: "Service calls board: open, assigned, in progress, completed and paid, with priorities and the assigned technicians", caption: "Every call on one board, from the phone call to paid. A job found on site arrives tagged “From field”." },
    { src: "/work/field-operations/02_rate_missing.png", alt: "Office review of a ticket: materials total, labor lines with no rate flagged before invoicing", caption: "Office review: the system won't let a job go out at cost. Labor lines with no customer rate are flagged before invoicing." },
    { src: "/work/field-operations/03_send_back.png", alt: "Send a ticket back to a named technician with a note saying what to fix", caption: "Sent back to a named person, with the note they will see on their phone." },
    { src: "/work/field-operations/04_union_hours.png", alt: "Weekly timesheets with submit and approve deadlines, one employee's lines in day and night categories", caption: "The week's hours with their deadlines. Each line carries its union category, day or night, set as it was logged." },
    { src: "/work/field-operations/05_po_coverage.png", alt: "Project page: tickets covered by the purchase order, billed extra, or not decided yet", caption: "On a fixed-fee project, every ticket is marked as covered by the PO or billed on top, and the undecided ones are called out." },
  ],
  related: { href: "/v1/case-studies/hot-and-cold", label: "Read the full Hot & Cold case study" },
};

export default function FieldOperationsWork() {
  return <WorkPage d={D} />;
}
