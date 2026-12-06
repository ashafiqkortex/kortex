# Root move: the /v1 site becomes the site (6 Dec 2026)

Owner decision, 6 Dec 2026: the site that lived under `/v1` is THE site at https://kortexconsulting.com, with no
`/v1` in any address. The old root site retires. The preview (https://feat-v2-kortex.ashafiq.workers.dev, branch
`feat/v2`) is staging. Search indexing is switched on for kortexconsulting.com in the same change (INDEXING.md).

## Scope, as done

1. **Routes.** Every page under `app/v1/**` moved to `app/**` (git history kept as renames). `app/v1/layout.tsx`
   is now the root layout `app/layout.tsx` (fonts, header, footer, WhatsApp, chat launcher, click tracker,
   Google tag). The branded 404 (`app/not-found.tsx` + `app/[...missing]`) is the root 404, still `noindex`.
   - Retired: all of `app/(site)/**` (pages, its layout and `globals.css`), the old cream link-preview image
     `app/opengraph-image.tsx`, and the components only those pages used (old nav, footer, WhatsApp button,
     contact form, FAQ, page header, section header, case-study chat, home sections and diagnostic),
     `lib/services.ts`, `lib/case-studies.ts`.
   - Kept on purpose although nothing renders them: `components/v1/home-page.tsx`, `app/home.css` and
     `lib/v1-services.ts` (the previous contractor home, "kept restorable until 1 Jan 2027" by an earlier
     decision), `components/logo.tsx` and `components/home/hero-brain-v2.tsx` (+ `components/ui/*`, `lib/fonts.ts`)
     because CLAUDE.md §13 names them as brand references. Candidates for removal on 1 Jan 2027.
   - API: `/api/contact`, `/api/chat`, `/api/health` stay. `/api/diagnostic` and `/api/case-chat` were removed:
     their only callers were the old home diagnostic and the old case-study chat. The privacy notice no longer
     mentions them (row and "updated" date changed to 6 Dec 2026).
2. **Links.** `v1()` in `components/v1/paths.ts` is gone; every link is its plain root path. `BUILT` stays as the
   route list. Done across nav, footer, pages, 404, chat panel, chat rules prompt and guard (`/contact`,
   `/fit-check`), the chat knowledge pack (rebuilt by `scripts/build-chat-knowledge.mjs`), `lib/v1-share.ts`
   (`PUBLIC_PREFIX` removed: `og:url` and the preview image are root addresses), the manifest (`start_url: "/"`),
   unit and red-team scripts. Blog bodies (`lib/blog.ts`) already used root paths. Contact emails carry no page
   addresses. Internal `<a href>` page links that were wrapped in `v1()` became `<Link>` (Next lint rule).
   - `lib/chat-links.ts` now links only paths in an allowlist (`BUILT`, passed in by the chat panel); any other
     path, old `/v1/...` included, stays plain text. Unit tests: `scripts/chat-guard-unit.mjs`.
   - `scripts/check-v1-routes.mjs` → `scripts/check-routes.mjs` (in `prebuild`): every page under `app/` must be
     in `BUILT`, and every `BUILT` entry must be a page.
   - `scripts/check-links.mjs` crawls from `/` and fails on any internal link that is not a direct 200
     (404, error, or a redirect, which is how a leftover `/v1` link would show).
   - One shared blog category slug helper (`categorySlug` in `lib/blog.ts`) replaces three copies.
3. **Redirects** (`next.config.ts`, all permanent 308, one hop each). See the map below.
4. **Hosts** (`middleware.ts`). Not `proxy.ts`: Next 16's proxy runs only on Node.js and OpenNext on Cloudflare
   refuses Node middleware at build; the edge `middleware.ts` convention is still supported.
   - `www.kortexconsulting.com` → 301 `https://kortexconsulting.com` + path + query. Cloudflare already does
     this before the Worker (checked 6 Dec: `www/v1/contact?a=1` → `kortexconsulting.com/v1/contact?a=1`);
     the middleware rule holds if www is ever routed to the Worker.
   - Any other host than `kortexconsulting.com` (staging., *.workers.dev previews, localhost) gets
     `X-Robots-Tag: noindex, nofollow` on every response, and its `robots.txt` is `Disallow: /`. Measured on the
     preview and staging: Cloudflare itself sets `x-robots-tag: noindex` on those hosts and it replaces the
     middleware value, so they show `noindex` (still out of search). kortexconsulting.com shows no such header.
