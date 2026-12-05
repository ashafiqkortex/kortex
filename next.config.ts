import type { NextConfig } from "next";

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

const nextConfig: NextConfig = {
  experimental: {
    // Put each page's CSS in a <style> tag in the HTML instead of separate
    // render-blocking stylesheet requests. On a slow phone connection the
    // stylesheet round trip was the largest remaining delay before first paint
    // (measured: strategy/2026-12-reposition/flow-theme/SPEED_BASELINE.md).
    inlineCss: true,
  },
  images: {
    // Blog hero art is authored in-house as trusted SVG.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return RENAMED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
