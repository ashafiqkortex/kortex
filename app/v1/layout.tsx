// Root layout for the /v1 site (the Field Industrial shell). It is a root layout of its own
// (the older root pages have theirs in app/(site)/layout.tsx), so /v1 pages load only their own
// CSS and fonts: base.css (the small reset the design system was written against, in place of
// the older site's whole Tailwind sheet), then the design system; page styles are imported by
// each page. Geist is attached by the newer-style pages themselves (components/v1/kx2.ts).
import { Oswald, Barlow, IBM_Plex_Mono } from "next/font/google";
import "./base.css";
import "./design-system.css";
import { siteMetadata } from "@/lib/site-metadata";
import { withShare, SITE } from "@/lib/v1-share";
import { GoogleTagQueue, GoogleTagLibrary } from "@/components/google-tag";
import { SiteHeader } from "@/components/v1/site-header";
import { SiteFooter } from "@/components/v1/site-footer";
import { WhatsAppButton } from "@/components/v1/whatsapp-button";
import { ChatLauncher } from "@/components/v1/chat-launcher";
import { ClickTracker } from "@/components/v1/click-tracker";

// The /v1 default: the shared site title and description, with the new-brand link preview. Pages
// override all of it with their own (withShare in each page).
const { openGraph: _og, twitter: _tw, ...base } = siteMetadata;
void _og; void _tw;
export const metadata = withShare({ ...base, alternates: { canonical: SITE }, manifest: "/manifest.webmanifest" });

// Field Industrial type, self-hosted at build time by next/font (no request to Google at
// view time, no render-blocking stylesheet). Same families and weights the Google Fonts
// stylesheet used to load, so the look is unchanged. The CSS reaches them through
// --kx-oswald / --kx-barlow / --kx-plex, declared on .kx10 below.
// Only Oswald (the headings, one file) is preloaded. Barlow and Plex start as soon as the
// stylesheet is read; until then the size-matched fallback holds the layout still. Preloading
// all of them made every phone download ~100 KB of fonts before the first paint.
const oswald = Oswald({ weight: ["500", "600"], subsets: ["latin"], display: "swap", variable: "--kx-oswald" });
const barlow = Barlow({ weight: ["400", "500", "600"], subsets: ["latin"], display: "swap", variable: "--kx-barlow", preload: false });
const plex = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--kx-plex", preload: false });

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <GoogleTagQueue />
      </head>
      <body>
        <div className={`kx10 ${oswald.variable} ${barlow.variable} ${plex.variable}`}>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <WhatsAppButton />
          {/* Chat switch: CHAT_ENABLED in wrangler.jsonc, read at build (next.config.ts). Off: no chat code on the page. */}
          {process.env.CHAT_SWITCH === "on" ? <ChatLauncher /> : null}
          <ClickTracker />
        </div>
        <GoogleTagLibrary />
      </body>
    </html>
  );
}
