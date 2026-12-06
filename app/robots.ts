import type { MetadataRoute } from "next";

const SITE = "https://kortexconsulting.com";

// Search indexing is on for kortexconsulting.com (root move, 6 Dec 2026; strategy/2026-12-reposition/live-ready/INDEXING.md).
// Staging hosts never reach this file: middleware.ts answers robots.txt there with "Disallow: /".
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/share-image"] }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
