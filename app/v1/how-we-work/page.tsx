import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import { Scenarios } from "./scenarios";
import { Flow, type FlowSpec } from "@/components/v1/flow/flow";
import "../home-v2.css";
import { KX2 } from "@/components/v1/kx2";

// "See how we work" (2 Dec 2026, Asim: replaces "No deck, no demo" on the contact page).
// One walk-through per company size. Only Hot & Cold is a named client result; the
// mid-market and enterprise walk-throughs are scenarios with sample data and say so.
// No video slot until real screen recordings exist (VIDEO_PLAN.md); the proof card sits beside the steps instead.
export const metadata: Metadata = withShare({
  title: "Three Sizes of Business | How We Work | Kortex",
  description:
    "How Kortex builds AI + Automation for a small business, a mid-market company and an enterprise: what we look at, what we build, and the proof at each step.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/how-we-work" },
});

// Flow theme: each walk-through's Decide / Build / Guard steps, drawn. Hot & Cold is a real client build and is
// labelled as such; the other two are scenarios with sample data.
const SMB: FlowSpec = {
  id: "hw-smb",
  tag: "Workflow diagram · Hot & Cold build",
  inLabel: "A ticket from the field",
  inputs: [["a phone ticket", "phone"], "spoken notes", "photos"],
  auto: ["Sets the wage class as hours go in", "Keeps original values through each change"],
  ai: ["Turns spoken notes and photos into clean entries"],
  check: { by: "the office", cap: "The office reviews each ticket before it becomes an invoice" },
  ready: { pill: "approved", out: "The invoice goes to QuickBooks", gain: "From the reviewed ticket, without re-typing." },
};
const MID: FlowSpec = {
  id: "hw-mid",
  tag: "Workflow diagram · sample data",
  inLabel: "Three systems, one set of facts",
  inputs: [["buyers' emails", "mail"], ["contracts", "doc"], "receivables and projects"],
  auto: ["Joins the systems", "Opens each figure on its source document", "Shows each role only its own view"],
  ai: ["Reads the emails and contracts", "Drafts what it would post"],
  check: { by: "a person", cap: "Anything posted to the books waits for a person" },
  ready: { pill: "approved", out: "One set of facts for finance, sales and operations" },
  held: { pill: "to a person", out: "Anything that touches money or customers." },
};
const ENT: FlowSpec = {
  id: "hw-ent",
  tag: "Workflow diagram · sample data",
  inLabel: "Many brands",
  inputs: ["brand content", "guest questions", "each brand's look"],
  auto: ["Publishes from one shared set of building blocks", "Rolls out in batches"],
  ai: ["Drafts content and guest answers in each language, from approved content"],
  check: { by: "the brand team", cap: "New AI-written content is approved before it goes live; each batch is measured before the next" },
  ready: { pill: "next batch", out: "Brand teams keep their own look", gain: "Changes made once, not hundreds of times." },
  held: { pill: "rolled back", out: "Per property, in minutes." },
};

export default function HowWeWorkPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">How we work</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>One way of working. Three sizes of business.</h1>
        <p className="lede">Pick the one closest to yours. Each walk-through shows what we look at, what we build, and the proof you get at every step.</p>
        <Scenarios flows={{ smb: <Flow spec={SMB} />, mid: <Flow spec={MID} />, ent: <Flow spec={ENT} /> }} />
      </div>
      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">The same seven steps, every time</p>
          <p className="sub" style={{ maxWidth: "62ch" }}>How we make sure it solves the right problem, is worth what it costs, and keeps working: <Link href="/v1/process" style={{ color: "var(--teal)", fontWeight: 600 }}>see Our process, step by step →</Link></p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
            <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
