import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { FitCheck } from "./fit-check";
import "../home-v2.css";
import { KX2 } from "@/components/v1/kx2";

export const metadata: Metadata = withShare({
  title: "AI + Automation Fit Check | Kortex",
  description: "Pick your company size and answer eight questions. See where AI + Automation would help your business, and where it would not. No email needed.",
  alternates: { canonical: "https://kortexconsulting.com/fit-check" },
  robots: { index: false, follow: false },
});

export default function FitCheckPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">Free · about 2 minutes · no email</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>AI + Automation Fit Check</h1>
        <p className="lede">Pick your company size and, if you like, where you want help first. Then eight quick questions. Your answers stay on this page, and so does your result. We only count that a Fit Check was finished, never what you answered or who you are.</p>
        <FitCheck />
      </div>
    </div>
  );
}
