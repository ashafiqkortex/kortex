import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { IndustryPage, type IndustryPageProps } from "@/components/v1/industry-page";
import { CLIENT_HOT_COLD_LABEL } from "@/components/v1/labels";
import "../../home-v2.css";
import "../industries.css";

// Public sector and government contractors (buyer walks, 5 Dec 2026). Claims rules for this page:
//  - No government clients are claimed or implied. The one client is Hot & Cold (union mechanical contractor);
//    its LIVE piece used here is union hours classified at entry, with the office review and original values kept
//    (work/field-operations, case-studies/hot-and-cold).
//  - Certified payroll reports (WH-347) are NOT built (solutions/operations comment, FIELD_OPS_APP_FINDINGS.md):
//    they appear only under "what we can build for you".
//  - Hosting, records and accessibility say what we build to and what is agreed in writing; no certification,
//    authorization or framework compliance is claimed for Kortex (see /v1/security).
export const metadata: Metadata = withShare({
  title: "AI + Automation for Public Sector and Government Contractors | Kortex",
  description:
    "For government contractors and public agencies: union and prevailing-wage hours classified at entry, approvals on the record, document search that cites its source, built inside your own environment with accessibility as a requirement.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/industries/public-sector" },
});

const EXTRA = (
  <section className="sec" style={{ paddingTop: 0 }}>
    <div className="wrap">
      <p className="kx-eyebrow">Before your security officer asks</p>
      <h2>Where it runs, what it records, and who can use it.</h2>
      <div className="ind-links">
        <div className="ind-link">
          <span className="k">Hosting</span>
          <b>Built inside your environment</b>
          <p>Your agency&rsquo;s or your company&rsquo;s cloud tenant, or your own servers. The AI model is chosen per project, including open models run on hardware you control, so documents stay inside it.</p>
        </div>
        <div className="ind-link">
          <span className="k">Records</span>
          <b>Source links and action logs</b>
          <p>Answers show the document they came from, approvals keep what the approver saw, and actions are logged. How long the records are kept and how they are exported is agreed in writing in the proposal.</p>
        </div>
        <div className="ind-link">
          <span className="k">Accessibility</span>
          <b>Written in as a requirement</b>
          <p>When Section 508 or WCAG 2.1 AA applies, it goes into the design as a requirement and is tested before hand-off, along with the other frameworks you operate under.</p>
        </div>
      </div>
      <p className="sub" style={{ marginTop: 22 }}>
        The full answer for IT, security and procurement reviewers is on <Link href="/v1/security" style={{ color: "var(--teal)" }}>Security, hosting and data</Link>.
        For prevailing wage and the WH-347 line by line, read the <Link href="/v1/certified-payroll" style={{ color: "var(--teal)" }}>certified payroll guide</Link>.
        For anything that needs to be kept as a record, write to <a href="mailto:hello@kortexconsulting.com" style={{ color: "var(--teal)" }}>hello@kortexconsulting.com</a>.
      </p>
    </div>
  </section>
);

