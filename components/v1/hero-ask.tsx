"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AskInChat } from "./ask-in-chat";

// Hero card: one person asks the platform a question; the answer comes back with its evidence
// and, where something is hard to undo, waits for a person. Clicking a piece of evidence opens
// the document it came from (a PDF page, an email, a spreadsheet, a ledger), with the line the
// answer relies on highlighted. Asim, 2 Dec 2026: "people should know it's evidence" and "when they
// click on the evidence it should show it". All figures are SAMPLE DATA for a fictional company.

type Doc =
  | { kind: "pdf"; title: string; meta: string[]; body: string[]; hi: number }
  | { kind: "email"; from: string; to: string; date: string; subject: string; body: string[]; hi: number; attach?: string }
  | { kind: "table"; title: string; cols: string[]; rows: string[][]; hi: number[]; foot?: string };

type Src = { label: string; type: string; doc: Doc };
// The sample decision (interactive plan, 6 Dec 2026): a scripted simulation, not AI. Tap one picks a role, tap two
// shows the draft, who decides and the recorded outcome, with reset. Each role keeps its stated boundary; nothing is
// applied or sent. No reject-and-resubmit path is shown (finance lists it under "ask for it").
type Decision = { draft: string; out: string; page: [string, string] };
type Ask = { role: string; q: string; a: string; src: Src[]; act: string; who: string; dec: Decision };

