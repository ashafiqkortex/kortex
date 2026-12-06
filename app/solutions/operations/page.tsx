import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import { CLIENT_HOT_COLD_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Field & operations (SITE_V3_PLAN.md, 3 Dec 2026). Hot & Cold is the only named client and
// every "In use at a client" line comes from the Hot & Cold case study or the home page. 5-6 hrs/week was
// their BEFORE burden and is not used as a saving. Hand-off pieces come from WORK_INVENTORY.md §6 (built and
// tested on copies with sample companies). Scheduling, dispatch and certified payroll reports are not built:
// they sit under what we can build.
// #built (6 Dec 2026): the old /work/field-operations page, merged here. Facts and quotes reused verbatim from the
// Hot & Cold case study (quotes permitted 24 Aug 2026); 5-6 hrs/week and 1 hr every Monday are the BEFORE burden,
// never a saving. Flow read from the client app's own user guide (research-2026-12-03/FIELD_OPS_APP_FINDINGS.md).
export const metadata: Metadata = withShare({
  title: "Field and Operations | What We Solve and What We Built | Kortex",
  description:
    "Field tickets, payroll rules and invoicing on one record, and hand-offs that don't stall on one person. How we replaced a mechanical contractor's office spreadsheet: client work for Hot & Cold.",
  alternates: { canonical: "https://kortexconsulting.com/solutions/operations" },
});

const DATA: SolutionAreaProps = {
  area: "Field & operations",
  title: "Each job typed once.",
  accent: "From the field to the invoice.",
  lede:
    "We build AI + Automation around how your crews and office already work: one record from the ticket to payroll to the invoice, and hand-offs that keep moving when someone is away. Most of it is plain automation, because that is what the work needs.",
  screen: { shot: "/work/field-operations/01_service_calls.png", alt: "Service calls list, each job with its ticket and status", caption: "Real screen from the Hot & Cold system, filled with sample data." },
  flow: {
    id: "ops",
    tag: "Workflow diagram · sample data",
    inLabel: "At the job",
    inputs: [["the ticket, on the phone", "phone"], "the unit number", "hours"],
    auto: ["Checks the ticket has its unit number", "Classifies hours as they are logged", "Builds the invoice from the same record"],
    ai: [],
    aiNone: "Not needed here. Plain automation does it faster.",
    check: { by: "a rule", cap: "A ticket missing its unit number doesn't submit" },
    ready: { pill: "one record", out: "The invoice is built from the same record", gain: "Each job typed once." },
    held: { pill: "doesn't submit", out: "Missing its unit number." },
  },
  pains: [
    {
      h: "Every job gets typed three times.",
      ctx: "On paper at the job, into a spreadsheet in the office, then again for the invoice.",
      auto: "Entered once on the phone, at the job. A ticket missing its unit number doesn't submit. The invoice is built from the same record.",
      ai: "Not needed here. Plain automation does it faster, and the same way every time.",
      you: "Your crews keep working the way they do. The form fits them, not the other way round.",
    },
    {
      h: "Payroll rules get sorted out after the fact.",
      ctx: "Wage classes and overtime decided in the office by someone who wasn't on site.",
      auto: "Hours classified as they are logged, with the union wage class applied as they go in. Fringe benefits reconciled to QuickBooks every month.",
      ai: "Not needed. These are rules, and rules belong in automation.",
      you: "The office reviews exceptions instead of rebuilding last week.",
    },
    {
      h: "Work waits on one person.",
      ctx: "Come back from a week away and there are thirty tickets waiting on you.",
      auto: "Approvals on the record, not in a message thread. A task whose owner left goes to their manager, and an away approver gets a stand-in.",
      ai: "Can summarize what is waiting and why, from the record.",
      you: "You see the business from wherever you are, phone included.",
    },
    {
      h: "A customer says we damaged that unit six months ago.",
      ctx: "Somewhere there is a folder of photos and someone who thinks they remember.",
      auto: "Photos live on the ticket, with the unit and what was out of scope.",
      ai: "Can find the right ticket from a plain question, with the photos attached.",
      you: "You open the ticket and answer with the record.",
    },
    {
      h: "Scheduling lives in one person's head.",
      ctx: "When the dispatcher is out, nobody knows who is where.",
      auto: "Scheduling and dispatch on the same job record, so the schedule, the ticket and the invoice agree.",
      ai: "Where it earns its place, suggests who fits a job from skills, location and hours.",
      you: "The dispatcher makes the call.",
    },
  ],
  built: {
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
    status: "Running in the business at Hot & Cold. The figures above are what the old way cost, counted before the build, not a saving we are claiming.",
    buildable: [
      "Calls and emails read by AI and turned into a service call for the office to confirm",
      "Paper timesheets and supplier receipts photographed and turned into entries the technician confirms",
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
    related: { href: "/case-studies/hot-and-cold", label: "Read the full Hot & Cold case study" },
  },
  caps: [
    { name: "Job tickets on the phone, offline", what: "Entered at the job; a ticket without a unit number doesn't submit; saved with no signal and sent when back in range.", st: "client" },
    { name: "Fringe benefits reconciled monthly", what: "Reconciled to QuickBooks every month.", st: "rolling" },
    { name: "Invoices from the same record", what: "Built from the record that made the ticket, two-way with QuickBooks.", st: "client" },
    { name: "Approvals on the record", what: "Not in a message thread.", st: "client" },
    { name: "Fleet and fuel tracking", what: "Built for Hot & Cold and rolling out now.", st: "rolling" },
    { name: "Work moves when someone is away", what: "A task whose owner left goes to their manager; an away approver gets a stand-in.", st: "tested" },
    { name: "What's waiting on me, from the phone", what: "A phone layout with what needs you, installable, with an offline notice.", st: "tested" },
    { name: "Access requests without IT tickets", what: "Each role sees its own doors; a person denied access can ask, and an admin decides.", st: "tested" },
  ],
  statusKey: [
    "In use at a client: Hot & Cold, a union mechanical contractor.",
    "Client work, name withheld: built and tested on copies with sample companies.",
  ],
  // Later items: NEW frictions from research-2026-12-03/industries/SYNTHESIS.md, not built yet.
  build: [
    ["Scheduling and dispatch", "On the same job record as the ticket and the invoice, checking availability, travel and hours before a job is booked."],
    ["The estimate carried into the job", "Scope, quantities, assumptions and pricing passed from the accepted estimate to the job, not retyped."],
    ["Ready before the crew rolls", "A readiness check before a crew is sent, showing what still blocks the site and who owns it."],
    ["Stock before a new order", "Stock tracked across locations and jobs, a check for the same material before a purchase order, and partial deliveries matched to it."],
    ["New hires and leavers entered once", "A new hire passed to payroll and the other systems from one entry, and each leaver flagged to whoever removes access."],
    ["Certified payroll reports", "Prevailing-wage reports drawn from the hours already logged at the job."],
    ["Calls answered and booked", "Service calls answered and booked into the schedule, with the details on the ticket."],
    ["Signed scope to invoice", "Signed scope, customer acceptance and invoice eligibility joined up."],
  ],
  work: [],
  parts: [
    ["/certified-payroll", "Certified payroll", "Prevailing wage and the WH-347, explained."],
    ["/hvac-operations-software", "HVAC operations", "How this looks for an HVAC company."],
    ["/mep-contractors", "MEP contractors", "Service and projects in one company."],
    ["/construction-contractors", "Construction contractors", "Field to office to books."],
    ["/ai-receptionist", "Calls and bookings", "So service calls reach a person or a booking."],
  ],
  industries: [
    ["/industries/contractors", "Contractors"],
    ["/industries/operations", "Business operations"],
  ],
};

export default function OperationsPage() {
  return <SolutionArea {...DATA} />;
}
