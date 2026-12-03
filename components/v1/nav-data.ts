export type NavLink = { href: string; label: string; note?: string };
export type NavGroup = { label: string; items: NavSection[]; width?: string };
export type NavSection = { heading?: string; lead?: NavLink; nested?: NavLink[]; links?: NavLink[] };

// One source of truth for the header and the mobile panel. Reworked 3 Dec 2026 to the messaging brief
// (strategy/2026-12-reposition/MESSAGING_BRIEF.md): Kortex builds custom AI + Automation platforms for any
// size of business; contractors are the first proof lane, not the whole company. Every primary item leads to a
// written page (the old "Operations System" pages were unwritten placeholders) and the two offers are one click away.
export const NAV: (NavGroup | NavLink)[] = [
  {
    label: "What we build",
    items: [
      {
        lead: { href: "/how-we-work", label: "HOW WE WORK", note: "One way of working, from finding the real problem to keeping it running." },
        nested: [
          { href: "/fit-check", label: "AI + Automation Fit Check" },
          { href: "/case-studies/hot-and-cold", label: "A real build: Hot & Cold" },
        ],
      },
      {
        heading: "AI + AUTOMATION FOR",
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
    label: "Who it's for",
    width: "audience-dropdown",
    items: [
      {
        heading: "BY SIZE",
        links: [
          { href: "/how-we-work", label: "Small, mid-market and enterprise" },
        ],
      },
      {
        heading: "CONTRACTORS",
        links: [
          { href: "/mep-contractors", label: "Mechanical, electrical and plumbing" },
          { href: "/construction-contractors", label: "Self-performing trades" },
          { href: "/builders-and-general-contractors", label: "Builders and general contractors" },
          { href: "/servicetitan-alternative", label: "Compared with ServiceTitan" },
          { href: "/procore-alternative", label: "Compared with Procore" },
        ],
      },
    ],
  },
  { href: "/case-studies/hot-and-cold", label: "Our work" },
  {
    label: "Resources",
    width: "resource-dropdown",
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
  { href: "/about", label: "About" },
];

export const PHONE = "(301) 889-8546";
export const PHONE_HREF = "tel:+13018898546";
export const EMAIL = "hello@kortexconsulting.com";
