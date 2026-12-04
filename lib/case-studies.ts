export type CaseStudy = {
  slug: string;
  client: string;
  tag: string;
  headline: string;
  tagline: string;
  problem: string;
  built: string[];
  outcome: string;
  thesis: string;
  stack: string[];
  metrics: Array<{ value: string; label: string }>;
  starterQuestions: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "hvac",
    client: "Hot & Cold Corporation",
    tag: "Mechanical Services",
    headline: "A multimillion-dollar mechanical contractor, run on spreadsheets.",
    tagline: "Union hours classified the moment they're logged, not weeks later in payroll — a seam field-service platforms typically leave to payroll.",
    problem:
      "Hot & Cold runs union mechanical service work for institutional customers. The owner was the point of contact and the point of failure — thirty service tickets stacked on his desk after every trip. The office manager spent five to six hours a week re-typing timesheets and tickets, an hour of it every Monday morning. Union wage classification happened downstream, in payroll, weeks after the work. Visibility capped the business at ten service contracts. In the COO's words: \"We were running a multimillion dollar business on spreadsheets, which is insane.\"",
    built: [
      "Union wage classification at the moment of entry — contract, shift window, holiday calendar and hours-to-date decide the category when work is logged, not weeks later",
      "Mobile ticketing for technicians, with on-device storage for work logged out of signal",
      "QuickBooks Desktop integration over Web Connector — full round trip proven against a company file",
      "Monthly fringe reconciliation against QuickBooks, with the variance surfaced (built, rolling out)",
      "Complete audit trail — original values preserved through every recalculation",
      "Fleet and fuel-card anomaly detection (built, rolling out)",
      "Live operational dashboard across tickets, time, and technicians",
    ],
    outcome:
      "Before the build, the timesheet and ticket work took five to six hours a week, about $200 worth. The owner put the annual cost of the old way at roughly $200,000 — \"between the tools and the fuel and everything\" — with 15–20% of manpower efficiency lost to it. What the client expects next, not yet measured: about a third of the office manager's task load returned, and 20–30 service contracts on the same team where it previously managed ten.",
    thesis:
      "Field-service platforms export raw hours. Payroll systems classify them afterwards. Few classify union wage categories at the moment work is logged — one widely used platform's own documentation concedes what that costs: \"If a technician works a prevailing wage job without being assigned a labor type, their standard hourly rate applies and their gross pay will be incorrect.\" We built it the other way round. And the system is theirs — not rented, not exit-fee'd, not renegotiated at renewal.",
    stack: ["Next.js", "QuickBooks Desktop (qbXML / Web Connector)", "Claude API", "Wex Telematics", "ExxonMobil fuel cards"],
    metrics: [
      { value: "At entry", label: "Union wages classified" },
      { value: "Named", label: "Every ticket handed to a person" },
      { value: "Offline", label: "Clock-in and clock-out keep working" },
    ],
    starterQuestions: [
      "How do you classify union wages at entry when the contract rules are this complex?",
      "We're on QuickBooks Desktop — is that a problem or an advantage?",
      "What would this look like for a shop our size, and what would it cost?",
    ],
  },
  {
    slug: "truth-layer",
    client: "Kortex in-house build (not a client engagement)",
    tag: "AI Oversight",
    headline: "Real-time visibility into what our own AI was actually doing.",
    tagline: "Live monitoring that catches drift, data leaks, and policy violations the moment they happen — not at the next quarterly audit.",
    problem:
      "AI governance was a compliance exercise — a PDF of principles disconnected from the code. Meanwhile, real issues were compounding silently: prompt drift across agents, data bleeds between contexts, duplicated logic producing inconsistent outputs, customer trust fractures invisible until churn. Traditional governance tools couldn't see any of it, because they were never wired into the product in the first place.",
    built: [
      "Continuous ingestion: codebase, prompts, business philosophy, regional compliance rules",
      "Drift detection: flags when agent behavior diverges from stated intent",
      "Gap and duplication scanner across logic surfaces",
      "Data leak surfacing: PII and context bleeds across agent boundaries",
      "Multi-surface trust mapping: customer touchpoints where trust begins eroding",
      "Automated agent review against governance charter",
      "Self-updating: regenerates understanding when code or business logic changes",
    ],
    outcome:
      "Built and run on our own systems, not a client engagement. Governance checks run inside the product as code and prompts change, instead of waiting for a quarterly review. We have not published a measured result for it.",
    thesis:
      "Most governance tools describe what an AI system should do. This one observes what it's actually doing — and surfaces the gap.",
    stack: ["Python", "Claude API", "Vector DB", "Git webhooks", "Custom rule engine"],
    metrics: [
      { value: "Cited", label: "Answers traced to their source" },
      { value: "Live", label: "Compliance posture" },
      { value: "Auto", label: "Regeneration on change" },
    ],
    starterQuestions: [
      "How is this different from tools like Credo AI or OneTrust?",
      "What compliance frameworks could a system like this map to for us?",
      "How quickly after a prompt change does it detect drift?",
    ],
  },
  {
    slug: "sales-intelligence",
    client: "Kortex in-house build (not a client engagement)",
    tag: "Deal Health",
    headline: "An AI layer that knew which deals were actually dying.",
    tagline: "Behavior-based deal health that surfaced silent churn weeks before the CRM caught up — and got reps acting on it before pipeline collapsed.",
    problem:
      "The CRM was a lie. Reps entered what they wanted to enter. Pipeline forecasts were fiction. Management made decisions on garbage data. Deals died silently while stage-age stayed green. The CRM told you what reps typed. It couldn't tell you what was actually happening in a deal.",
    built: [
      "Behavioral ingestion: email, calendar, call transcripts, product usage, support tickets, CRM data",
      "Funnel truth engine: calculates actual deal health from behavior, not self-reported stage",
      "Gap detection: deals that look healthy in CRM but are dying behaviorally",
      "Rep toolkit: next-best-action recommendations, auto-researched buyer context",
      "End-to-end awareness: each rep sees full buyer-side activity, not just their own touches",
    ],
    outcome:
      "Built and run on our own systems, not a client engagement. Each deal signal comes with the evidence behind it, so a forecast can be checked against what buyers actually did. We have not published a measured forecast-accuracy result.",
    thesis:
      "A CRM is a mirror of what reps type. This is a window onto what's actually happening in the deal.",
    stack: ["Python", "Claude API", "Gong API", "Salesforce API", "ClickHouse"],
    metrics: [
      { value: "Read-only", label: "Your CRM never changed" },
      { value: "Evidence", label: "Behind every deal signal" },
      { value: "Live", label: "Behavioral visibility" },
    ],
    starterQuestions: [
      "What behavioral signals matter most for predicting deal health?",
      "Does this work if we use HubSpot or Pipedrive instead of Salesforce?",
      "How do you handle deals where the buyer-side activity isn't visible to us?",
    ],
  },
];
