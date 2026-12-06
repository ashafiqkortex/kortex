import { PROMISES, promiseHref } from "./promises";

export type NavLink = { href: string; label: string; note?: string };
export type NavGroup = { label: string; items: NavSection[]; width?: string };
export type NavSection = { heading?: string; lead?: NavLink; nested?: NavLink[]; links?: NavLink[] };

/** The three role paths: ordinary sections of /how-we-work that a link can land on (build-menu plan, 6 Dec 2026). */
export const ROLE_PATHS: NavLink[] = [
  { href: "/how-we-work#owners", label: "Owners of smaller businesses" },
  { href: "/how-we-work#operations-finance", label: "COOs and CFOs" },
  { href: "/how-we-work#it-security-risk", label: "IT, security and risk leaders" },
];

// One source of truth for the header, the mobile panel and the footer (live-ready walk, 5 Dec 2026,
// WALK_FIXES.md section A). The order follows the buyer's path: what hurts, how we build, proof, is it
// for me, how we engage, free tools. Every destination is a written /v1 page. One name per offer: the
// labels here are the names used on cards, eyebrows and the footer too.

// The five service pages (build-menu plan, 6 Dec 2026): common starting points under "What we solve", and a fixed
// "Services" column in the footer. Same five addresses, titles and canonicals as before; only the menu label of
// /ai-customer-service changed (was "Customer service"), so it no longer reads as a twin of "Customer support".
export const SERVICE_LINKS: NavLink[] = [
  { href: "/ai-receptionist", label: "Calls and bookings" },
  { href: "/ai-customer-service", label: "Routine customer answers" },
  { href: "/ai-sdr", label: "Sales follow-up" },
  { href: "/answer-engine-optimization", label: "Getting found in AI search" },
  { href: "/ai-agents-for-business", label: "Where AI agents fit" },
];

export const NAV: NavGroup[] = [
  {
    label: "What we solve",
    width: "solve-dropdown",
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
      { heading: "COMMON STARTING POINTS", links: SERVICE_LINKS },
    ],
  },
  {
    label: "How we build",
    items: [
      {
        lead: { href: "/how-we-build", label: "How we build", note: "Four promises, and where each practice stands today." },
        links: PROMISES.map((p) => ({ href: promiseHref(p.id), label: p.name })),
      },
      { heading: "FOR YOUR IT TEAM", links: [{ href: "/security", label: "Security, hosting and data" }] },
    ],
  },
  {
    label: "Our work",
    items: [
      {
        lead: { href: "/work", label: "All our work", note: "What we have built, and how far each piece has gone." },
        links: [
          { href: "/case-studies/hot-and-cold", label: "Hot & Cold client story" },
          { href: "/solutions/operations#built", label: "Field and operations" },
          { href: "/solutions/finance#built", label: "Finance and approvals" },
          { href: "/solutions/legal#built", label: "Legal and documents" },
          { href: "/solutions/revenue#built", label: "Revenue and deals" },
          { href: "/solutions/knowledge#built", label: "Team knowledge" },
          { href: "/solutions/support#built", label: "Customer support" },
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
    label: "Working with us",
    items: [
      {
        lead: { href: "/process", label: "Our process", note: "Seven steps. Each one ends in something you can check." },
      },
      {
        heading: "YOUR PATH",
        links: ROLE_PATHS,
      },
      {
        heading: "KORTEX",
        links: [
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
// "What we solve" in the footer is the problems section only; its starting points have their own fixed column.
const firstSection = (g: NavGroup): NavGroup => ({ ...g, items: g.items.slice(0, 1) });
export const FOOTER: { title: string; links: NavLink[] }[] = [
  { title: "WHAT WE SOLVE", links: flat(firstSection(byLabel("What we solve"))) },
  { title: "SERVICES", links: SERVICE_LINKS },
  { title: "HOW WE BUILD", links: flat(byLabel("How we build")) },
  { title: "PROOF", links: flat(byLabel("Our work")) },
  { title: "INDUSTRIES", links: flat(byLabel("Industries")) },
  { title: "CONTRACTORS", links: CONTRACTOR_LINKS },
  { title: "WORKING WITH US", links: flat(byLabel("Working with us")) },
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
