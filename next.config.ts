import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Site chat switch (owner decision, 5 Dec 2026): one place, CHAT_ENABLED in wrangler.jsonc "vars". Read here at
// build so that, when it is "off", the pages carry no chat code at all (resolveAlias below); the Worker reads
// the same var at run time and answers nothing unless it is "on" and the API key is set (app/api/chat/route.ts).
const CHAT_SWITCH = /^\s*"CHAT_ENABLED"\s*:\s*"on"/m.test(readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8")) ? "on" : "off";

// Root move (owner decision, 6 Dec 2026): the site that lived under /v1 is the site at the root, and the old
// root site is retired. Every address that ever existed answers with ONE permanent redirect to a live page
// (never a 404, never two hops). The full map, with reasons, is strategy/2026-12-reposition/live-ready/ROOT_MOVE.md.
const WORK_MERGED: [string, string][] = [
  ["deal-truth", "revenue"],
  ["finance-approvals", "finance"],
  ["legal-case-vault", "legal"],
  ["team-rooms", "knowledge"],
  ["support-loop", "support"],
  ["field-operations", "operations"],
];
const MOVED: [string, string][] = [
  // Owner rule (3 Dec 2026): the site never names a competitor. Pages and posts whose paths carried a vendor's
  // name were renamed; these old paths are the only place those names may remain.
  ["/servicetitan-alternative", "/custom-field-service-software"],
  ["/procore-alternative", "/custom-construction-software"],
  ["/v1/servicetitan-alternative", "/custom-field-service-software"],
  ["/v1/procore-alternative", "/custom-construction-software"],
  ["/blog/servicetitan-true-cost", "/blog/true-cost-of-field-service-software"],
  ["/v1/blog/servicetitan-true-cost", "/blog/true-cost-of-field-service-software"],
  ["/blog/servicetitan-true-cost.png", "/blog/true-cost-of-field-service-software.png"],
  ["/blog/servicetitan-true-cost.svg", "/blog/true-cost-of-field-service-software.svg"],
  // Retired placeholder pages ("soon") go to the closest written page.
  ["/operations-system", "/solutions/operations"],
  ["/v1/soon/operations-system", "/solutions/operations"],
  ["/operations-system/what-it-costs", "/process"],
  ["/v1/soon/operations-system/what-it-costs", "/process"],
  ["/field-service-software-quickbooks", "/custom-field-service-software"],
  ["/v1/soon/field-service-software-quickbooks", "/custom-field-service-software"],
  ["/v1/soon/:path*", "/"],
  // Old root-site pages with no page of the same address on the new site: the closest page.
  ["/services", "/solutions"],
  ["/ai-consulting", "/how-we-work"],
  ["/ai-receptionist/after-hours", "/ai-receptionist"],
  ["/ai-receptionist/small-business", "/ai-receptionist"],
  ["/case-studies", "/work"],
  ["/case-studies/hvac", "/case-studies/hot-and-cold"],
  ["/case-studies/truth-layer", "/work"],
  ["/case-studies/sales-intelligence", "/solutions/revenue#built"],
  ["/v2", "/"],
  // One page per problem (owner decision, 6 Dec 2026): each "Our work" system page merged into its "What we
  // solve" page, under the #built section. Old and /v1 addresses go there in one hop.
  ...WORK_MERGED.flatMap(([slug, area]): [string, string][] => [
    [`/work/${slug}`, `/solutions/${area}#built`],
    [`/v1/work/${slug}`, `/solutions/${area}#built`],
  ]),
  // Everything that lived under /v1 now lives at the same address without it. Kept last: the specific
  // /v1 entries above win, so they still take one hop.
  ["/v1", "/"],
  ["/v1/:path*", "/:path*"],
];

const nextConfig: NextConfig = {
  // Off: the launcher import resolves to an empty stand-in, so no chat JS or CSS is bundled into the pages.
  ...(CHAT_SWITCH === "on" ? {} : { turbopack: { resolveAlias: { "@/components/v1/chat-launcher": "./components/v1/chat-off.tsx" } } }),
  images: {
    // Blog hero art is authored in-house as trusted SVG.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
