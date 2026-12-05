"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { HOME, CtaBand } from "./home-v2-links";
import { KX2 } from "@/components/v1/kx2";
import { shotImg } from "./work-shot";

// "Our work" pages (3 Dec 2026, SITE_V3_PLAN.md). One layout for all six pieces so the story
// is told the same way each time: the friction, what we built, a SAMPLE DATA screen, what it
// would do for you, where it fits, an honest status line, then the two offers.
// Claims on each page are limited to what research-2026-12-03/WORK_INVENTORY.md and
// MAUJI_FOR_CUSTOMERS.md confirm as built. Anything in flight or planned goes under
// "What we can build for you". Every panel uses a fictional company; nothing is a real record.

export type Row = { k: string; v?: string; tag?: string; tone?: "hi" | "warn" | "ok" | "dim" };
export type Screen = {
  tab: string;
  title: string;
  sub?: string;
  rows: Row[];
  note?: string;
  act?: { ok: string; who: string };
  rtl?: boolean;
};
export type Panel = { app: string; company: string; screens: Screen[] };
export type Link2 = { label: string; slug: string };
export type WorkData = {
  area: string;
  title: string;
  lede: string;
  label: string;
  friction: string[];
  /** True only when the friction lines are verbatim quotes (Hot & Cold). Default false: paraphrased
   *  friction renders as a plain statement, without quote marks. */
  isQuote?: boolean;
  frictionBy?: string;
  steps: { t: string; d: string }[];
  /** The page's flow diagram (Data flow theme), rendered on the server by the page: <Flow spec={...} />.
   *  checkStep is the step that is its checkpoint (0-based); it gets the small checkpoint mark. */
  flow?: ReactNode;
  checkStep?: number;
  panel: Panel;
  forYou: string[];
  areas: Link2[];
  industries: Link2[];
  status: string;
  measured?: { n: string; d: string; src: string }[];
  buildable?: string[];
  related?: { href: string; label: string };
  /** Real screenshots of the system, taken on synthetic data only. */
  shots?: { src: string; alt: string; caption: string }[];
  /** One line under the screenshot gallery heading, saying what the sample data is. */
  shotsNote?: string;
};

export function WorkPanel({ panel }: { panel: Panel }) {
  const [i, setI] = useState(0);
  const s = panel.screens[i];
  const last = panel.screens.length - 1;
  return (
    <div className="wk-panel">
      <div className="wk-phd">
        <span className="wk-app">{panel.app}</span>
        <span className="wk-sample">SAMPLE DATA · {panel.company}</span>
      </div>
      <div className="wk-tabs" role="tablist" aria-label="Steps in this flow">
        {panel.screens.map((x, n) => (
          <button
            key={x.tab}
            type="button"
            role="tab"
            aria-selected={n === i}
            className={n === i ? "on" : n < i ? "done" : ""}
            onClick={() => setI(n)}
          >
            <span className="wk-n">{n + 1}</span>
            {x.tab}
          </button>
        ))}
      </div>
      <div className="wk-screen" key={i} dir={s.rtl ? "rtl" : undefined} aria-live="polite">
        <p className="wk-st">{s.title}</p>
        {s.sub && <p className="wk-ss">{s.sub}</p>}
        <ul className="wk-rows">
          {s.rows.map((r, n) => (
            <li key={n} className={r.tone ?? ""}>
              <span className="wk-k">{r.k}</span>
              {r.v && <span className="wk-v">{r.v}</span>}
              {r.tag && <span className="wk-tag">{r.tag}</span>}
            </li>
          ))}
        </ul>
        {s.note && <p className="wk-note">{s.note}</p>}
        {s.act && (
          <div className="ask-act">
            <span className="ok">{s.act.ok}</span>
            <span className="who">{s.act.who}</span>
          </div>
        )}
      </div>
      <div className="wk-nav">
        <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>← Back</button>
        <span className="mono">Step {i + 1} of {last + 1}</span>
        <button type="button" onClick={() => setI(Math.min(last, i + 1))} disabled={i === last}>Next →</button>
      </div>
    </div>
  );
}

