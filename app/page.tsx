import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import KortexHomeV2 from "@/components/v1/home-v2";
import "./home-v2.css";

// Home page, reposition of 2 Dec 2026 (design approved by Asim on the /v2 preview).
// The previous contractor home (components/v1/home-page.tsx + home.css) is no longer
// rendered; kept restorable until 1 Jan 2027, then removed if nothing uses it.
export const metadata: Metadata = withShare({
  title: "Kortex | Custom AI + Automation Platforms You Own",
  description:
    "Custom AI + Automation platforms built around your documents, systems and teams. Answers show the source they came from, risky steps wait for you, and you own it.",
  alternates: { canonical: "https://kortexconsulting.com" },
});

export default function V1HomePage() {
  return <KortexHomeV2 />;
}
