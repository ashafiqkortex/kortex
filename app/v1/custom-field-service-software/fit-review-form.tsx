"use client";

import { useState } from "react";
import { track } from "@/lib/track";
import { Arrow, Check } from "@/components/v1/icons";

type Phase = "idle" | "sending" | "sent" | "error";

// Two-step Straight Talk call request. Submits to the existing /api/contact
// route: the structured answers are composed into its `message` field so no
// shared code changes. CAREFUL: that route treats a non-empty `website` field
// as its bot honeypot — the real website URL is therefore named `site` here,
// and `website` stays the hidden honeypot.
export function FitReviewForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");

  function next(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    // Validate only step 1's fields before advancing.
    const step1 = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      '[data-step="1"] input, [data-step="1"] textarea, [data-step="1"] select'
    );
    for (const el of step1) {
      if (!el.reportValidity()) return;
    }
    setStep(2);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phase === "sending") return;
    // The form is noValidate; validate step 2's visible fields by hand.
    const step2 = e.currentTarget.querySelectorAll<HTMLInputElement>('[data-step="2"] input');
    for (const el of step2) {
      if (!el.reportValidity()) return;
    }
    setPhase("sending");
    setError("");
    const d = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const message = [
      "STRAIGHT TALK CALL REQUEST — /custom-field-service-software",
      "",
      `Website:            ${d.site || "—"}`,
      `Contractor type:    ${d.contractorType || "—"}`,
      `On a subscription platform: ${d.usingSt || "—"}`,
      "",
      `Workflow to improve:`,
      d.workflow || "—",
      "",
      `What stays manual today:`,
      d.manual || "—",
      "",
      `Technicians / field users: ${d.techCount || "—"}`,
      `Current software:          ${d.software || "—"}`,
    ].join("\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.name,
          email: d.email,
          phone: d.phone,
          company: d.company,
          website: d.website, // honeypot — empty for people
          message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setError(json.error ?? "Something went wrong."); setPhase("error"); return; }
      track("generate_lead", { form: "custom-field-service-software" });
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
        <p>
          Thank you. We will contact you within one business day to
          arrange your Straight Talk call and confirm who should join. If it&apos;s urgent, call{" "}
          <a href="tel:+13018898546">(301) 889-8546</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="v1-form" onSubmit={submit} noValidate>
      <p className="st-step">STEP {step} OF 2 — {step === 1 ? "YOUR CURRENT DECISION" : "SCALE AND CONTACT"}</p>
      <p className="form-index">WHICH WORKFLOW ARE YOU TRYING TO IMPROVE?</p>

      <div data-step="1" style={step === 1 ? undefined : { display: "none" }}>
        <div className="form-row">
          <label><span className="field-label">Company name <em aria-hidden="true">*</em></span>
            <input name="company" required autoComplete="organization" />
          </label>
          <label><span className="field-label">Website</span>
            <input name="site" type="url" inputMode="url" placeholder="https://" autoComplete="url" />
          </label>
        </div>
        <label><span className="field-label">Type of contractor <em aria-hidden="true">*</em></span>
          <input name="contractorType" required placeholder="Mechanical, electrical, plumbing, GC, other trade…" />
        </label>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="field-label" style={{ padding: 0 }}>Do you run the business on a subscription field-service platform today?</legend>
          <div className="st-radio-row">
            <label><input type="radio" name="usingSt" value="Yes" required /> YES</label>
            <label><input type="radio" name="usingSt" value="No" /> NO</label>
            <label><input type="radio" name="usingSt" value="Evaluating one" /> EVALUATING ONE</label>
          </div>
        </fieldset>
        <label><span className="field-label">Which workflow are you trying to improve? <em aria-hidden="true">*</em></span>
          <textarea name="workflow" rows={3} required
            placeholder="Service-to-invoice, dispatch, certified payroll, project approvals, change work…" />
        </label>
        <label><span className="field-label">What does the current process force your team to do manually?</span>
          <textarea name="manual" rows={3}
            placeholder="Retyping, chasing approvals, reconciling spreadsheets…" />
        </label>
        <button className="button" type="button" onClick={next}>
          Continue <Arrow />
        </button>
      </div>

      <div data-step="2" style={step === 2 ? undefined : { display: "none" }}>
        <div className="form-row">
          <label><span className="field-label">Technicians or field users (optional)</span>
            <input name="techCount" inputMode="numeric" />
          </label>
          <label><span className="field-label">Current software (optional)</span>
            <input name="software" placeholder="QuickBooks, spreadsheets, a field-service app…" />
          </label>
        </div>
        <div className="form-row">
          <label><span className="field-label">Name <em aria-hidden="true">*</em></span>
            <input name="name" required={step === 2} autoComplete="name" />
          </label>
          <label><span className="field-label">Email <em aria-hidden="true">*</em></span>
            <input name="email" type="email" required={step === 2} autoComplete="email" />
          </label>
        </div>
        <label><span className="field-label">Phone <em aria-hidden="true">*</em></span>
          <input name="phone" type="tel" required={step === 2} autoComplete="tel" />
        </label>

        {phase === "error" && <p className="form-error" role="alert">{error}</p>}

        <button className="button" type="submit" disabled={phase === "sending"}>
          {phase === "sending" ? "Sending…" : "Request a Straight Talk call"} <Arrow />
        </button>
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <small className="form-note">
        We reply within one business day with times for the call. Or skip the form and call <a href="tel:+13018898546">(301) 889-8546</a>. It goes to a
        person, not a queue.
      </small>
    </form>
  );
}
