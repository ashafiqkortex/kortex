"use client";

import { useMemo, useState } from "react";
import { parseNum, useCalcUsed, useField } from "./calc-field";
import { track } from "@/lib/track";
import { Arrow } from "./icons";
import { postLead } from "@/lib/lead";

// Same rule as the rent-vs-own calculator: every assumption on this screen is
// the visitor's editable input. No industry statistic is baked in as fact —
// the web numbers on missed calls are unverified, so the defaults are neutral
// and every label says "your estimate".
const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function MissedCalls() {
  const used = useCalcUsed("missed-calls");
  const fMissed = useField("10", used), fCustomers = useField("6", used), fGone = useField("50", used);
  const fBook = useField("40", used), fJob = useField("600", used), fCost = useField("", used), fMargin = useField("", used);
  const missed = parseNum(fMissed.text), customers = parseNum(fCustomers.text, { max: 10 }), gone = parseNum(fGone.text, { max: 100 });
  const book = parseNum(fBook.text, { max: 100 }), job = parseNum(fJob.text);

  const [email, setEmail] = useState("");
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const r = useMemo(() => {
    const realCustomers = missed * Math.min(customers, 10) / 10;
    const lostCallers = realCustomers * (gone / 100);
    const lostJobsWeek = lostCallers * (book / 100);
    const weekly = lostJobsWeek * job;
    const annual = weekly * 52;
    const cost = parseNum(fCost.text), margin = parseNum(fMargin.text, { max: 100 });
    // Saved jobs per month an answering layer must bring in to cover its own cost, counted on profit, not
    // revenue (live-ready walk K3). Needs the visitor's own margin; there is no default.
    const breakeven = cost > 0 && job > 0 && margin > 0 ? cost / (job * (margin / 100)) : 0;
    return { lostJobsWeek, weekly, annual, cost, margin, breakeven };
  }, [missed, customers, gone, book, job, fCost.text, fMargin.text]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sendState === "sending") return;
    setSendState("sending");
    const lines = [
      "Missed-call calculation from the website:",
      `Missed calls/week: ${missed}, of each 10 about ${customers} are customers`,
      `Caller-doesn't-come-back estimate: ${gone}%, booking rate estimate: ${book}%`,
      `Average job value: ${money(job)}`,
      `Estimated work lost: ${money(r.weekly)}/week, ${money(r.annual)}/year`,
      r.cost ? `Compared against an answering cost of ${money(r.cost)}/month${r.breakeven ? ` (covered by ${r.breakeven.toFixed(1)} saved jobs/month at ${r.margin}% profit)` : ""}` : "No answering cost entered",
    ];
    try {
      const res = await postLead({ name: "", email, message: lines.join("\n") }, "missed-calls");
      setSendState(res.ok ? "sent" : "error");
      if (res.ok) track("generate_lead", { form: "missed-calls" });
    } catch {
      setSendState("error");
    }
  }

  return (
    <div className="rvo">
      <div className="rvo-inputs">
        <p className="rvo-label">YOUR NUMBERS — EVERY ONE IS YOUR ESTIMATE, CHANGE ANY OF THEM</p>
        <div className="rvo-grid">
          <label>Calls that ring out or hit voicemail in a typical week
            <input inputMode="decimal" value={fMissed.text} onChange={fMissed.onChange} />
          </label>
          <label>Out of every 10 of those, how many are customers (not vendors or spam)
            <input inputMode="decimal" value={fCustomers.text} onChange={fCustomers.onChange} />
          </label>
          <label>Of the customers you miss, how many never come back (%)
            <input inputMode="decimal" value={fGone.text} onChange={fGone.onChange} />
          </label>
          <label>When you do answer, how often a call becomes a job (%)
            <input inputMode="decimal" value={fBook.text} onChange={fBook.onChange} />
          </label>
          <label>Average value of a job ($)
            <input inputMode="decimal" value={fJob.text} onChange={fJob.onChange} />
          </label>
        </div>
      </div>

      <div className="rvo-result">
        <p className="rvo-label">WORK THAT NEVER CALLED BACK, AT YOUR ESTIMATES</p>
        <div className="rvo-total" aria-live="polite">
          <strong>{money(r.annual)}</strong>
          <span>a year · {money(r.weekly)} a week · about {r.lostJobsWeek.toFixed(1)} jobs a week</span>
        </div>
        <p className="rvo-note">
          This is arithmetic on your own estimates, not a market statistic. If a number above
          feels wrong, change it — the point is to see what the phone is worth at figures you
          believe, before anyone tries to sell you an answer to it.
        </p>

        <div className="rvo-compare">
          <label>Compare against what an answering layer would cost you per month — any vendor&apos;s quote
            <input inputMode="decimal" placeholder="e.g. 300" value={fCost.text} onChange={fCost.onChange} />
          </label>
          <label>Profit on a typical job (%)
            <input inputMode="decimal" placeholder="e.g. 25" value={fMargin.text} onChange={fMargin.onChange} />
          </label>
          {r.cost > 0 && !r.breakeven && (
            <p className="rvo-crossover" aria-live="polite">Add your profit on a typical job to see how many saved jobs a month cover that cost.</p>
          )}
          {r.cost > 0 && r.breakeven > 0 && (
            <p className="rvo-crossover" aria-live="polite">
              At {money(job)} a job and {r.margin}% profit, that cost is covered by <strong>{r.breakeven.toFixed(1)} saved
              {r.breakeven === 1 ? " job" : " jobs"} a month</strong>, counting profit, not revenue. You estimated you&apos;re losing
              about {(r.lostJobsWeek * 4.33).toFixed(1)} a month — {r.lostJobsWeek * 4.33 > r.breakeven
                ? "so at your own numbers, the phone problem costs more than fixing it."
                : "so at your own numbers, it doesn't pay for itself yet. That's worth knowing before you buy anything — including from us."}
            </p>
          )}
        </div>

        {sendState === "sent" ? (
          <p className="rvo-sent">Sent. It goes to a person, and we reply within a business day.</p>
        ) : (
          <form className="rvo-send" onSubmit={send}>
            <label>Want this breakdown? Send your numbers and we&apos;ll go through where your calls are going on a free Straight Talk call.
              <input type="email" required placeholder="you@company.com" value={email}
                onChange={(e) => setEmail(e.target.value)} />
            </label>
            <button className="button" type="submit" disabled={sendState === "sending"}>
              {sendState === "sending" ? "Sending…" : "Send my numbers to Kortex"} <Arrow />
            </button>
            <small className="rvo-note">Sending shares these numbers and your email address with Kortex, and a person replies with the breakdown. Until you send, they stay in your browser.</small>
            {sendState === "error" && (
              <p className="rvo-error" role="alert">
                That did not send. Call (301) 889-8546 instead — it goes to a person.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
