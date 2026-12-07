import type { ReactNode } from "react";
import Link from "next/link";
import { HOME, CtaBand, contactWith } from "@/components/v1/home-v2-links";
import { NOT_RELEASED_LABEL } from "@/components/v1/labels";
import { Flow, FlowMark, type FlowSpec } from "@/components/v1/flow/flow";
import { KX2 } from "@/components/v1/kx2";
import { RealScreen, type ScreenSpec } from "@/components/v1/real-screen";
import { CostBlock } from "@/components/v1/cost-block";
import type { QA } from "@/components/v1/answers";

// Shared layout for the /solutions/* area pages (site v3, 3 Dec 2026). Each page supplies its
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
  /** The real system we built for this problem (merged from its old /work page, 6 Dec 2026), shown at #built. */
  built?: BuiltSystem;
  /** Questions answered beside cost and timing, before the last button (Finance: "What falls on us?"). */
  costExtra?: QA[];
};

/** The system we built for an area: what used to be its own "Our work" page. Each line appears once per page:
 *  a step whose description repeats a line above it keeps only its title (`d` left out). */
export type BuiltSystem = {
  title: string;
  /** The status label, exactly as approved (CLIENT_HOT_COLD_LABEL, OWN_SOFTWARE_LABEL, the legal-matter label). */
  label: string;
  lede: string;
  /** Left out where the problem is already stated in the pains above. */
  friction?: string[];
  /** True only when the friction lines are verbatim quotes (Hot & Cold); paraphrase renders without quote marks. */
  isQuote?: boolean;
  frictionBy?: string;
  steps: { t: string; d?: string }[];
  forYou: string[];
  measured?: { n: string; d: string; src: string }[];
  status: string;
  /** Not built today: shown as "ask for it". */
  buildable?: string[];
  related?: { href: string; label: string };
  /** Real screenshots on synthetic data. The page's top screen is left out of the gallery automatically. */
  shots?: { src: string; alt: string; caption: string }[];
  shotsNote?: string;
};

function Built({ b, topShot, area }: { b: BuiltSystem; topShot?: string; area: string }) {
  const shots = (b.shots ?? []).filter((x) => x.src !== topShot);
  return (
    <section className="dark2 sec sol-built" id="built">
      <div className="wrap">
        <p className="kx-eyebrow">Our work</p>
        <h2 style={{ maxWidth: "30ch" }}>{b.title}</h2>
        <p className="wk-label">{b.label}</p>
        <p className="sub" style={{ maxWidth: "62ch" }}>{b.lede}</p>
        <div className="wk-grid">
          <div className="wk-main">
            {b.friction && b.friction.length > 0 && (
              <>
                <p className="kx-eyebrow">The friction</p>
                {b.friction.map((q) =>
                  b.isQuote ? <blockquote className="wk-q" key={q}>&ldquo;{q}&rdquo;</blockquote> : <p className="wk-q" key={q}>{q}</p>,
                )}
                {b.frictionBy && <p className="mono" style={{ marginTop: 8 }}>{b.frictionBy}</p>}
              </>
            )}
            <p className="kx-eyebrow" style={b.friction?.length ? { marginTop: 40 } : undefined}>What we built, step by step</p>
            <ol className="wk-steps">
              {b.steps.map((s, n) => (
                <li key={s.t}>
                  <span className="wk-n">{String(n + 1).padStart(2, "0")}</span>
                  <div><b>{s.t}</b>{s.d && <p>{s.d}</p>}</div>
                </li>
              ))}
            </ol>
          </div>
          <div className="wk-side">
            <p className="kx-eyebrow">What it would do in your business</p>
            <ul className="check" style={{ marginTop: 16 }}>
              {b.forYou.map((x) => <li key={x}>{x}</li>)}
            </ul>
            {b.measured && (
              <div className="wk-measured">
                {b.measured.map((m) => (
                  <div key={m.n}><span className="wk-mn">{m.n}</span><p>{m.d}</p><span className="mono">{m.src}</span></div>
                ))}
              </div>
            )}
            <div className="wk-status"><span className="mono">STATUS</span><p>{b.status}</p></div>
            {b.related && <Link className="wk-more" href={b.related.href}>{b.related.label} →</Link>}
          </div>
        </div>
        {shots.length > 0 && (
          <>
            <p className="kx-eyebrow" style={{ marginTop: 64 }}>The real screens, on synthetic data</p>
            <h3 className="sol-h3">What the people using it see.</h3>
            {b.shotsNote && <p className="sub">{b.shotsNote}</p>}
            <div className="sol-shots">
              {shots.map((x) => <RealScreen key={x.src} shot={x.src} alt={x.alt} caption={x.caption} />)}
            </div>
          </>
        )}
        {b.buildable && b.buildable.length > 0 && (
          <>
            <p className="kx-eyebrow" style={{ marginTop: 64 }}>Ask for it</p>
            <h3 className="sol-h3">Not part of what is built today. Ask for it, and we design it in.</h3>
            <ul className="wk-build">
              {b.buildable.map((x) => (
                <li key={x} className="afx">
                  <span>{x}</span>
                  <Link href={contactWith(`Ask for this · ${area}`, `I'd like to ask for this: ${x}.`)}>Ask for this</Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

export function SolutionArea({ area, title, accent, lede, pains, flow, extra, caps, statusKey, build, work, parts, industries, screen, built, costExtra }: SolutionAreaProps) {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow"><Link href="/solutions" style={{ textDecoration: "none" }}>What we solve</Link> · {area}</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>{title} <span>{accent}</span></h1>
        <p className="lede">{lede}</p>
        <div className="ctas">
          <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
          <Link className="btn" href={HOME.fitCheck}>Take the AI + Automation Fit Check</Link>
        </div>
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
          {flow && <Flow spec={flow} />}
        </div>
      </section>

      {built && <Built b={built} topShot={screen?.shot} area={area} />}

      <section className={built ? "sec" : "dark2 sec"}>
        <div className="wrap">
          <p className="kx-eyebrow">Already built</p>
          <h2>What we have built, and where it stands.</h2>
          <p className="sub">We say exactly how far each piece has gone. These are the patterns we build into your own system.</p>
          <div className="sol-caps">
            {caps.map((c) => (
              <div className="sol-cap" key={c.name}><b>{c.name}</b><p>{c.what}</p><span className={`sol-st ${c.st}`}>{ST[c.st]}</span></div>
            ))}
          </div>
          {/* A key line that only repeats a badge shown above it is left out. */}
          <div className="sol-key mono">{statusKey.filter((k) => !caps.some((c) => ST[c.st] === k.replace(/\.$/, ""))).map((k) => (<p key={k}>{k}</p>))}</div>
          <h3 style={{ fontSize: 22, margin: "48px 0 0" }}>What we can build for you</h3>
          <ul className="sol-build">
            {build.map(([b, t]) => (<li key={b}><b>{b}</b>{t}</li>))}
          </ul>
        </div>
      </section>

      {extra}

      <section className="sec">
        <div className="wrap sol-links">
          {work.length > 0 && <div>
            <h3>See the work</h3>
            <p className="sub">What we built, the friction it removes, sample data only.</p>
            <ul className="sol-list">
              {work.map(([href, t, n]) => (<li key={href}><Link href={href}><span>{t}<small>{n}</small></span><span>→</span></Link></li>))}
            </ul>
          </div>}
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

      <section className="dark2 sec" id="cost">
        <div className="wrap"><CostBlock extra={costExtra} /></div>
      </section>

      <CtaBand />
    </div>
  );
}
