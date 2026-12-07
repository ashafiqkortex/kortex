"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/track";
import { Arrow, Check } from "./icons";
import { postLead } from "@/lib/lead";

type Phase = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  // Pre-filled from a link (contactWith in home-v2-links: the Fit Check result, an "Ask for this" item, the security
  // questions). Read after mount so the page stays static; plain text only, length-capped, editable before sending.
  const [pre, setPre] = useState<{ from: string; msg: string } | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const msg = (p.get("msg") ?? "").slice(0, 1500).trim();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one read of the URL after mount, not a sync loop
    if (msg) setPre({ from: (p.get("from") ?? "").slice(0, 80).trim(), msg });
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phase === "sending") return;
    setPhase("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await postLead(data);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setError(json.error ?? "Something went wrong."); setPhase("error"); return; }
      track("generate_lead", { form: "contact" });
      setPhase("sent");
    } catch {
      setError("We couldn't reach the server. Please call (301) 889-8546 — it goes to a person.");
      setPhase("error");
    }
  }

  if (phase === "sent") {
    return (
      <div className="form-sent" role="status">
        <span className="form-sent-mark"><Check /></span>
        <h3>That&apos;s with us.</h3>
        <p>We reply within one business day with times for your free 30-minute Straight Talk call. If it&apos;s urgent, call <a href="tel:+13018898546">(301) 889-8546</a>.</p>
      </div>
    );
  }

  return (
    <form className="v1-form" id="request" onSubmit={submit} noValidate>
      <p className="form-index">REQUEST A STRAIGHT TALK CALL</p>
      <p className="form-how">Send a few lines. We reply within one business day with times for your free 30-minute Straight Talk call.</p>
      <div className="form-row">
        <label><span className="field-label">Name <em aria-hidden="true">*</em></span>
          <input name="name" required autoComplete="name" />
        </label>
        <label><span className="field-label">Company</span>
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Email <em aria-hidden="true">*</em></span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label><span className="field-label">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      {pre && <p className="form-prefill">{pre.from && <><b>{pre.from}</b> · </>}Filled in for you. Edit anything before you send.</p>}
      <label><span className="field-label">What&apos;s your toughest business challenge? <em aria-hidden="true">*</em></span>
        <textarea name="message" rows={pre ? 8 : 5} required key={pre ? "pre" : "blank"} defaultValue={pre?.msg}
          placeholder="A sentence is plenty. A number you can't trust, information buried in documents, a process that stalls, AI tools that don't add up." />
      </label>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {phase === "error" && <p className="form-error" role="alert">{error}</p>}

      <button className="button" type="submit" disabled={phase === "sending"}>
        {phase === "sending" ? "Sending…" : "Request a Straight Talk call"} <Arrow />
      </button>
      <small className="form-note">
        Or skip the form and call <a href="tel:+13018898546">(301) 889-8546</a>. It goes to a person, not a queue.
      </small>
    </form>
  );
}