export function WorkPage({ d }: { d: WorkData }) {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top">
        <p className="kx-eyebrow"><Link href="/v1/work" className="wk-crumb">Our work</Link> · {d.area}</p>
        <h1 style={{ fontSize: "clamp(34px,4.2vw,56px)" }}>{d.title}</h1>
        <p className="wk-label">{d.label}</p>
        <p className="lede" style={{ maxWidth: "60ch" }}>{d.lede}</p>

        <div className="wk-grid">
          <div className="wk-main">
            <p className="kx-eyebrow">The friction</p>
            {d.friction.map((q) =>
              d.isQuote ? (
                <blockquote className="wk-q" key={q}>&ldquo;{q}&rdquo;</blockquote>
              ) : (
                <p className="wk-q" key={q}>{q}</p>
              ),
            )}
            {d.frictionBy && <p className="mono" style={{ marginTop: 8 }}>{d.frictionBy}</p>}

            <p className="kx-eyebrow" style={{ marginTop: 40 }}>What we built, step by step</p>
            <ol className="wk-steps">
              {d.steps.map((s, n) => (
                <li key={s.t}>
                  <span className="wk-n">{String(n + 1).padStart(2, "0")}{n === d.checkStep && <> <i className="kf-dot" aria-hidden="true" /></>}</span>
                  <div>
                    <b>{s.t}</b>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="wk-side">
            {d.shots ? (
              <>
                <div className="wk-shots wk-shots-one">
                  <figure>
                    <div className="wk-shot-bar" aria-hidden="true"><i /><i /><i /><span>Real screen · sample data</span></div>
                    <a href={d.shots[0].src} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img {...shotImg(d.shots[0].src)} alt={d.shots[0].alt} />
                    </a>
                    <figcaption>{d.shots[0].caption}</figcaption>
                  </figure>
                </div>
                <p className="note">A screenshot of the real system, filled with a fictional company. More screens below.</p>
              </>
            ) : (
              <>
                <WorkPanel panel={d.panel} />
                <p className="note">Coded from sample data for a fictional company. No real records, names or figures.</p>
              </>
            )}
          </div>
        </div>
        {d.flow}
      </div>

      <section className="dark2 sec">
        <div className="wrap wk-two">
          <div>
            <p className="kx-eyebrow">What it would do in your business</p>
            <ul className="check" style={{ marginTop: 16 }}>
              {d.forYou.map((x) => <li key={x}>{x}</li>)}
            </ul>
            {d.measured && (
              <div className="wk-measured">
                {d.measured.map((m) => (
                  <div key={m.n}>
                    <span className="wk-mn">{m.n}</span>
                    <p>{m.d}</p>
                    <span className="mono">{m.src}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="kx-eyebrow">Where it fits</p>
            <p className="mono" style={{ margin: "16px 0 8px" }}>BUSINESS AREAS</p>
            <div className="wk-chips">
              {d.areas.map((a) => <Link key={a.slug} href={`/v1/solutions/${a.slug}`}>{a.label}</Link>)}
            </div>
            <p className="mono" style={{ margin: "20px 0 8px" }}>INDUSTRIES</p>
            <div className="wk-chips">
              {d.industries.map((a) => <Link key={a.slug} href={`/v1/industries/${a.slug}`}>{a.label}</Link>)}
            </div>
            <div className="wk-status">
              <span className="mono">STATUS</span>
              <p>{d.status}</p>
            </div>
            {d.related && <Link className="wk-more" href={d.related.href}>{d.related.label} →</Link>}
          </div>
        </div>
      </section>

      {d.shots && (
        <section className="sec">
          <div className="wrap">
            <p className="kx-eyebrow">The real screens, on synthetic data</p>
            <h2>What the people using it see.</h2>
            <p className="sub">{d.shotsNote ?? "Screenshots of the system itself, filled with a fictional company. No real names, records or figures."}</p>
            <div className="wk-shots">
              {d.shots.map((x) => (
                <figure key={x.src}>
                  <div className="wk-shot-bar" aria-hidden="true"><i /><i /><i /><span>Real screen · sample data</span></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...shotImg(x.src)} alt={x.alt} loading="lazy" />
                  <figcaption>{x.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {d.buildable && (
        <section className="sec">
          <div className="wrap">
            <p className="kx-eyebrow">What we can build for you</p>
            <h2 style={{ maxWidth: "26ch" }}>Not part of what is built today. Ask for it, and we design it in.</h2>
            <ul className="wk-build">
              {d.buildable.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className={d.buildable ? "dark2 sec" : "sec"}>
        <div className="wrap">
          <p className="kx-eyebrow">Two ways to start, both free</p>
          <h2>See whether this fits your business.</h2>
          <div className="offer">
            <div className="o main">
              <span className="p">30 minutes</span>
              <h3>Straight Talk call</h3>
              <p>With the person who would build it. You leave with the one fix worth doing first, whether or not you hire us.</p>
              <Link className="btn solid" href={HOME.book}>Request a Straight Talk call</Link>
            </div>
            <div className="o">
              <span className="p">2 minutes · eight questions</span>
              <h3>AI + Automation Fit Check</h3>
              <p>Pick your company size, answer eight questions, and see where AI + Automation fits, and where it doesn&rsquo;t.</p>
              <Link className="btn" href={HOME.fitCheck}>Take the Fit Check</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
