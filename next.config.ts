import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BUILT } from "./components/v1/paths";

// Site chat switch (owner decision, 5 Dec 2026): one place, CHAT_ENABLED in wrangler.jsonc "vars". Read here at
// build so that, when it is "off", the /v1 pages carry no chat code at all (resolveAlias below); the Worker reads
// the same var at run time and answers nothing unless it is "on" and the API key is set (app/api/chat/route.ts).
const CHAT_SWITCH = /^\s*"CHAT_ENABLED"\s*:\s*"on"/m.test(readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8")) ? "on" : "off";

// Owner rule (3 Dec 2026): the site never names a competitor. Pages and posts
// whose paths carried a vendor's name were renamed; these permanent (308)
// redirects keep old links and search results working. The old paths below
// are the only place those names may remain.
const RENAMED: [string, string][] = [
  ["/v1/servicetitan-alternative", "/v1/custom-field-service-software"],
  ["/v1/procore-alternative", "/v1/custom-construction-software"],
  // The old pages' canonicals pointed at the root paths; send them to the
  // live /v1 pages until the redesign moves to the root.
  ["/servicetitan-alternative", "/v1/custom-field-service-software"],
  ["/procore-alternative", "/v1/custom-construction-software"],
  ["/blog/servicetitan-true-cost", "/blog/true-cost-of-field-service-software"],
  ["/v1/blog/servicetitan-true-cost", "/v1/blog/true-cost-of-field-service-software"],
  ["/blog/servicetitan-true-cost.png", "/blog/true-cost-of-field-service-software.png"],
  ["/blog/servicetitan-true-cost.svg", "/blog/true-cost-of-field-service-software.svg"],
];

// Root addresses that still have an old-site page (app/(site)); everything else in BUILT redirects to /v1.
const OLD_SITE = new Set(["/about", "/ai-agent-development", "/ai-agents-for-business", "/ai-consultant-washington-dc",
  "/ai-customer-service", "/ai-employee", "/ai-receptionist", "/ai-sdr", "/best-answering-service", "/blog", "/contact", "/tools"]);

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
    // Privacy and terms live under /v1 until the redesign moves to the root; temporary so the root can take over later.
    const LEGAL = [["/privacy", "/v1/privacy"], ["/terms", "/v1/terms"]].map(([source, destination]) => ({ source, destination, permanent: false }));
    // Live-ready walk S1/X1 (5 Dec 2026): while /v1 is the live design, a typed or bookmarked root address
    // for a page that only exists under /v1 goes to its /v1 twin (temporary, so the root can take over at
    // launch). Root addresses that still have an old-site page are left alone. The retired placeholder
    // pages go to the closest written page.
    const TWINS = [...BUILT].filter((p) => p !== "/" && !OLD_SITE.has(p) && p !== "/privacy" && p !== "/terms")
      .map((p) => ({ source: p, destination: `/v1${p}`, permanent: false }));
    const RETIRED = [
      ["/operations-system", "/v1/solutions/operations"], ["/v1/soon/operations-system", "/v1/solutions/operations"],
      ["/operations-system/what-it-costs", "/v1/process"], ["/v1/soon/operations-system/what-it-costs", "/v1/process"],
      ["/field-service-software-quickbooks", "/v1/custom-field-service-software"], ["/v1/soon/field-service-software-quickbooks", "/v1/custom-field-service-software"],
      ["/v1/soon/:path*", "/v1"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }));
    return [...RENAMED.map(([source, destination]) => ({ source, destination, permanent: true })), ...LEGAL, ...TWINS, ...RETIRED];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
