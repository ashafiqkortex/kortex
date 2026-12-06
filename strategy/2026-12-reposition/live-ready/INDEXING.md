# Search indexing: one launch switch

**Status 6 Dec 2026: DONE in the root-move change (ROOT_MOVE.md).** Steps 1 to 5 below shipped together on
`feat/v2`; step 6 runs after the coordinator pushes it live. Staging hosts stay out of search by `middleware.ts`
(`X-Robots-Tag: noindex, nofollow` and a disallow-all robots.txt on every host but kortexconsulting.com).
The text below is the plan as it was written on 5 Dec.

Prepared 5 Dec 2026 (live-ready walk S9). **Indexing is OFF and stays off until the owner says launch.**
This file lists every place that holds the new site out of search, and what flips at launch, so it is
done in one deploy and never half-done.

## Where the site is held out of search today

| Where | What it does today | File |
|---|---|---|
| Every /v1 page's metadata | `robots: { index: false, follow: false }` (including privacy and terms since 5 Dec) | `app/v1/**/page.tsx` |
| /v1 default and 404 | same, through the layout and `app/v1/not-found.tsx` | `app/v1/layout.tsx`, `app/v1/not-found.tsx` |
| robots.txt | `Disallow: /v1` (comment: held out of search until launch) | `app/robots.ts` |
| Canonicals | each /v1 page names its future root address (`https://kortexconsulting.com/<path>`), most of which do not exist yet | `alternates.canonical` in each page |
| Link previews | `og:url` and the preview image carry `/v1` while the site lives there | `lib/v1-share.ts` (`PUBLIC_PREFIX = "/v1"`) |
| Sitemap | lists only the old root pages | `app/sitemap.ts` |
| Typed root addresses | 307 to their /v1 twin (temporary) | `next.config.ts` (`TWINS`, `LEGAL`, `RETIRED`) |

## The launch deploy (all in one commit, never piecemeal)

1. **Serve /v1 at the root.** Move `app/v1/*` to the root (retiring `app/(site)`), or rewrite `/:path*` to
   `/v1/:path*`. Old root pages with no new twin (`/services`, `/ai-consulting`, `/case-studies`,
   `/case-studies/*`, `/ai-receptionist/after-hours`, `/ai-receptionist/small-business`, `/v2`) get **301s**
   to the closest new page.
2. **301 every `/v1/*` to `/*`**, and turn the temporary 307s in `next.config.ts` (`TWINS`, `LEGAL`) into the
   reverse permanent redirects.
3. **Set `PUBLIC_PREFIX = ""`** in `lib/v1-share.ts`, so previews and `og:url` use the root addresses.
4. **Generate the sitemap from the route list** (`BUILT` in `components/v1/paths.ts`, plus blog posts).
5. **Remove `noindex` and the robots `Disallow: /v1` together.** Remove `robots: { index: false, follow: false }`
   from every page (one search-and-replace), and drop `/v1` from `disallow` in `app/robots.ts`.
6. **After the deploy:** run `node scripts/check-links.mjs https://kortexconsulting.com` (0 bad), check that
   every canonical answers 200, submit the sitemap in Google Search Console, and check two pages in the
   LinkedIn Post Inspector and the Meta Sharing Debugger.

⛔ **Never lift `noindex` while canonicals point at addresses that return 404.** Steps 1 to 5 go in the same
deploy for that reason.
