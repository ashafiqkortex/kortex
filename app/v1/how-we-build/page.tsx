import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { CtaBand } from "@/components/v1/home-v2-links";
import "../home-v2.css";
import "../security/security.css";
import "./how-we-build.css";
import { KX2 } from "@/components/v1/kx2";

// How we build it (live-ready walk, coordinator decision 5 Dec 2026): the nine engineering ideas in the home
// hero, each in one plain sentence for the client, each pointing to the page where it already shows up.
// Claims rules: only what those pages already say. Earned autonomy is our METHOD (solutions/support), never a
// running client feature. No internal product names, no competitors, no absolutes.
export const metadata: Metadata = withShare({
  title: "How We Build It | AI + Automation | Kortex",
  description:
    "The engineering ideas behind every system we build, in plain words: what each one means for you, and where you can see it in our work. AI + Automation you own.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/how-we-build" },
});

type Idea = { id: string; name: string; plain: string; links: [string, string][] };

const IDEAS: Idea[] = [
  {
    id: "context", name: "Context optimization",
    plain: "The AI is handed the passages that answer the question, not whole folders, so each answer stays on the question and shows the source it came from.",
    links: [["/v1/solutions/knowledge", "Team knowledge"], ["/v1#proof", "529,396 passages searchable, each answer citing its source"]],
  },
  {
    id: "cost", name: "Cost optimization",
    plain: "AI cost is measured per day and per task, and routine work runs on cheaper models. On one system we built and run: $19.26 for 15,595 AI calls in a day.",
    links: [["/v1#proof", "What we measure on systems we run"]],
  },
  {
    id: "routing", name: "Multi-model routing",
    plain: "Each step goes to the model that fits it: a small model for routine work, a stronger one where judgment is needed, or an open model on hardware you control when documents must stay inside.",
    links: [["/v1/security", "Security, hosting and data"], ["/v1#proof", "Cheap models for routine work"]],
  },
  {
    id: "agents", name: "Agent design",
    plain: "An agent gets one defined job and the tools for that job. A person stays in charge, and plain automation is used wherever AI isn't needed.",
    links: [["/v1/ai-agents-for-business", "AI agents"]],
  },
  {
    id: "end-to-end", name: "End-to-end operations automation",
    plain: "We automate the whole path of a piece of work, not one step of it. At Hot & Cold, each job is typed once, from the ticket to the invoice.",
    links: [["/v1/case-studies/hot-and-cold", "Hot & Cold client story"], ["/v1/work/field-operations", "Field operations"]],
  },
  {
    id: "autonomy", name: "Earned autonomy",
    plain: "Our method for deciding how much a system does on its own. It starts by suggesting, and it is given more room one kind of work at a time, only after measured results and a named person's approval. Spending, deleting and permission changes stay behind a person.",
    links: [["/v1/solutions/support", "Customer support"], ["/v1/process", "Our process"]],
  },
  {
    id: "memory", name: "Company memory",
    plain: "Decisions are kept with who made them and why, so the reason is still there when people move on, and a newer proposal doesn't quietly override a ruling.",
    links: [["/v1/solutions/knowledge", "Team knowledge"]],
  },
  {
    id: "dry-run", name: "Dry run before it runs",
    plain: "Before a workflow writes anything, a dry run shows what it will read, what it is allowed to do and what it will cost.",
    links: [["/v1/solutions/support", "Customer support"], ["/v1/industries/contractors", "Contractors"], ["/v1/industries/sales", "Sales organizations"]],
  },
  {
    id: "access", name: "Role-based access",
    plain: "Access is set by role and checked by the server on each action, and the AI answers with the asker's own access, so joining a shared space never widens what a person may see.",
    links: [["/v1/security", "Security, hosting and data"], ["/v1/work/team-rooms", "Team rooms"]],
  },
];

export default function HowWeBuildPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow">How we build it</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>The engineering behind every system, in plain words.</h1>
        <p className="lede" style={{ maxWidth: "62ch" }}>
          Nine ideas shape every AI + Automation system we build. Here is what each one means for you, and where you can see
          it in our work.
        </p>
        <ol className="hb-list">
          {IDEAS.map((x, i) => (
            <li className="sc-card hb-item" id={x.id} key={x.id}>
              <p className="mono sc-k">{String(i + 1).padStart(2, "0")}</p>
              <h2>{x.name}</h2>
              <p className="hb-plain">{x.plain}</p>
              <p className="hb-see">
                <span className="mono">See it:</span>
                {x.links.map(([href, label]) => <Link key={href + label} href={href}>{label} →</Link>)}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">What this adds up to</p>
          <h2>A system you can check, afford and own.</h2>
          <p className="sub" style={{ maxWidth: "62ch" }}>
            Answers you can verify, AI cost you can see, risky steps behind a person, and code and data that are yours in
            writing. Our process shows how each piece is agreed and checked before it reaches your live data.
          </p>
          <div className="ctas" style={{ marginTop: 24 }}>
            <Link className="btn solid" href="/v1/process">Our process, step by step</Link>
            <Link className="btn" href="/v1/work">See our work</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
