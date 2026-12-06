import { NextResponse, type NextRequest } from "next/server";

// Hosts (root move, 6 Dec 2026). kortexconsulting.com is the only address search engines may index.
//  - www.kortexconsulting.com -> 301 to https://kortexconsulting.com, path and query kept. Cloudflare's own
//    redirect rule does this today before the Worker; this is the same rule in code, so it holds if www is
//    ever routed to the Worker.
//  - Every other host (staging.kortexconsulting.com, *.workers.dev previews, localhost) is staging: each
//    response carries X-Robots-Tag: noindex, nofollow, and robots.txt there disallows everything.
// This is middleware.ts, not proxy.ts: Next 16's proxy runs on Node.js only, which OpenNext on Cloudflare
// does not support (it refuses Node middleware at build); the edge middleware convention still works.
const LIVE = "kortexconsulting.com";
const NOINDEX = "noindex, nofollow";

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase().replace(/:\d+$/, "");
  if (host === LIVE) return NextResponse.next();
  if (host === `www.${LIVE}`) {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${LIVE}`);
    return NextResponse.redirect(url, 301);
  }
  if (req.nextUrl.pathname === "/robots.txt") {
    return new NextResponse("User-Agent: *\nDisallow: /\n", {
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": NOINDEX, "cache-control": "no-store" },
    });
  }
  const res = NextResponse.next();
  res.headers.set("x-robots-tag", NOINDEX);
  return res;
}

export const config = {
  // Everything except Next's static files (Cloudflare serves those from assets before the Worker anyway).
  matcher: ["/((?!_next/static|_next/image).*)"],
};
