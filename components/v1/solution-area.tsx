import type { ReactNode } from "react";
import Link from "next/link";
import { HOME, CtaBand } from "@/components/v1/home-v2-links";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import { Flow, FlowMark, type FlowSpec } from "@/components/v1/flow/flow";
import { KX2 } from "@/components/v1/kx2";
import { RealScreen, type ScreenSpec } from "@/components/v1/real-screen";

// Shared layout for the /v1/solutions/* area pages (site v3, 3 Dec 2026). Each page supplies its
// own words as data; the claims rules for each area stay in that page's comment.

export type CapStatus = "client" | "rolling" | "matter" | "tested" | "running" | "built";

const ST: Record<CapStatus, string> = {
  client: "In use at a client",
  rolling: "Rolling out at a client",
  matter: "In use on a real legal matter",
  tested: "Client work, name withheld: built and tested",
  running: "Client work, name withheld: in use",
  built: NOT_RELEASED_LABEL,
};

export type SolutionAreaProps = {
  /** Breadcrumb label after "What we solve ·". */
  area: string;
  title: string;
  /** Second half of the headline, shown in the accent span. */
  accent: string;
  lede: string;
  pains: { h: string; ctx: string; auto: string; ai: string; you: string }[];
  caps: { name: string; what: string; st: CapStatus }[];
  statusKey: string[];
  build: [string, string][];
  work: [string, string, string][];
  parts: [string, string, string][];
  industries: [string, string][];
  /** The page's one flow diagram (Data flow theme), drawn from one of its own pains. */
  flow?: FlowSpec;
  /** Optional section shown between "Already built" and the links. */
  extra?: ReactNode;
  /** One real screen from a system we built, under the hero (live-ready walk B.5). */
  screen?: ScreenSpec;
};

export function SolutionArea({ area, title, accent, lede, pains, flow, extra, caps, statusKey, build, work, parts, industries, screen }: SolutionAreaProps) {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow"><Link href="/v1/solutions" style={{ textDecoration: "none" }}>What we solve</Link> · {area}</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>{title} <span>{accent}</span></h1>
        <p className="lede">{lede}</p>
        <div className="ctas">
          <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
          <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
        </div>
        {flow && <Flow spec={flow} />}
        {screen && <div className="rs-band"><RealScreen {...screen} /></div>}
      </div>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kx-eyebrow">What hurts, and what we do about it</p>
          <h2>Automation where it works. AI where it earns its place. You where it matters.</h2>
          <div className="sol-pains">
            {pains.map((p) => (
              <div className="sol-pain" key={p.h}>
                <div><h3>{p.h}</h3><p className="ctx">{p.ctx}</p></div>
                <div className="sol-lanes kf-lanes">
                  <div className="sol-lane auto"><div className="kk">Automation</div><p>{p.auto}</p></div>
                  <div className="sol-lane ai"><div className="kk">AI</div><p>{p.ai}</p></div>
                  <div className="sol-lane you"><div className="kk">You <FlowMark /></div><p>{p.you}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark2 sec">
        <div className="wrap">
          <p className="kx-eyebrow">Already built</p>
          <h2>What we have built, and where it stands.</h2>
          <p className="sub">We say exactly how far each piece has gone. These are the patterns we build into your own system.</p>
          <div className="sol-caps">
            {caps.map((c) => (
              <div className="sol-cap" key={c.name}><b>{c.name}</b><p>{c.what}</p><span className={`sol-st ${c.st}`}>{ST[c.st]}</span></div>
            ))}
          </div>
          <div className="sol-key mono">{statusKey.map((k) => (<p key={k}>{k}</p>))}</div>
          <h3 style={{ fontSize: 22, margin: "48px 0 0" }}>What we can build for you</h3>
          <ul className="sol-build">
            {build.map(([b, t]) => (<li key={b}><b>{b}</b>{t}</li>))}
          </ul>
        </div>
      </section>

      {extra}

      <section className="sec">
        <div className="wrap sol-links">
          <div>
            <h3>See the work</h3>
            <p className="sub">What we built, the friction it removes, sample data only.</p>
            <ul className="sol-list">
              {work.map(([href, t, n]) => (<li key={href}><Link href={href}><span>{t}<small>{n}</small></span><span>→</span></Link></li>))}
            </ul>
          </div>
          <div>
            <h3>How this part is built</h3>
            <p className="sub">The pieces inside this solution, when they earn their place.</p>
            <ul className="sol-list">
              {parts.map(([href, t, n]) => (<li key={href}><Link href={href}><span>{t}<small>{n}</small></span><span>→</span></Link></li>))}
            </ul>
          </div>
          <div>
            <h3>Industries it fits</h3>
            <p className="sub">Same problem, different words.</p>
            <div className="sol-chips">
              {industries.map(([href, t]) => (<Link href={href} key={href}>{t}</Link>))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
