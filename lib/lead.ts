// One way to send a lead to /api/contact from any form or calculator (live-ready walk F2/S13).
// It adds how long the page has been open, so the route can drop instant bot posts (the time trap),
// and the form's source, so calculators never send a tool name as the visitor's name (F3).
export function postLead(body: Record<string, unknown>, source?: string) {
  const elapsed = typeof performance !== "undefined" ? Math.round(performance.now()) : 0;
  return fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...body, ...(source ? { source } : {}), elapsed: String(elapsed) }),
  });
}
