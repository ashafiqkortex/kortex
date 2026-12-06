export type NavLink = { href: string; label: string; note?: string };
export type NavGroup = { label: string; items: NavSection[]; width?: string };
export type NavSection = { heading?: string; lead?: NavLink; nested?: NavLink[]; links?: NavLink[] };

// One source of truth for the header, the mobile panel and the footer (live-ready walk, 5 Dec 2026,
// WALK_FIXES.md section A). The order follows the buyer's path: what hurts, what we build, proof, is it
// for me, how we engage, free tools. Every destination is a written /v1 page. One name per offer: the
// labels here are the names used on cards, eyebrows and the footer too.
export const NAV: NavGroup[] = [
  {
    label: "What we solve",
    items: [
      {
        lead: { href: "/solutions", label: "All problems we solve", note: "Start with the problem. The technology comes after." },
        links: [
          { href: "/solutions/revenue", label: "Revenue and deals" },
          { href: "/solutions/finance", label: "Finance and approvals" },
          { href: "/solutions/legal", label: "Legal and documents" },
          { href: "/solutions/knowledge", label: "Team knowledge" },
          { href: "/solutions/support", label: "Customer support" },
          { href: "/solutions/operations", label: "Field and operations" },
        ],
      },
    ],
  },
  {
    label: "What we build",
    items: [
      {
        lead: { href: "/how-we-build", label: "How we build it", note: "The engineering ideas behind every system, in plain words." },
        links: [
          { href: "/ai-agents-for-business", label: "AI agents" },
          { href: "/ai-customer-service", label: "Customer service" },
          { href: "/ai-receptionist", label: "Calls and bookings" },
          { href: "/ai-sdr", label: "Sales follow-up" },
          { href: "/answer-engine-optimization", label: "AI search visibility" },
        ],
      },
    ],
  },
  {
    label: "Our work",
    items: [
      {
        lead: { href: "/work", label: "All our work", note: "What we have built, and how far each piece has gone." },
        links: [
          { href: "/case-studies/hot-and-cold", label: "Hot & Cold client story" },
          { href: "/solutions/operations#built", label: "Field operations" },
          { href: "/solutions/finance#built", label: "Finance approvals" },
          { href: "/solutions/legal#built", label: "Legal case vault" },
          { href: "/solutions/revenue#built", label: "Deal truth" },
          { href: "/solutions/knowledge#built", label: "Team rooms" },
          { href: "/solutions/support#built", label: "Support loop" },
        ],
      },
    ],
  },
  {
    label: "Industries",
    items: [
      {
        lead: { href: "/industries", label: "Who we build for", note: "Small business to enterprise." },
        links: [
          { href: "/industries/contractors", label: "Contractors" },
          { href: "/industries/legal", label: "Law firms and legal teams" },
          { href: "/industries/accounting", label: "Accounting firms" },
          { href: "/industries/sales", label: "Sales organizations" },
          { href: "/industries/operations", label: "Business operations" },
          { href: "/industries/public-sector", label: "Public sector and government contractors" },
        ],
      },
    ],
  },
  {
    label: "How we work",
    items: [
      {
        lead: { href: "/process", label: "Our process", note: "Seven steps. Each one ends in something you can check." },
        links: [
          { href: "/how-we-work", label: "Three sizes of business" },
          { href: "/security", label: "Security, hosting and data" },
          { href: "/about", label: "About" },
          { href: "/contact", label: "Contact" },
        ],
      },
    ],
  },
  {
    label: "Free tools",
    items: [
      {
        lead: { href: "/fit-check", label: "AI + Automation Fit Check", note: "Two minutes, eight questions. Your result shows on screen." },
        links: [
          { href: "/tools", label: "Free calculators" },
          { href: "/certified-payroll", label: "Certified payroll guides" },
          { href: "/blog", label: "Blog" },
        ],
      },
    ],
  },
];

// Footer columns are read from NAV (same names, same order), plus the contractor trade pages, which
// have no menu group of their own. Doorway pages for search live in the bottom row only.
const flat = (g: NavGroup): NavLink[] => g.items.flatMap((s) => [...(s.lead ? [s.lead] : []), ...(s.nested ?? []), ...(s.links ?? [])]);
const byLabel = (label: string) => NAV.find((g) => g.label === label)!;
export const CONTRACTOR_LINKS: NavLink[] = [
  { href: "/mep-contractors", label: "MEP contractors" },
  { href: "/hvac-operations-software", label: "HVAC" },
  { href: "/electrical-contractor-software", label: "Electrical" },
  { href: "/plumbing-software", label: "Plumbing" },
  { href: "/construction-contractors", label: "Self-performing trades" },
  { href: "/builders-and-general-contractors", label: "Builders and GCs" },
  { href: "/custom-field-service-software", label: "Field-service software, built for you" },
  { href: "/custom-construction-software", label: "Construction software, built for you" },
];
export const FOOTER: { title: string; links: NavLink[] }[] = [
  { title: "WHAT WE SOLVE", links: flat(byLabel("What we solve")) },
  { title: "WHAT WE BUILD", links: flat(byLabel("What we build")) },
  { title: "PROOF", links: flat(byLabel("Our work")) },
  { title: "INDUSTRIES", links: flat(byLabel("Industries")) },
  { title: "CONTRACTORS", links: CONTRACTOR_LINKS },
  { title: "HOW WE WORK", links: flat(byLabel("How we work")) },
  { title: "FREE", links: [...flat(byLabel("Free tools")), { href: "/contact", label: "Straight Talk call" }] },
];
export const FOOTER_BOTTOM: NavLink[] = [
  { href: "/privacy", label: "Privacy notice" },
  { href: "/terms", label: "Website terms" },
  { href: "/ai-consultant-washington-dc", label: "Washington DC AI consulting" },
  { href: "/ai-agent-development", label: "AI agent development" },
  { href: "/ai-employee", label: "AI employee" },
  { href: "/best-answering-service", label: "Choosing an answering service" },
];
// Social profiles: one list, used by the footer and the Organization schema sameAs. Add an account here
// only once it exists (no dead links). The Google Business Profile share link replaces the search URL
// when the owner has it.
export const SOCIAL: { name: string; href: string }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/kortexconsulting" },
];

export const PHONE = "(301) 889-8546";
export const PHONE_HREF = "tel:+13018898546";
export const EMAIL = "hello@kortexconsulting.com";
