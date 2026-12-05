import type { Metadata } from "next";

// Link previews for every /v1 page (live-ready walk B1, 5 Dec 2026). Each page keeps writing its own
// title, description and canonical; withShare() turns those into the page's own openGraph and twitter
// tags, so LinkedIn, Meta and X show that page, not the home page.
//
// PUBLIC_PREFIX is the one switch for launch: while the new site lives under /v1, shared links and
// preview URLs carry /v1. When /v1 moves to the root, set it to "" (see live-ready/INDEXING.md).
export const SITE = "https://kortexconsulting.com";
export const PUBLIC_PREFIX = "/v1";

const KICKERS: [string, string][] = [
  ["/solutions", "What we solve"], ["/industries", "Industries"], ["/work", "Our work"],
  ["/case-studies", "Client story"], ["/blog", "Field notes"], ["/tools", "Free tools"], ["/fit-check", "Free tools"],
  ["/how-we-build", "How we build it"], ["/process", "How we work"], ["/how-we-work", "How we work"],
  ["/security", "How we work"],
];

/** The public path of a page, from its canonical ("https://kortexconsulting.com/solutions" -> "/solutions"). */
function pathOf(meta: Metadata): string {
  const c = meta.alternates?.canonical;
  const raw = typeof c === "string" ? c : c instanceof URL ? c.toString() : (c as { url?: string } | undefined)?.url ?? "";
  const p = raw.replace(SITE, "") || "/";
  return p.startsWith("/") ? p : "/";
}

export function shareImage(path: string): string {
  const k = KICKERS.find(([pre]) => path === pre || path.startsWith(pre + "/"))?.[1];
  return `${SITE}${PUBLIC_PREFIX}/share-image${k ? `?k=${encodeURIComponent(k)}` : ""}`;
}

export function withShare(meta: Metadata): Metadata {
  const title = typeof meta.title === "string" ? meta.title : "Kortex";
  const description = meta.description ?? undefined;
  const path = pathOf(meta);
  const url = `${SITE}${PUBLIC_PREFIX}${path === "/" ? "" : path}`;
  const image = { url: shareImage(path), width: 1200, height: 630, alt: "Kortex: AI + Automation that knows your business. Built as a platform you own." };
  return {
    ...meta,
    openGraph: { type: "website", siteName: "Kortex", locale: "en_US", title, description, url, images: [image], ...(meta.openGraph ?? {}) },
    twitter: { card: "summary_large_image", title, description, images: [image.url], ...(meta.twitter ?? {}) },
  };
}
