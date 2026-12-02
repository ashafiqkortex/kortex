import type { Metadata } from "next";
import { FitCheck } from "./fit-check";
import "../home-v2.css";

export const metadata: Metadata = {
  title: "AI Fit Check | Kortex",
  description: "Six questions, two minutes. See which parts of your business need AI, which need plain software, and which to leave alone. No email needed.",
  alternates: { canonical: "https://kortexconsulting.com/fit-check" },
  robots: { index: false, follow: false },
};

export default function FitCheckPage() {
  return (
    <div className="kx2 kxv1">
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">Free · 2 minutes · no email</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>AI Fit Check</h1>
        <p className="lede">Six questions about how work moves through your business. Your result shows on this page.</p>
        <FitCheck />
      </div>
    </div>
  );
}
