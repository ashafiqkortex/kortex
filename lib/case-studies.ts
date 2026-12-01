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
    tagline: "Union hours classified the moment they're logged, not weeks later in payroll — the seam no off-the-shelf platform crosses.",
    problem:
      "Hot & Cold runs union mechanical service work for institutional customers. The owner was the point of contact and the point of failure — thirty service tickets stacked on his desk after every trip. The office manager spent five to six hours a week re-typing timesheets and tickets, an hour of it every Monday morning. Union wage classification happened downstream, in payroll, weeks after the work. Visibility capped the business at ten service contracts. In the owner's words: \"We were running a multimillion dollar business on spreadsheets, which is insane.\"",
    built: [
      "Union wage classification at the moment of entry — contract, shift window, holiday calendar and hours-to-date decide the category when work is logged, not weeks later",
      "Mobile ticketing for technicians, with on-device storage for work logged out of signal",
      "QuickBooks Desktop integration over Web Connector — full round trip proven against a company file",
      "Monthly fringe reconciliation against QuickBooks, with the variance surfaced",
      "Complete audit trail — original values preserved through every recalculation",
      "Fleet and fuel-card anomaly detection (built, rolling out)",
      "Live operational dashboard across tickets, time, and technicians",
    ],
    outcome:
      "The owner put the annual cost of the old way at roughly $200,000 — \"between the tools and the fuel and everything\" — with 15–20% of manpower efficiency lost to it. The office manager's role, $80K a year, loses about a third of its task load once the system is fully running; the timesheet work alone ran about $200 a week. With visibility across the work, the business can carry 20–30 service contracts where it previously managed ten.",
    thesis:
      "Field-service platforms export raw hours. Payroll systems classify them afterwards. Nobody classifies union wage categories at the moment work is logged — ServiceTitan's own documentation concedes what that costs: \"If a technician works a prevailing wage job without being assigned a labor type, their standard hourly rate applies and their gross pay will be incorrect.\" We built it the other way round. And the system is theirs — not rented, not exit-fee'd, not renegotiated at renewal.",
    stack: ["Next.js", "QuickBooks Desktop (qbXML / Web Connector)", "Claude API", "Wex Telematics", "ExxonMobil fuel cards"],
    metrics: [
      { value: "At entry", label: "Union wages classified" },
      { value: "Monthly", label: "Fringe reconciled to QuickBooks" },
      { value: "Offline", label: "Mobile tickets keep working" },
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
    headline: "Real-time visibility into what their AI was actually doing.",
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
      "Governance moved from a quarterly review meeting to a live system inside the product. Drift events are now caught pre-production. Compliance posture is continuously attested, not annually reconstructed.",
    thesis:
      "Most governance tools describe what an AI system should do. Truth Layer observes what it's actually doing — and surfaces the gap.",
    stack: ["Python", "Claude API", "Vector DB", "Git webhooks", "Custom rule engine"],
    metrics: [
      { value: "Cited", label: "Every answer traced to source" },
      { value: "Live", label: "Compliance posture" },
      { value: "Auto", label: "Regeneration on change" },
    ],
    starterQuestions: [
      "How is this different from tools like Credo AI or OneTrust?",
      "What compliance frameworks does the Truth Layer map to out of the box?",
      "How quickly after a prompt change does it detect drift?",
    ],
  },
  {
    slug: "sales-intelligence",
    client: "Kortex in-house build (not a client engagement)",
    tag: "Sales Intelligence",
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
      "Forecast accuracy moved from guesswork to evidence-backed. Deals close faster because reps see the truth of the funnel in real time.",
    thesis:
      "A CRM is a mirror of what reps type. Sales Intelligence is a window onto what's actually happening in the deal.",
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
