import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Field & operations (SITE_V3_PLAN.md, 3 Dec 2026). Hot & Cold is the only named client and
// every "In use at a client" line comes from the Hot & Cold case study or the home page. 5-6 hrs/week was
// their BEFORE burden and is not used as a saving. Hand-off pieces come from WORK_INVENTORY.md §6 (built and
// tested on copies with sample companies). Scheduling, dispatch and certified payroll reports are not built:
// they sit under what we can build.
export const metadata: Metadata = withShare({
  title: "Field and operations: AI + Automation from the job to the invoice | Kortex",
  description:
    "Field tickets, payroll rules and invoicing on one record, and hand-offs that don't stall on one person. AI + Automation built around how your crews already work, owned by you.",
  robots: { index: false, follow: false },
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
  caps: [
    { name: "Job tickets on the phone, offline", what: "Entered at the job; a ticket without a unit number doesn't submit; saved with no signal and sent when back in range.", st: "client" },
    { name: "Timesheets classified as logged", what: "Union wage class applied as hours go in, not fixed at payroll time.", st: "client" },
    { name: "Fringe benefits reconciled monthly", what: "Reconciled to QuickBooks every month.", st: "rolling" },
    { name: "Invoices from the same record", what: "Built from the record that made the ticket, two-way with QuickBooks.", st: "client" },
    { name: "Photos on the ticket", what: "With the unit and what was out of scope.", st: "client" },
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
  work: [
    ["/v1/work/field-operations", "Hot & Cold", "From spreadsheets to each job typed once."],
  ],
  parts: [
    ["/v1/certified-payroll", "Certified payroll", "Prevailing wage and the WH-347, explained."],
    ["/v1/hvac-operations-software", "HVAC operations", "How this looks for an HVAC company."],
    ["/v1/mep-contractors", "MEP contractors", "Service and projects in one company."],
    ["/v1/construction-contractors", "Construction contractors", "Field to office to books."],
    ["/v1/ai-receptionist", "Calls and bookings", "So service calls reach a person or a booking."],
  ],
  industries: [
    ["/v1/industries/contractors", "Contractors"],
    ["/v1/industries/operations", "Business operations"],
  ],
};

export default function OperationsPage() {
  return <SolutionArea {...DATA} />;
}
