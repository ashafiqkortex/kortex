// OpenNext for Cloudflare. The site's pages are built ahead of time, so they are served from the
// prebuilt copies in Workers static assets instead of being re-rendered on every visit.
// Why (4 Dec 2026): with no cache set, every visit re-rendered the page and some visits hit
// Cloudflare's per-request limit (error 1102 "Worker exceeded resource limits", plus 500s) on
// both the live site and the preview under a one-page-at-a-time crawl.
// Read-only cache: no revalidation; a new deploy is what changes a page.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	// Answer prebuilt pages before the Next.js server is loaded: far less work per visit.
	enableCacheInterception: true,
});
