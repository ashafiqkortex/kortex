import type { MetadataRoute } from "next";

const SITE = "https://kortexconsulting.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /v1 is the new site, held out of search until launch (strategy/2026-12-reposition/live-ready/INDEXING.md).
        disallow: ["/v1", "/v2", "/api/"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
