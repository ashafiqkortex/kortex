export type NavLink = { href: string; label: string; note?: string };
export type NavGroup = { label: string; items: NavSection[]; width?: string };
export type NavSection = { heading?: string; lead?: NavLink; nested?: NavLink[]; links?: NavLink[] };

// One source of truth for the header and the mobile panel. Reworked 3 Dec 2026 to the messaging brief
// (strategy/2026-12-reposition/MESSAGING_BRIEF.md): Kortex builds custom AI + Automation platforms for any
// size of business; contractors are the first proof lane, not the whole company. Every primary item leads to a
// written page (the old "Operations System" pages were unwritten placeholders) and the two offers are one click away.
export const NAV: (NavGroup | NavLink)[] = [
  {
    label: "What we solve",
    items: [
      {
        lead: { href: "/solutions", label: "WHAT WE SOLVE", note: "Start with the problem. The technology comes after." },
        nested: [
          { href: "/solutions/revenue", label: "Revenue and deals" },
          { href: "/solutions/finance", label: "Finance and approvals" },
          { href: "/solutions/legal", label: "Legal and documents" },
          { href: "/solutions/knowledge", label: "Team knowledge" },
          { href: "/solutions/support", label: "Customer support" },
          { href: "/solutions/operations", label: "Field and operations" },
        ],
      },
      {
        heading: "HOW THE PARTS ARE BUILT",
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
    label: "Industries",
    width: "audience-dropdown",
    items: [
      {
        lead: { href: "/industries", label: "WHO WE BUILD FOR", note: "Small business to enterprise." },
        links: [
          { href: "/industries/contractors", label: "Contractors" },
          { href: "/industries/legal", label: "Legal" },
          { href: "/industries/accounting", label: "Accounting firms" },
          { href: "/industries/sales", label: "Sales organizations" },
          { href: "/industries/operations", label: "Business operations" },
          { href: "/industries/public-sector", label: "Public sector and government contractors" },
        ],
      },
    ],
  },
  { href: "/work", label: "Our work" },
  { href: "/process", label: "Our process" },
  {
    label: "Resources",
    width: "resource-dropdown",
    items: [
      {
        lead: { href: "/fit-check", label: "AI + Automation Fit Check", note: "Two minutes, eight questions. Your result shows on screen." },
        links: [
          { href: "/how-we-work", label: "Three sizes of business" },
          { href: "/tools", label: "Free calculators" },
          { href: "/certified-payroll", label: "Certified payroll guides" },
          { href: "/blog", label: "Blog" },
        ],
      },
    ],
  },
  { href: "/about", label: "About" },
];

export const PHONE = "(301) 889-8546";
export const PHONE_HREF = "tel:+13018898546";
export const EMAIL = "hello@kortexconsulting.com";