5. **Indexing on** for kortexconsulting.com: page-level `noindex` removed everywhere except the 404; the share
   image route sends `X-Robots-Tag: noindex`; `robots.txt` allows all except `/api/` (the share image stays crawlable for LinkedIn and X previews), and points
   to `https://kortexconsulting.com/sitemap.xml`; the sitemap is generated from `BUILT` + blog posts + blog
   categories, canonical root URLs only. Every fixed page's canonical was checked to equal its own route.
6. **Guards kept.** `check-client-approvals` passes; the `CHAT_ENABLED` switch (next.config.ts alias + route) is
   untouched; no product or competitor names added (the vendor names exist only as old redirect sources);
   no `public/assets/*.png` used.

## Redirect map (old → new)

| Old address | New address | Why |
|---|---|---|
| `/v1` | `/` | moved |
| `/v1/:path*` | `/:path*` | moved (every former /v1 page and blog post) |
| `/v1/servicetitan-alternative`, `/servicetitan-alternative` | `/custom-field-service-software` | renamed (no competitor names) |
| `/v1/procore-alternative`, `/procore-alternative` | `/custom-construction-software` | renamed |
| `/blog/servicetitan-true-cost`, `/v1/blog/servicetitan-true-cost` | `/blog/true-cost-of-field-service-software` | renamed |
| `/blog/servicetitan-true-cost.png` / `.svg` | `/blog/true-cost-of-field-service-software.png` / `.svg` | renamed images |
| `/operations-system`, `/v1/soon/operations-system` | `/solutions/operations` | retired placeholder |
| `/operations-system/what-it-costs`, `/v1/soon/operations-system/what-it-costs` | `/process` | retired placeholder |
| `/field-service-software-quickbooks`, `/v1/soon/field-service-software-quickbooks` | `/custom-field-service-software` | retired placeholder |
| `/v1/soon/:path*` | `/` | retired placeholders |
| `/services` (old site) | `/solutions` | closest: what we build |
| `/ai-consulting` (old site) | `/how-we-work` | closest: how an engagement runs by company size |
| `/ai-receptionist/after-hours`, `/ai-receptionist/small-business` (old site) | `/ai-receptionist` | parent page |
| `/case-studies` (old site) | `/work` | our work overview |
| `/case-studies/hvac` (old site) | `/case-studies/hot-and-cold` | same client story |
| `/case-studies/truth-layer` (old site) | `/work` | no page of its own on the new site |
| `/case-studies/sales-intelligence` (old site) | `/work/deal-truth` | same subject (deal health) |
| `/v2` (old preview) | `/` | the approved home |

Old root pages that keep their address (the new site has a page there): `/`, `/about`, `/ai-agent-development`,
`/ai-agents-for-business`, `/ai-consultant-washington-dc`, `/ai-customer-service`, `/ai-employee`,
`/ai-receptionist`, `/ai-sdr`, `/best-answering-service`, `/blog`, `/blog/<slug>` (same posts), `/contact`,
`/tools`. Removed: the temporary `LEGAL` (privacy/terms) and `TWINS` 307s; `/privacy` and `/terms` are real pages.

## Verification

Recorded in the hand-off report of 6 Dec 2026 (shas, counts, screenshots, Lighthouse). Re-run on any host:
`bash <scratchpad>/rootmove/smoke_root.sh <base>` (root routes 200, old URLs one-hop redirect to 200, 404, robots
and noindex header), `node scripts/check-links.mjs <base>`.