const ASKS: Ask[] = [
  {
    role: "Owner",
    q: "Why did margin drop this month?",
    a: "Down 3.1 points. Overtime on the Harbor job added $22,400, and a supplier credit of $16,100 hasn’t been applied yet.",
    src: [
      {
        label: "payroll · week 47", type: "SPREADSHEET",
        doc: { kind: "table", title: "Payroll · week 47 · overtime by job", cols: ["Job", "OT hours", "OT cost"],
          rows: [["Harbor St. retrofit", "186.0", "$22,400"], ["Lakeview clinic", "12.5", "$1,480"], ["Corbin warehouse", "8.0", "$960"]],
          hi: [0], foot: "Overtime total, week 47: $24,840" },
      },
      {
        label: "ledger 6100", type: "LEDGER",
        doc: { kind: "table", title: "Ledger 6100 · supplier credits", cols: ["Date", "Entry", "Amount", "Status"],
          rows: [["04 Nov", "Credit memo 112", "$2,300", "Applied"], ["18 Nov", "Credit memo 118", "$16,100", "Not applied"]],
          hi: [1] },
      },
      {
        label: "credit-memo-118.pdf", type: "PDF",
        doc: { kind: "pdf", title: "CREDIT MEMO 118", meta: ["Velvet Comet Supplies", "Issued 18 Nov 2026", "Page 1 of 1"],
          body: ["Credit issued for 4 returned compressor units (RMA 5521).", "Credit amount: $16,100.00, to be applied against open invoices.", "Questions: accounts@velvetcomet.example"],
          hi: 1 },
      },
    ],
    act: "Apply the $16,100 credit",
    who: "Controller approves",
    dec: { draft: "Apply credit memo 118, $16,100, against Velvet Comet’s open invoices.", out: "Approved by Controller, 2:14 pm. Sample: nothing was applied.", page: ["/solutions/finance", "Finance and approvals"] },
  },
  {
    role: "Operations",
    q: "What did we agree to in contract 2207?",
    a: "Quarterly service on 14 rooftop units. Filters and belts are included. Compressor repairs are billed separately, at the rates in change order 3.",
    src: [
      {
        label: "contract-2207.pdf · p.4", type: "PDF",
        doc: { kind: "pdf", title: "SERVICE AGREEMENT 2207", meta: ["Northgate Medical Offices", "Section 3 · Scope of work", "Page 4 of 11"],
          body: ["3.1 Contractor shall perform quarterly preventive maintenance on fourteen (14) rooftop units listed in Schedule A.", "3.2 Filters and belts are included in the service price. Compressor repairs are excluded and billed at the rates in the current change order.", "3.3 Emergency call-outs are billed per Schedule B."],
          hi: 1 },
      },
      {
        label: "change-order-3.pdf", type: "PDF",
        doc: { kind: "pdf", title: "CHANGE ORDER 3", meta: ["Contract 2207", "Signed 02 Sep 2026", "Page 1 of 2"],
          body: ["Replaces repair rates in Change Order 2.", "Compressor repair: labor $145 per hour; parts at cost plus 12%.", "All other terms unchanged."],
          hi: 1 },
      },
    ],
    act: "Send the scope to the crew lead",
    who: "Sends on its own",
    dec: { draft: "Email the crew lead the contract 2207 scope: 14 rooftop units each quarter, filters and belts included, compressor repairs at change order 3 rates.", out: "Sent on its own to the crew lead, 2:14 pm. Sample: nothing was sent.", page: ["/solutions/operations", "Field and operations"] },
  },
  {
    role: "Finance",
    q: "Which late invoices are holding up cash?",
    a: "$186,400 across 9 invoices over 60 days. Three customers make up 71%. One says payment is waiting on a signed delivery note.",
    src: [
      {
        label: "receivables · 1 Dec", type: "SPREADSHEET",
        doc: { kind: "table", title: "Receivables over 60 days · 1 Dec 2026", cols: ["Customer", "Invoices", "Amount", "Oldest"],
          rows: [["Lakeview Clinic", "3", "$58,200", "84 days"], ["Northgate Medical", "2", "$44,900", "71 days"], ["Corbin Logistics", "1", "$29,300", "66 days"], ["6 others", "3", "$54,000", "63 days"]],
          hi: [0, 1, 2], foot: "Total: $186,400 · top three = 71%" },
      },
      {
        label: "email from Lakeview, 24 Nov", type: "EMAIL",
        doc: { kind: "email", from: "Accounts Payable, Lakeview Clinic", to: "billing@yourcompany", date: "24 Nov 2026, 10:12", subject: "RE: INV-4471, INV-4475, INV-4480",
          body: ["Hi, thanks for the reminder.", "We will release payment for all three invoices once we receive the signed delivery note for the October install.", "Best, Dana"],
          hi: 1 },
      },
    ],
    act: "Draft 9 reminders",
    who: "You approve before they go",
    dec: { draft: "9 payment reminders, one per invoice over 60 days, each naming its invoice, amount and due date.", out: "Approved by you, 2:14 pm. Sample: nothing was sent.", page: ["/solutions/finance", "Finance and approvals"] },
  },
  {
    role: "Legal",
    q: "What’s due before the 9 December hearing?",
    a: "Three exhibits. Two are filed. The signed delivery note is missing, and it was last seen in an email on 12 October.",
    src: [
      {
        label: "case register", type: "RECORD",
        doc: { kind: "table", title: "Case register · Matter 26-014", cols: ["Date", "Event", "Owner"],
          rows: [["02 Dec", "Exhibit list v3 circulated", "Counsel"], ["09 Dec", "Hearing", "Counsel"], ["16 Dec", "Post-hearing brief due", "Counsel"]],
          hi: [1] },
      },
      {
        label: "exhibit list v3", type: "DOCUMENT",
        doc: { kind: "table", title: "Exhibit list v3", cols: ["Exhibit", "Description", "Status"],
          rows: [["A", "Service agreement 2207", "Filed"], ["B", "Invoices INV-4471 to 4480", "Filed"], ["C", "Signed delivery note, October install", "Missing"]],
          hi: [2] },
      },
      {
        label: "email · 12 Oct", type: "EMAIL",
        doc: { kind: "email", from: "Site lead, field team", to: "office@yourcompany", date: "12 Oct 2026, 16:40", subject: "Lakeview install done",
          body: ["Install finished today, all units running.", "Signed delivery note attached.", "Photos to follow."],
          hi: 1, attach: "delivery-note-signed.pdf" },
      },
    ],
    act: "Ask the sender for the original",
    who: "Counsel approves",
    dec: { draft: "Email the site lead asking for the original signed delivery note from the 12 October install.", out: "Approved by Counsel, 2:14 pm. Sample: nothing was sent.", page: ["/solutions/legal", "Legal and documents"] },
  },
  {
    role: "Sales",
    q: "Which deals say “closing this month” but have gone quiet?",
    a: "4 deals worth $310,000. On each, the buyer last replied more than 14 days ago. One asked for revised pricing that was never sent.",
    src: [
      {
        label: "CRM pipeline", type: "CRM",
        doc: { kind: "table", title: "Pipeline · stage “closing this month”", cols: ["Deal", "Value", "Buyer’s last reply"],
          rows: [["Harbor St. phase 2", "$120,000", "12 Nov"], ["Lakeview annual service", "$85,000", "15 Nov"], ["Corbin retrofit", "$65,000", "17 Nov"], ["Northgate add-on", "$40,000", "18 Nov"]],
          hi: [0, 1, 2, 3], foot: "Total: $310,000" },
      },
      {
        label: "4 email threads", type: "EMAIL",
        doc: { kind: "email", from: "Procurement, Lakeview Clinic", to: "sales@yourcompany", date: "15 Nov 2026, 09:05", subject: "Annual service proposal",
          body: ["Thanks for the proposal.", "Could you send revised pricing for a three-year term? We'd like to decide before year end.", "Regards, Sam"],
          hi: 1 },
      },
    ],
    act: "Send the revised pricing",
    who: "Sales lead approves",
    dec: { draft: "Revised three-year pricing for Lakeview’s annual service, from the current price list, to their procurement contact.", out: "Approved by Sales lead, 2:14 pm. Sample: nothing was sent.", page: ["/solutions/revenue", "Revenue and deals"] },
  },
];

