// Root layout for the older root pages (/, /about, /blog, ...). The /v1 site has its own
// root layout (app/v1/layout.tsx), so /v1 pages no longer download this section's Tailwind
// stylesheet or its Geist/Fraunces fonts. URLs are unchanged: (site) is a route group.
import "./globals.css";
import { geistSans, geistMono, fraunces } from "@/lib/fonts";
import { siteMetadata } from "@/lib/site-metadata";
import { GoogleTagQueue, GoogleTagLibrary } from "@/components/google-tag";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata = siteMetadata;

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <GoogleTagQueue />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <GoogleTagLibrary />
      </body>
    </html>
  );
}
