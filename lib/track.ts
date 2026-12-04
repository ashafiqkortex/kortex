// One way to send a Google Analytics event. Safe when the tag is blocked or not loaded.
// Event names follow GA4's recommended names where one exists (generate_lead), so they can be
// marked as key events in GA without renaming. Never pass personal data (names, emails, phones).
export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  try { gtag?.("event", event, params); } catch { /* analytics must never break the page */ }
}
