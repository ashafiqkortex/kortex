import type { Metadata } from "next";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { CLIENT_HOT_COLD_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../work.css";

// Hot & Cold: the one named client. Facts and quotes reused verbatim from
// app/v1/case-studies/hot-and-cold/page.tsx (quotes permitted 24 Aug 2026).
// 5-6 hrs/week and 1 hr every Monday are the BEFORE burden counted by the client, never a saving
// (MESSAGING_BRIEF.md section 5). The panel uses fictional jobs, not Hot & Cold's records.
// Left out on purpose: "QuickBooks in both directions" (the case study's own draft notes flag it
// as unconfirmed) and every expectation (service contracts, office manager's time).
export const metadata: Metadata = {
  title: "Field operations: each job typed once | Kortex",
  description:
    "How Kortex replaced a thirty-person mechanical contractor's office spreadsheet with one record from the job ticket to the invoice. Client work for Hot & Cold Corporation.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/field-operations" },
};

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
  steps: [
    { t: "The ticket is entered once, at the job", d: "On the phone already in the technician's hand. A ticket without a unit number doesn't submit, so the office stops calling to ask." },
    { t: "Hours are logged where they happen", d: "Logged at the job and classified as they're logged, instead of being reconstructed in the office every Monday from a stack of paper." },
    { t: "Approvals live on the record", d: "Not in phone calls and a message thread. The owner looks at the business from wherever he is, instead of coming back to thirty tickets on the desk." },
    { t: "The invoice is built from the same record", d: "Nothing retyped between the ticket and the invoice. QuickBooks stayed at the centre; the system was built to feed it, and nobody was asked to move their books." },
    { t: "The photos stay on the ticket", d: "When a customer says you damaged a unit six months ago, open the ticket: the photos are on it, with the unit and what was out of scope." },
  ],
  panel: {
    app: "Job record",
    company: "fictional jobs, not client records",
    screens: [
      {
        tab: "Ticket", title: "Service ticket · Lakeview Clinic", sub: "Entered on the phone at the job",
        rows: [
          { k: "Unit", v: "RTU-07", tag: "required", tone: "hi" },
          { k: "Project", v: "Annual service 2026" },
          { k: "Work done", v: "Replaced belt, cleaned coil" },
          { k: "Out of scope", v: "Compressor noise, quote to follow", tone: "warn", tag: "flagged" },
        ],
        note: "Without a unit number the ticket doesn't submit.",
      },
      {
        tab: "Hours", title: "Hours · today", sub: "Logged at the job, classified as logged",
        rows: [
          { k: "Lakeview Clinic · RTU-07", v: "3.5 h", tag: "service" },
          { k: "Harbor St. retrofit", v: "4.0 h", tag: "project" },
          { k: "Travel", v: "0.5 h", tag: "travel", tone: "dim" },
        ],
        note: "No Monday retyping. The office sees the week as it happens.",
      },
      {
        tab: "Approval", title: "Waiting on you · 3", sub: "On the record, from wherever you are",
        rows: [
          { k: "Ticket 1182 · Lakeview Clinic", v: "3.5 h", tag: "approve", tone: "hi" },
          { k: "Ticket 1183 · Northgate Medical", v: "2.0 h", tag: "approve" },
          { k: "Ticket 1184 · Corbin Logistics", v: "6.0 h", tag: "approve" },
        ],
        act: { ok: "Approve ticket 1182", who: "Owner approves" },
      },
      {
        tab: "Invoice", title: "Invoice draft · Lakeview Clinic", sub: "Built from the same record as the ticket",
        rows: [
          { k: "Labour, ticket 1182", v: "3.5 h" },
          { k: "Belt, RTU-07", v: "1 unit" },
          { k: "Source", v: "Ticket 1182, approved", tone: "hi", tag: "linked" },
        ],
        act: { ok: "Send to accounting", who: "Office approves" },
      },
      {
        tab: "Photo record", title: "Ticket 1182 · photos", sub: "Kept with the unit and the scope",
        rows: [
          { k: "Before: RTU-07 belt", tag: "photo" },
          { k: "After: RTU-07 belt", tag: "photo" },
          { k: "Compressor noise noted as out of scope", tag: "on record", tone: "hi" },
        ],
        note: "Six months later, the answer to “did you damage that unit?” is on the ticket.",
      },
    ],
  },
  forYou: [
    "A job is entered once, by the person who did it, and the office stops retyping it",
    "Hours and tickets arrive complete, so nobody calls the field to ask what a note meant",
    "Approvals don't wait for one person to be back at one desk",
    "The invoice comes from the same record as the work, so it can go out when the job finishes",
    "Your accounting stays where it is; the system feeds it",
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
  related: { href: "/v1/case-studies/hot-and-cold", label: "Read the full Hot & Cold case study" },
};

export default function FieldOperationsWork() {
  return <WorkPage d={D} />;
}
