import type { Metadata } from "next";
import KortexHomeV2 from "@/components/v1/home-v2";
import "./home-v2.css";

// Home page, reposition of 2 Dec 2026 (design approved by Asim on the /v2 preview).
// The previous contractor home (components/v1/home-page.tsx + home.css) is no longer
// rendered; kept restorable until 1 Jan 2027, then removed if nothing uses it.
// Still out of the index while /v1 is a preview — robots.ts disallows it too.
export const metadata: Metadata = {
  title: "Kortex | AI where it pays, plain software where it doesn't",
  description:
    "Most of your business doesn't need AI. The part that does needs it built right. Kortex decides what AI may do, what software must check and what stays your call, then builds it into the tools you use.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com" },
};

export default function V1HomePage() {
  return <KortexHomeV2 />;
}
