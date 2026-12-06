import type { MetadataRoute } from "next";
import { POSTS, categorySlug } from "@/lib/blog";
import { BUILT } from "@/components/v1/paths";
import { SITE } from "@/lib/v1-share";

// Built from the route list (components/v1/paths.ts, checked against app/ at build by scripts/check-routes.mjs)
// plus the blog posts and categories, so every page the site has is listed at its canonical root address.
const TOP = new Set(["/", "/solutions", "/industries", "/work", "/contact", "/fit-check", "/process"]);


export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [...BUILT].map((p) => ({
    url: p === "/" ? SITE : `${SITE}${p}`,
    lastModified: now,
    changeFrequency: p === "/" || p === "/blog" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : TOP.has(p) ? 0.9 : 0.7,
  }));
  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const categories: MetadataRoute.Sitemap = [...new Set(POSTS.map((p) => p.category))].map((c) => ({
    url: `${SITE}/blog/category/${categorySlug(c)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  return [...pages, ...posts, ...categories];
}
