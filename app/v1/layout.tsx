// The Field Industrial shell. Design system loads here so every /v1 page
// inherits it; page-specific styles are imported by the page itself.
import { Oswald, Barlow, IBM_Plex_Mono } from "next/font/google";
import "./design-system.css";
import { SiteHeader } from "@/components/v1/site-header";
import { SiteFooter } from "@/components/v1/site-footer";
import { WhatsAppButton } from "@/components/v1/whatsapp-button";
import { ClickTracker } from "@/components/v1/click-tracker";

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
    <div className={`kx10 ${oswald.variable} ${barlow.variable} ${plex.variable}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter />
      <WhatsAppButton />
      <ClickTracker />
    </div>
  );
}
