import type { MetadataRoute } from "next";

const SITE = "https://kortexconsulting.com";

// Search indexing is on for kortexconsulting.com (root move, 6 Dec 2026; strategy/2026-12-reposition/live-ready/INDEXING.md).
// Staging hosts never reach this file: middleware.ts answers robots.txt there with "Disallow: /".
// /share-image stays crawlable (LinkedIn and X obey robots.txt when fetching a link preview); its own
// X-Robots-Tag: noindex keeps it out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
