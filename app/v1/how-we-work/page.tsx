import type { Metadata } from "next";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import { Journey } from "@/components/v1/journey";
import { Scenarios } from "./scenarios";
import "../home-v2.css";

// "See how we work" (2 Dec 2026, Asim: replaces "No deck, no demo" on the contact page).
// One walk-through per company size. Only Hot & Cold is a named client result; the
// mid-market and enterprise walk-throughs are scenarios with sample data and say so.
// Video slots wait for Asim's screen recordings (strategy/2026-12-reposition/VIDEO_PLAN.md).
export const metadata: Metadata = {
  title: "How we work | Kortex",
  description:
    "How Kortex builds AI + Automation platforms for a small business, a mid-market company and an enterprise: what we look at, what we build, and the proof you get at each step.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/how-we-work" },
};

export default function HowWeWorkPage() {
  return (
    <div className="kx2 kxv1">
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">How we work</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>One way of working. Three sizes of business.</h1>
        <p className="lede">Pick the one closest to yours. Each walk-through shows what we look at, what we build, and the proof you get at every step.</p>
        <Scenarios />
      </div>
      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">The same seven steps, every time</p>
          <h2>How we make sure it solves the right problem, is worth what it costs, and keeps working.</h2>
          <Journey />
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href={HOME.book}>Book a Straight Talk call</Link>
            <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