// Shown if the assistant is busy when a sample question is asked there: two answers the site already gives.
const SAMPLE_FALLBACK = "Answers link to the document they came from. We test on your own files, including the awkward cases. Failures are fixed and kept as tests.";

function DocView({ d }: { d: Doc }) {
  if (d.kind === "pdf")
    return (
      <div className="ev-pdf">
        <div className="ev-pdf-hd"><b>{d.title}</b>{d.meta.map((m) => <span key={m}>{m}</span>)}</div>
        {d.body.map((p, i) => <p key={i} className={i === d.hi ? "hi" : ""}>{p}</p>)}
      </div>
    );
  if (d.kind === "email")
    return (
      <div className="ev-mail">
        <dl>
          <div><dt>From</dt><dd>{d.from}</dd></div>
          <div><dt>To</dt><dd>{d.to}</dd></div>
          <div><dt>Date</dt><dd>{d.date}</dd></div>
          <div><dt>Subject</dt><dd><b>{d.subject}</b></dd></div>
        </dl>
        {d.body.map((p, i) => <p key={i} className={i === d.hi ? "hi" : ""}>{p}</p>)}
        {d.attach && <div className="ev-attach">📎 {d.attach}</div>}
      </div>
    );
  return (
    <div className="ev-table">
      <div className="ev-t-title">{d.title}</div>
      <table>
        <thead><tr>{d.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{d.rows.map((r, i) => <tr key={i} className={d.hi.includes(i) ? "hi" : ""}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
      {d.foot && <div className="ev-foot">{d.foot}</div>}
    </div>
  );
}

export function HeroAsk() {
  const [i, setI] = useState(0);
  const [decided, setDecided] = useState(false);
  // Keyboard focus follows the decision: into the recorded outcome on try, back to the try button on reset.
  const tryBtn = useRef<HTMLButtonElement>(null);
  const sdBox = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (decided ? sdBox.current : tryBtn.current)?.focus({ preventScroll: true });
  }, [decided]);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  // Live-ready walk H9: the first tap on a role or a source stops the rotation for good, and on touch screens
  // it starts only once the whole card is in view, so nobody loses their place while reading.
  const [stopped, setStopped] = useState(false);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const paused = hover || open !== null || stopped || !inView;
  const pickRole = (n: number) => { setI(n); setOpen(null); setDecided(false); setStopped(true); };

  // The home lanes link here (#ask-operations, #ask-finance): pick that role and bring the sample into view.
  useEffect(() => {
    const go = () => {
      const m = /^#ask-([a-z]+)$/.exec(window.location.hash);
      const n = m ? ASKS.findIndex((x) => x.role.toLowerCase() === m[1]) : -1;
      if (n < 0) return;
      setI(n); setOpen(null); setDecided(false); setStopped(true);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    };
    const t = window.setTimeout(go, 0);
    window.addEventListener("hashchange", go);
    return () => { window.clearTimeout(t); window.removeEventListener("hashchange", go); };
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= (coarse ? 0.98 : 0.3)), { threshold: [0, 0.3, 0.98, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % ASKS.length), 6500);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const k = ASKS[i];
  const ev = open !== null ? k.src[open] : null;
  return (
    <div className="ask" ref={box} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="ask-roles" role="tablist" aria-label="Pick a role">
        {ASKS.map((x, n) => (
          <button key={x.role} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => pickRole(n)} type="button">
            {x.role}
          </button>
        ))}
      </div>
      <div className="ask-body" key={i} aria-live="polite">
        <p className="ask-q"><span className="mono">{k.role.toUpperCase()} ASKS</span>{k.q}</p>
        <p className="ask-a">{k.a}</p>
        <div className="ask-src">
          <span className="ev-label">Evidence</span>
          {k.src.map((s, n) => (
            <button type="button" key={s.label} onClick={() => { setOpen(n); setStopped(true); }} aria-haspopup="dialog" title="Open the source">
              ↗ {s.label}
            </button>
          ))}
        </div>
        {!decided ? (
          <div className="ask-act">
            <button type="button" className="ok" ref={tryBtn} onClick={() => { moved.current = true; setDecided(true); setStopped(true); }}>
              Try the sample decision: {k.act}
            </button>
            <span className="who">{k.who}</span>
          </div>
        ) : (
          <div className="sd" hidden={open !== null} ref={sdBox} tabIndex={-1} aria-label="Sample decision">
            <div className="sd-hd"><span className="mono">SAMPLE DECISION · {k.act.toUpperCase()}</span><span className="sd-tag">SAMPLE</span></div>
            <dl>
              <div><dt>Draft</dt><dd>{k.dec.draft}</dd></div>
              <div><dt>{k.who === "Sends on its own" ? "Who decides" : "Approver"}</dt><dd>{k.who}</dd></div>
            </dl>
            <p className="out" role="status"><i aria-hidden="true">✓</i><span>{k.dec.out}</span></p>
            <div className="sd-row">
              <button type="button" onClick={() => { moved.current = true; setDecided(false); }}>Reset</button>
              <Link href={k.dec.page[0]}>{k.dec.page[1]} →</Link>
              <AskInChat q={`How would “${k.q}” work on our own data?`} fallback={SAMPLE_FALLBACK} />
            </div>
          </div>
        )}
      </div>
      <div className="ask-bar" aria-hidden="true">
        <span key={`${i}-${paused}`} className={paused ? "" : "run"} />
      </div>
      {ev && (
        <div className="ev-sheet" role="dialog" aria-modal="false" aria-label={`Evidence: ${ev.label}`}>
          <div className="ev-hd">
            <span className="mono">EVIDENCE · {ev.type} · SAMPLE DATA</span>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close evidence">✕</button>
          </div>
          <div className="ev-name">↗ {ev.label}</div>
          <DocView d={ev.doc} />
          <p className="ev-note">Highlighted: the line this answer is built on.</p>
        </div>
      )}
    </div>
  );
}
