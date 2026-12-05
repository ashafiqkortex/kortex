import Link from "next/link";
import type { ReactNode } from "react";
import { HOME } from "@/components/v1/home-v2-links";
import { OWN_SOFTWARE_LABEL } from "@/components/v1/labels";
import { Flow, type FlowSpec } from "@/components/v1/flow/flow";
import { KX2 } from "@/components/v1/kx2";
import { RealScreen, type ScreenSpec } from "@/components/v1/real-screen";

// Shared layout for the /v1/industries/* pages (site v3, 3 Dec 2026). Each page supplies its own
// words as data; the claims rules for each industry stay in that page's comment.

const BUILT_TESTED_LABEL = OWN_SOFTWARE_LABEL;

export type IndustryPageProps = {
  /** Eyebrow label after "Industries ·". */
  industry: string;
  title: string;
  lede: string;
  /** Who the pains come from: "What we hear from {audience}". */
  audience: string;
  pains: [string, string][];
  /** Optional forum quotes under the pains (VERIFIED only); the curly quotes are added here. */
  quotes?: { text: string; cite: string }[];
  /** What the reader calls their organization: business, firm or practice. */
  unit: string;
  areas: [string, string, string, string][];
  workTitle: string;
  /** label defaults to BUILT_TESTED_LABEL; client marks client work. */
  work: { href: string; title: string; text: string; label?: string; client?: boolean }[];
  scenariosTitle: string;
  scenarios: { t: string; who: string; steps: string[]; res: string }[];
  /** Text after "What we can build for you:". */
  build: string;
  /** The first scenario drawn as a flow (Data flow theme), in the scenario's own words. */
  flow?: FlowSpec;
  /** Optional trade pages (contractors). */
  trades?: [string, string][];
  /** Optional page-specific section(s), shown after the work (e.g. hosting and records for public sector). */
  extra?: ReactNode;
  /** One real screen from a system we built, under the hero (live-ready walk B.5). */
  screen?: ScreenSpec;
};

export function IndustryPage({ industry, title, lede, audience, pains, quotes, unit, areas, workTitle, work, scenariosTitle, scenarios, build, trades, flow, extra, screen }: IndustryPageProps) {
  return (
    <div className={KX2}>
      <div className="wrap sec ind-top">
        <p className="kx-eyebrow">Industries · {industry}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        <div className="ctas">
          <Link className="btn solid" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
          <Link className="btn" href={HOME.book}>Request a Straight Talk call</Link>
        </div>
        {screen && <div className="rs-band"><RealScreen {...screen} /></div>}
      </div>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kx-eyebrow">What we hear from {audience}</p>
          <h2>Which of these is costing you the most?</h2>
          <div className="ind-pains">
            {pains.map(([h, p]) => (
              <div className="ind-pain" key={h}><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
          {quotes && quotes.length > 0 && (
            <div className="ind-forum">
              <p className="ind-forum-h">Public forum posts · anonymous · not our clients</p>
              {quotes.map((q) => (
                <blockquote className="ind-quote" key={q.text}>
                  &ldquo;{q.text}&rdquo;
                  <cite>{q.cite}</cite>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">Where it gets fixed</p>
          <h2>The parts of the {unit} that answer those problems.</h2>
          <div className="ind-links">
            {areas.map(([href, k, b, p]) => (
              <Link className="ind-link" href={href} key={href}><span className="k">{k}</span><b>{b}</b><p>{p}</p><span className="g">See this area →</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kx-eyebrow">The work behind it</p>
          <h2>{workTitle}</h2>
          <div className="ind-links">
            {work.map((w) => (
              <Link className="ind-link" href={w.href} key={w.href}><span className={w.client ? "ind-label client" : "ind-label"} style={{ justifySelf: "start" }}>{w.label ?? BUILT_TESTED_LABEL}</span><b>{w.title}</b><p>{w.text}</p><span className="g">See the work →</span></Link>
            ))}
          </div>
        </div>
      </section>

      {extra}

      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">What it looks like in practice</p>
          <h2>{scenariosTitle}</h2>
          <p className="sub">Built from patterns in systems we have built and run, names withheld.</p>
          {flow && <Flow spec={flow} />}
          <div className="ind-scen">
            {scenarios.map((s) => (
              <div className="ind-sc" key={s.t}>
                <span className="ind-label" style={{ alignSelf: "flex-start" }}>SCENARIO · SAMPLE DATA</span>
                <h3>{s.t}</h3>
                <p>{s.who}</p>
                <ol>{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
                <p className="res"><span className="mono">WHAT CHANGES</span>{s.res}</p>
              </div>
            ))}
          </div>
          <p className="ind-build"><b>What we can build for you:</b> {build}</p>
        </div>
      </section>

      {trades && (
        <section className="sec">
          <div className="wrap">
            <p className="kx-eyebrow">By trade</p>
            <h2>Pages for your trade.</h2>
            <p className="sub">Each one shows how a Kortex platform looks for that kind of shop, and what it replaces.</p>
            <nav className="ind-trades" aria-label="Contractor trade pages">
              {trades.map(([href, name]) => <Link href={href} key={href}>{name}</Link>)}
            </nav>
          </div>
        </section>
      )}

      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">Not ready for a project? Don&rsquo;t start one.</p>
          <h2>Two free ways to get a straight answer.</h2>
          <div className="offer">
            <div className="o"><div className="p">Free · 2 minutes</div><h3>AI + Automation Fit Check</h3><p>Pick your company size and answer eight questions. See which parts of your {unit} need AI, which need automation, and which to leave alone.</p><Link className="btn" href={HOME.fitCheck}>Take the Fit Check</Link></div>
            <div className="o main"><div className="p">Free · 30 minutes</div><h3>Straight Talk call</h3><p>Talk it through with the person who would build it. Leave with the one fix worth doing first, whether or not you hire us.</p><Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link></div>
          </div>
          <p className="sub ind-foot">Then, if it&rsquo;s worth it: one per-project fee, a system you own, and support only if you want it. <Link href="/v1/process" style={{ color: "var(--teal)" }}>See our process</Link>.</p>
        </div>
      </section>
    </div>
  );
}
