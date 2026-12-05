"use client";

import { useEffect, useState } from "react";

/**
 * Floating WhatsApp inquiry button — /v1 version of the root-layout widget.
 *
 * The design system hides the old site's Tailwind button on /v1 pages (it is
 * styled with the old theme's tokens); this one is plain CSS on the Field
 * Industrial system. WhatsApp's own green stays — it is a third-party
 * affordance and recognizability is the whole point of it. Mounted by
 * app/v1/layout.tsx; styles live in design-system.css under .wa-float.
 */

const PHONE = "13018898546"; // (301) 889-8546 — digits only, no +, for wa.me
const MESSAGE =
  "Hi Kortex — I'd like to talk about an AI + Automation platform for my company.";

const HREF = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

function trackClick() {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", "whatsapp_click", {
    event_category: "engagement",
    event_label: "floating_button_v1",
  });
}

// Live-ready walk S5: on phones the button must never sit on top of what someone is reading or typing.
// Under 768px it is 44px. Under 1280px (gutters too narrow to sit clear of the content) it stays away while the first screen is in view (the page's own call-to-action
// sits there and must not be covered at load), it slides away while the page scrolls down (back on scroll
// up), and it hides while a form is on screen. The page keeps room at the bottom for it (design-system.css).
// The Ask Kortex launcher, when on, follows the same state (chat-launcher.css).
function useTucked() {
  // Starts tucked so a phone or tablet never shows it over the first screen before the page script runs (the
  // tucked style applies only under 1280px).
  const [tucked, setTucked] = useState(true);
  useEffect(() => {
    // Below 1280px the page's side gutter is too narrow for the button to sit clear of the content.
    const phone = window.matchMedia("(max-width: 1279px)");
    let lastY = window.scrollY, down = false, overForm = false;
    const atTop = () => window.scrollY < window.innerHeight * 0.6;
    const apply = () => setTucked(phone.matches && (atTop() || down || overForm));
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 8) { down = y > lastY && y > 120; lastY = y; }
      apply();
    };
    apply();
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }
      overForm = seen.size > 0; apply();
    }, { threshold: 0.15 });
    document.querySelectorAll("main form").forEach((f) => io.observe(f));
    window.addEventListener("scroll", onScroll, { passive: true });
    phone.addEventListener("change", apply);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); phone.removeEventListener("change", apply); };
  }, []);
  return tucked;
}

export function WhatsAppButton() {
  const tucked = useTucked();
  return (
    <a
      className={`wa-float${tucked ? " is-tucked" : ""}`}
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      aria-label="Chat with Kortex on WhatsApp"
    >
      <span className="wa-label">Chat on WhatsApp</span>
      <span className="wa-circle" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </span>
    </a>
  );
}
