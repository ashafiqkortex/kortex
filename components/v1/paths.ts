// While the redesign lives under /v1 the whole preview has to be navigable
// without falling out into the old design. Anything already rebuilt gets its
// /v1 path; anything not yet written points at a stub that says so.
export const BUILT = new Set(["/", "/contact", "/blog", "/case-studies/hot-and-cold",
  "/ai-receptionist", "/answer-engine-optimization", "/mep-contractors", "/construction-contractors",
  "/custom-field-service-software", "/tools", "/tools/rent-vs-own", "/best-answering-service", "/builders-and-general-contractors", "/custom-construction-software",
  "/ai-consultant-washington-dc", "/ai-agent-development", "/ai-agents-for-business",
  "/certified-payroll", "/hvac-operations-software", "/electrical-contractor-software",
  "/plumbing-software",
  "/ai-customer-service",
  "/ai-employee",
  "/ai-sdr",
  "/about",
  "/fit-check",
  "/how-we-work",
  "/tools/missed-calls",
  "/solutions",
  "/solutions/revenue",
  "/solutions/finance",
  "/solutions/legal",
  "/solutions/knowledge",
  "/solutions/support",
  "/solutions/operations",
  "/work",
  "/work/field-operations",
  "/work/legal-case-vault",
  "/work/team-rooms",
  "/work/deal-truth",
  "/work/finance-approvals",
  "/work/support-loop",
  "/industries",
  "/industries/contractors",
  "/industries/legal",
  "/industries/accounting",
  "/industries/sales",
  "/industries/operations",
  "/process",
  "/industries/public-sector",
  "/security",
  "/privacy",
  "/terms"]);

export const PLANNED: Record<string, string> = {
  "/operations-system": "The flagship offer page",
  "/operations-system/what-it-costs": "Cost, process, ownership and timeline",
  "/field-service-software-quickbooks": "How the QuickBooks sync actually works",
};

/** Canonical site path -> the path to use inside the /v1 preview. */
export function v1(path: string): string {
  if (path.startsWith("/v1")) return path;
  if (path.startsWith("#")) return path;
  if (path === "/") return "/v1";
  if (BUILT.has(path) || path.startsWith("/blog/")) return `/v1${path}`;
  if (path in PLANNED) return `/v1/soon${path}`;
  return path;
}
