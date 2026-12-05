import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { Arrow } from "@/components/v1/icons";
import { v1 } from "@/components/v1/paths";
import "./tools.css";
import { KXT } from "@/components/v1/kxt";

export const metadata: Metadata = withShare({
  title: "Free Calculators | AI + Automation | Kortex",
  description:
    "Free calculators for owners weighing software and AI + Automation decisions. Run your own numbers before you talk to anyone, including us.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/tools" },
});

export default function ToolsIndexPage() {
  return (
    <div className={KXT}>
      <section className="tools-hero">
        <div className="grid-overlay" />
        <p className="eyebrow"><span /> TOOLS</p>
        <h1>Run your own numbers first.</h1>
        <p className="tools-lede">
          Free, no signup, and the numbers stay in your browser unless you choose to send them to us. Built so you can size up a
          decision before you talk to anyone — including us.
        </p>
      </section>

      <section className="tools-body section-pad tools-index-grid">
        <Link className="tools-card" href={v1("/tools/rent-vs-own")}>
          <span className="tag">CALCULATOR</span>
          <h2>Rent vs own</h2>
          <p>
            What per-seat software costs over five years at your headcount, your price and your
            growth — and where a one-time build crosses it. The five-year number nobody puts on
            a pricing page.
          </p>
          <span className="tools-card-cta">Open the calculator <Arrow /></span>
        </Link>
        <Link className="tools-card" href="/v1/tools/missed-calls">
          <span className="tag">CALCULATOR</span>
          <h2>Missed calls</h2>
          <p>
            What the unanswered phone costs in a year, at your call volume and your job value —
            and the honest breakeven against any vendor&apos;s answering quote, including ours.
          </p>
          <span className="tools-card-cta">Open the calculator <Arrow /></span>
        </Link>
        <p className="tools-more">Want to know where AI + Automation fits before you run any
          numbers? <Link href="/v1/fit-check">Take the AI + Automation Fit Check</Link>. If
          there&apos;s a number you wish you could work out about your own business,{" "}
          <Link href={v1("/contact")}>tell us</Link>. The good ones come from owners.</p>
      </section>
    </div>
  );
}