const DATA: IndustryPageProps = {
  industry: "Public sector",
  title: "Records you can show an auditor, built inside your own environment.",
  lede:
    "For government contractors and public agencies. Hours classified correctly when they are logged, approvals on the record, and document search that cites its source, built into your environment with accessibility written in as a requirement. Each piece of work below is labeled for what it is.",
  audience: "contractors and agency teams",
  pains: [
    ["Certified payroll is rebuilt by hand every week.", "Hours, classifications, rates and fringe are pulled from timesheets and typed onto the WH-347, job by job."],
    ["Wage classes get sorted out weeks later.", "When the class is decided in payroll instead of at entry, the errors surface at audit time, not on the job."],
    ["An auditor asks who approved it.", "The answer is in someone's inbox, and nobody can show what the approver actually looked at."],
    ["A records request means searching by hand.", "The documents are spread across mailboxes and shared drives, and finding the one behind a figure takes days."],
    ["New tools stall at the security review.", "Anything new has to fit your hosting, access and records rules before anyone can use it."],
    ["Accessibility gets checked at the end.", "Retrofitting an interface for Section 508 costs more than building it in from the start."],
  ],
  unit: "organization",
  areas: [
    ["/v1/solutions/operations", "Field & operations", "Hours and tickets typed once", "Hours logged on the job, classified as they go in, and reviewed by the office before they become an invoice."],
    ["/v1/solutions/finance", "Finance & approvals", "Approvals on the record", "The approver sees the documents behind a request, and the record keeps exactly what they approved."],
    ["/v1/solutions/legal", "Legal & documents", "Documents you can search and prove", "Read-only copies of your documents, searchable in plain language, with each result pointing back to the original."],
    ["/v1/solutions/knowledge", "Team knowledge", "Decisions and their reasons, kept", "What was decided, by whom and why, so the next person starts from the record."],
  ],
  workTitle: "One client system, and the pieces we built to the same standard.",
  work: [
    { href: "/v1/work/field-operations", title: "Hot & Cold: union hours classified as they're logged", text: "For a union mechanical contractor, the contract, the shift window, the holiday calendar and the week's hours decide each line's category at entry. The office reviews each ticket, and original values are kept through each change.", label: CLIENT_HOT_COLD_LABEL, client: true },
    { href: "/v1/work/finance-approvals", title: "Approvals that keep what the approver saw", text: "The packet shows the documents behind the request. The person who asked can't approve their own request, and refused attempts stay on the record." },
    { href: "/v1/work/legal-case-vault", title: "An evidence vault with a log of each view", text: "Documents from several mailboxes and drives copied read-only and fingerprinted. Passkey sign-in, entry by invitation only, and a log of each view and download.", label: "Built and in use on a real legal matter. Names and data withheld." },
  ],
  scenariosTitle: "Three scenarios, step by step.",
  screen: { shot: "/work/field-operations/04_union_hours.png", alt: "Union hours grouped by wage class", caption: "Real screen from the Hot & Cold system, filled with sample data." },
  flow: {
    id: "gov",
    tag: "Workflow diagram · Hot & Cold build",
    inLabel: "Hours from the job",
    inputs: [["a phone ticket", "phone"], "the union contract", "the holiday calendar"],
    auto: ["Sets the wage class as hours go in", "Keeps original values through each change"],
    ai: [],
    aiNone: "Not needed in this step. The contract rules decide the class.",
    check: { by: "the office", cap: "The office reviews each ticket before it becomes an invoice" },
    ready: { pill: "approved", out: "Hours classed and reviewed", gain: "Wage classes are right at entry, not weeks later." },
  },
  scenarios: [
    {
      t: "Wage classes set when the hours go in",
      who: "A contractor whose crews work under union or wage-class rules.",
      steps: [
        "Crews log hours on the job, on the phone, even offline.",
        "The contract, the shift window, the holiday calendar and the week's hours decide the class at entry.",
        "The office reviews each ticket before it becomes an invoice.",
        "Original values are kept through each change, so an audit can see what was entered and what changed.",
      ],
      res: "Wage classes are right when the hours go in, not sorted out weeks later in payroll.",
    },
    {
      t: "Approvals an auditor can follow",
      who: "A contractor or agency team where spending above a limit needs a named approver.",
      steps: [
        "The request arrives with the documents behind it.",
        "Approval limits send it to the person who can sign for that amount.",
        "The person who asked can't approve their own request, and the refused attempt stays on the record.",
        "The record keeps what the approver saw and when they signed.",
      ],
      res: "Who approved what, and with which documents in front of them, is on the record.",
    },
    {
      t: "Document search that cites its source",
      who: "A team answering records requests or audit questions from mailboxes and shared drives.",
      steps: [
        "Documents are copied read-only into a sealed store; the originals stay where they are.",
        "A plain question becomes filters you can check.",
        "Results come only from the sealed copies, each pointing back to its source.",
        "Sign-in is by passkey and invitation, and each view and download is logged.",
      ],
      res: "Answers you can check against the document, without searching inboxes by hand.",
    },
  ],
  extra: EXTRA,
  build:
    "certified payroll reports (WH-347) drafted from approved hours, for your payroll lead to review and sign; a retroactive rate change replayed across past hours, with back pay per person; records requests answered from a sealed, searchable copy of mailboxes and drives, each answer showing its source; and interfaces built and tested to Section 508 and WCAG 2.1 AA when that is a requirement.",
};

export default function PublicSectorPage() {
  return <IndustryPage {...DATA} />;
}
