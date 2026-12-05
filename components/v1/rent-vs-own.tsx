"use client";

import { useMemo, useState } from "react";
import { parseNum, useCalcUsed, useField } from "./calc-field";
import { track } from "@/lib/track";
import { Arrow } from "./icons";
import { postLead } from "@/lib/lead";

// Every number on screen is computed from the visitor's own inputs. Nothing is
// prefilled with a competitor's price and no Kortex price appears anywhere —
// the calculator produces HIS rent number; comparing it against a build cost
// is his optional input, not our claim.
const YEARS = 5;

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function RentVsOwn() {
  const used = useCalcUsed("rent-vs-own");
  const fSeats = useField("12", used), fPerSeat = useField("150", used), fFlat = useField("0", used);
  const fOnboarding = useField("5000", used), fIncrease = useField("5", used), fGrowth = useField("3", used);
  const fBuild = useField("", used), fRun = useField("", used);
  const seats = parseNum(fSeats.text, { whole: true }), perSeat = parseNum(fPerSeat.text), flat = parseNum(fFlat.text);
  const onboarding = parseNum(fOnboarding.text), increase = parseNum(fIncrease.text), growth = parseNum(fGrowth.text, { whole: true });

  const [email, setEmail] = useState("");
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const r = useMemo(() => {
    const years: { rent: number; seats: number }[] = [];
    let price = perSeat;
    let total = onboarding;
    for (let y = 0; y < YEARS; y++) {
      const s = seats + (y > 0 ? growth * y : 0);
      const rent = s * price * 12 + flat * 12;
      years.push({ rent, seats: s });
      total += rent;
      price = price * (1 + increase / 100);
    }
    // Owning is not free after the build (live-ready walk K2): the visitor's own yearly running cost is added.
    const build = parseNum(fBuild.text), run = parseNum(fRun.text);
    let crossoverYear: { y: number; own: number } | null = null;
    if (build) {
      let acc = onboarding;
      for (let i = 0; i < years.length && !crossoverYear; i++) {
        acc += years[i].rent;
        const own = build + run * (i + 1);
        if (acc >= own) crossoverYear = { y: i + 1, own };
      }
    }
    return { years, total, build, run, crossoverYear };
  }, [seats, perSeat, flat, onboarding, increase, growth, fBuild.text, fRun.text]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sendState === "sending") return;
    setSendState("sending");
    const lines = [
      `Rent vs own calculation from the website:`,
      `Field users: ${seats}, growing by ${growth}/yr`,
      `Per-seat: ${money(perSeat)}/mo, flat fees ${money(flat)}/mo, onboarding ${money(onboarding)}`,
      `Assumed annual price increase: ${increase}%`,
      `Five-year rent total: ${money(r.total)}`,
      r.build ? `Compared against a one-time build of ${money(r.build)}${r.run ? ` plus ${money(r.run)}/yr to run it` : ""}` : `No build figure entered`,
    ];
    try {
      const res = await postLead({ name: "", email, message: lines.join("\n") }, "rent-vs-own");
      setSendState(res.ok ? "sent" : "error");
      if (res.ok) track("generate_lead", { form: "rent-vs-own" });
    } catch {
      setSendState("error");
    }
  }

  return (
    <div className="rvo">
      <div className="rvo-inputs">
        <p className="rvo-label">YOUR NUMBERS — CHANGE ANY OF THEM</p>
        <div className="rvo-grid">
          <label>Field users on the software
            <input inputMode="numeric" value={fSeats.text} onChange={fSeats.onChange} />
          </label>
          <label>Price per user, per month
            <input inputMode="decimal" value={fPerSeat.text} onChange={fPerSeat.onChange} />
          </label>
          <label>Flat monthly fees (add-ons, support)
            <input inputMode="decimal" value={fFlat.text} onChange={fFlat.onChange} />
          </label>
          <label>One-time onboarding you paid
            <input inputMode="decimal" value={fOnboarding.text} onChange={fOnboarding.onChange} />
          </label>
          <label>Annual price increase, your estimate (%)
            <input inputMode="decimal" value={fIncrease.text} onChange={fIncrease.onChange} />
          </label>
          <label>Users you add per year as you grow
            <input inputMode="numeric" value={fGrowth.text} onChange={fGrowth.onChange} />
          </label>
        </div>
      </div>

      <div className="rvo-result">
        <p className="rvo-label">WHAT RENTING COSTS YOU OVER FIVE YEARS</p>
        <div className="rvo-total" aria-live="polite">
          <strong>{money(r.total)}</strong>
          <span>five-year total at your numbers, onboarding included</span>
        </div>
        <div className="rvo-years">
          {r.years.map((y, i) => {
            const max = Math.max(...r.years.map((x) => x.rent));
            return (
              <div className="rvo-year" key={i}>
                <span className="rvo-year-n">YR {i + 1}</span>
                <div className="rvo-bar"><i style={{ width: `${Math.max(6, (y.rent / max) * 100)}%` }} /></div>
                <span className="rvo-year-v">{money(y.rent)}<em>{y.seats} users</em></span>
              </div>
            );
          })}
        </div>
        <p className="rvo-note">
          The bill climbs twice at once — the price per seat goes up, and so does the number of
          seats, because you hired. That is the arithmetic of renting: growing the field grows
          the software bill.
        </p>

        <div className="rvo-compare">
          <label>Compare against a one-time build cost — your figure, if you have a quote
            <input inputMode="decimal" placeholder="e.g. 80,000" value={fBuild.text} onChange={fBuild.onChange} />
          </label>
          <label>Yearly cost to run a system you own (hosting, support), your estimate
            <input inputMode="decimal" placeholder="e.g. 6,000" value={fRun.text} onChange={fRun.onChange} />
          </label>
          {r.build > 0 && (
            <p className="rvo-crossover" aria-live="polite">
              {r.crossoverYear
                ? <>At your numbers, renting passes {money(r.crossoverYear.own)}{r.run ? <> (the build plus {r.crossoverYear.y} {r.crossoverYear.y === 1 ? "year" : "years"} of running it)</> : null} during <strong>year {r.crossoverYear.y}</strong>. After that, what you would have paid in rent, minus what an owned system costs to run, stays with you.</>
                : <>At your numbers, five years of renting ({money(r.total)}) stays under the cost of owning ({money(r.build + r.run * 5)} with five years of running it). At this size, renting is the cheaper path — and we would tell you the same on a call.</>}
            </p>
          )}
        </div>

        {sendState === "sent" ? (
          <p className="rvo-sent">Sent. It goes to a person, and we reply within a business day.</p>
        ) : (
          <form className="rvo-send" onSubmit={send}>
            <label>Want this breakdown and what a scoped build would look like against it?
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
