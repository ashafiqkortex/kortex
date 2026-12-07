// Answers shown where a buyer's question arises (interactive plan, FINAL_PLAN.md §2, 6 Dec 2026). One home for
// each answer so the home page, the role paths, the problem pages and the chat knowledge say the same thing.
// Each sentence is traced to existing site copy in FINAL_CHECK.md §2 (process, security, how we build).
// No new delivery promise, no price figure, no absolutes.

export type QA = [string, string];

export const OWNER_IT: QA = ["Do I need IT?", "You bring the people doing the work and the documents and access you approve. We build it and train your team. At hand-off, your team or another engineer can run it with the code, documentation and operating manual."];

export const FALLS_ON_US: QA = ["What falls on us?", "Your team signs off the baseline, sets limits and approvers, supplies real files and reviews the test report. After hand-off, your team runs the checks, or we do under separately scoped support."];

export const IT_APPROVE: QA = ["What must IT approve?", "Where it runs and what is agreed about your data are set in the proposal. Bring your security questionnaire to design; the answers go into the proposal. At hand-off you get the architecture, code and operating manual."];

export const COST: QA = ["What does it cost?", "One project fee, quoted after design against the agreed scope, covering build through hand-off. No per-seat pricing. The proposal includes the monthly AI cost. Support after hand-off is optional and billed separately."];

export const HOW_LONG: QA = ["How long?", "The proposal names the first piece and when it is expected to go live. Each piece is used on real work for a few weeks and fixed where it is wrong before the next one starts."];

export const ROLLBACK_LIMIT = "A rollback restores the software. It cannot unsend an email or reverse a payment.";

/** The six day-400 questions on the home page, first open by default. `go` is the process step or promise behind each. */
export type DayQ = { q: string; a: string; go: [string, string]; report?: string; label?: string; sample?: boolean };

export const DAY_400: DayQ[] = [
  { q: "What happens on day 400?", a: "The checks keep running: wrong answers, stuck jobs, AI cost against plan. Your team runs them, or we do under optional support. A monthly report compares results with the baseline you signed.", go: ["/process#run", "Our process: watch it every day"] },
  { q: "Does it work on our real data?", a: "We test on your own files, including the awkward cases. Failures are fixed and kept as tests.", go: ["/process#build", "Our process: build and test"] },
  { q: "What happens when the data changes?", a: "", report: "A supplier changed its invoice layout. 9 drafts were held for a person, then fixed and re-tested.", go: ["/process#run", "Our process: watch it every day"] },
  { q: "Where did that answer come from?", a: "Answers link to the document they came from. Try it in the sample above.", label: "Says so instead of guessing · our rule, being built", go: ["#try", "Open the sample"] },
  { q: "What is it allowed to do?", a: "You set the roles, limits and approvers. Spending, deleting, permissions and messages to customers stay with a person.", go: ["/how-we-build#approvals", "Your rules and approvals"] },
  { q: "Is it worth what it costs?", a: "Each month, results are compared with the baseline you signed: hours including checking, errors and AI cost.", go: ["/how-we-build#ai-use", "AI use you can see and limit"] },
];
