import Script from "next/script";

// Google tag, shared by both sections of the site (the older root pages and /v1), which
// have separate root layouts. The tiny queue goes inline in <head>, so the measurement ID
// is in the HTML and any event sent before the library arrives (page view, early clicks
// via lib/track.ts) waits in dataLayer. The 180 KB library itself loads when the browser
// is idle after page load (next/script lazyOnload), so it never competes with first paint.
export const GA_ID = "G-M04H6KFB8Q";

export function GoogleTagQueue() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
      }}
    />
  );
}

export function GoogleTagLibrary() {
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />;
}
