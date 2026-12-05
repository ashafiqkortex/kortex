"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

// Counts the clicks that start a conversation, site-wide, without editing every button:
// call bookings (contact page or the booking link), phone and email links, and social profile links.
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const page = window.location.pathname;
      const social = a.dataset.social; // footer profile links (nav-data SOCIAL), live-ready walk S12
      if (social) track("social_click", { page, network: social });
      else if (href.startsWith("tel:")) track("phone_click", { page });
      else if (href.startsWith("mailto:")) track("email_click", { page });
      else if (/cal\.com\//.test(href)) track("book_call_click", { page, target: "booking" });
      else if (/^\/v1\/contact\/?$/.test(href)) track("book_call_click", { page, target: "contact" });
      else if (/^\/v1\/fit-check\/?$/.test(href)) track("fit_check_start_click", { page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
