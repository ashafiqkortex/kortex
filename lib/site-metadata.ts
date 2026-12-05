import type { Metadata } from "next";

// Site-wide default metadata, shared by both root layouts (the older root pages and /v1).
// Pages override title, description and canonical with their own.
export const siteMetadata: Metadata = {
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
