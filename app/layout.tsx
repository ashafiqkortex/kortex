import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { LegacySiteChrome } from "@/components/legacy-site-chrome";

const GA_ID = "G-M04H6KFB8Q";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  // Only the older root pages use Fraunces, and never above the fold; no /v1 page
  // uses it. Not preloaded, so it no longer costs every page two font downloads.
  preload: false,
});

export const metadata: Metadata = {
  title: "AI Consulting & Automation for Business | Kortex",
  description:
    "Kortex builds custom AI + Automation platforms around your business, for small companies through enterprise. Every answer shows its source, and the code and data are yours.",
  alternates: { canonical: "https://kortexconsulting.com" },
  openGraph: {
    title:
      "Kortex Consulting — Custom AI & Automation for Your Business",
    description:
      "AI that knows your business. Built into your environment. We build generative AI, AI agents, and custom AI solutions for SMBs through enterprises.",
    type: "website",
    siteName: "Kortex Consulting",
    url: "https://kortexconsulting.com",
    images: [
      {
        url: "https://kortexconsulting.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kortex Consulting — AI that knows your business. Built into your environment.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kortex Consulting — Custom AI & Automation for Your Business",
    description:
      "AI that knows your business. Built into your environment. Generative AI, AI agents, custom solutions — from SMB to enterprise.",
    images: ["https://kortexconsulting.com/opengraph-image"],
  },
  metadataBase: new URL("https://kortexconsulting.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        {/* Google tag. The tiny queue below is inline in <head> on every route, so
            the measurement ID is in the HTML and any event sent before the library
            arrives (page view, early clicks via lib/track.ts) waits in dataLayer.
            The 180 KB library itself loads when the browser is idle after page load
            (next/script lazyOnload), so it never competes with the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LegacySiteChrome>
          <Nav />
        </LegacySiteChrome>
        <main className="flex-1">{children}</main>
        <LegacySiteChrome>
          <Footer />
          <WhatsAppButton />
        </LegacySiteChrome>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
