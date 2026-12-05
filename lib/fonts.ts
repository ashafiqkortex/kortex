// Font definitions file (next/font docs: "Using a font definitions file"). Each family is
// created ONCE here and imported where it is used, because a second instance of the same
// family would collide (family names are not hashed in this Next version). A font is
// preloaded only on the routes whose layout or page imports it, so each section of the
// site downloads only its own fonts.
import { Geist, Geist_Mono, Fraunces } from "next/font/google";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  // Small labels only, never the largest text on a page; not preloaded so phones fetch
  // fewer bytes before the first paint (speed round 2). It starts when the CSS is read.
  preload: false,
});

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  // Only the older root pages use Fraunces, and never above the fold; no /v1 page
  // uses it. Not preloaded, so it no longer costs every page two font downloads.
  preload: false,
});
