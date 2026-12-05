import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Delivery is via Resend when RESEND_API_KEY is set; the visitor then gets a confirmation
// with the booking link (BOOKING_URL). Any failure logs the full enquiry to Workers Logs. Without it this route
// returns 503 and the form tells the visitor to call instead — deliberately.
// The previous form faked success with a timer and delivered nothing, which
// loses leads silently. A visible failure is recoverable; a silent one is not.
const TO = process.env.CONTACT_TO ?? "hello@kortexconsulting.com";
const FROM = process.env.CONTACT_FROM ?? "Kortex <hello@kortexconsulting.com>";
// Booking page for the Straight Talk call (Cal.com). Set in Cloudflare once the page exists.
const BOOKING_URL = process.env.BOOKING_URL ?? "";

// The visitor's confirmation. It never repeats anything the visitor typed, so the form
// cannot be used to send someone else a message of an attacker's choosing.
function confirmation(firstName: string) {
  const book = BOOKING_URL
    ? `If you'd like to pick a time now, book your free 30-minute Straight Talk call here: ${BOOKING_URL}`
    : "We'll reply within one business day with times for your free 30-minute Straight Talk call.";
  return [
    `Hi ${firstName},`,
    "",
    "Thanks for getting in touch. Your message reached us, and a person will read it.",
    "",
    book,
    "",
    "The call is free. We listen first, and you leave with a short roadmap of what is worth automating, whether or not you work with us.",
    "",
    "Kortex",
    "hello@kortexconsulting.com · (301) 889-8546",
  ].join("\n");
}

// Abuse protection without new accounts (live-ready walk F2, 5 Dec 2026):
//  - honeypot field and a time trap (a person needs more than a couple of seconds on the page),
//  - length limits on every field,
//  - per-IP limits: the Workers Rate Limiting binding the site chat already declares (CHAT_RATE_LIMITER, keyed
//    "contact:" so the counters stay separate), backed by a data-centre cache counter (5 a minute, 20 a day),
//  - at most one confirmation email per address per 24 hours, so the form cannot flood a stranger's inbox.
// A bot gets the same "ok" a person gets, so it learns nothing.
const LIMITS = { name: 120, company: 120, phone: 40, email: 254, message: 5000 } as const;
const MIN_MS_ON_PAGE = 2500;
const SOURCES: Record<string, string> = { "missed-calls": "missed-call calculator", "rent-vs-own": "rent vs own calculator" };
type RateLimiter = { limit(o: { key: string }): Promise<{ success: boolean }> };

async function sha(s: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 24);
}

const mem = new Map<string, number>();
// Counts one more for this key in this time bucket and returns the new count. Best effort: the cache is per data
// centre and the memory per isolate, so this is a backstop, not an exact meter.
async function bump(bucket: string, id: string, ttl: number): Promise<number> {
  const k = `${bucket}:${id}`;
  let n = (mem.get(k) ?? 0) + 1;
  try {
    const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
    if (cache) {
      const url = `https://site-contact-limit.invalid/${bucket}/${id}`;
      const hit = await cache.match(url);
      n = Math.max(n, (hit ? Number(await hit.text()) || 0 : 0) + 1);
      await cache.put(url, new Response(String(n), { headers: { "Cache-Control": `max-age=${ttl}` } }));
    }
  } catch { /* best effort */ }
  if (mem.size > 5000) mem.clear();
  mem.set(k, n);
  return n;
}

export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v : "").trim();
  const source = SOURCES[str(body.source)] ? str(body.source) : "";
  const name = str(body.name);
  const email = str(body.email);
  const message = str(body.message);
  const company = str(body.company);
  const phone = str(body.phone);

  // Calculators send no name (F3); every other form needs one.
  if ((!name && !source) || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  }
  if (name.length > LIMITS.name || company.length > LIMITS.company || phone.length > LIMITS.phone
    || email.length > LIMITS.email || message.length > LIMITS.message) {
    return NextResponse.json({ error: "That's longer than the form takes. Please shorten it, or call (301) 889-8546." }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }
  // Honeypot: a real person leaves this empty. Time trap: a person is on the page for more than a moment.
  if (str(body.website)) return NextResponse.json({ ok: true });
  const elapsed = Number(str(body.elapsed));
  if (Number.isFinite(elapsed) && str(body.elapsed) && elapsed < MIN_MS_ON_PAGE) return NextResponse.json({ ok: true });

  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ipHash = await sha(`site-contact:${ip}`);
  const tooMany = NextResponse.json(
    { error: "That's a lot of messages in a short time. Please call (301) 889-8546 — it goes to a person." },
    { status: 429 },
  );
  try {
    const { env } = getCloudflareContext();
    const rl = (env as unknown as { CHAT_RATE_LIMITER?: RateLimiter }).CHAT_RATE_LIMITER;
    if (rl && !(await rl.limit({ key: `contact:${ipHash}` })).success) return tooMany;
  } catch { /* outside Workers (local dev): the counters below still apply */ }
  const now = new Date().toISOString();
  if ((await bump(`m${now.slice(0, 16)}`, ipHash, 120)) > 5) return tooMany;
  if ((await bump(`d${now.slice(0, 10)}`, ipHash, 86400)) > 20) return tooMany;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set — enquiry kept here only:", { name, email, company, phone, message });
    return NextResponse.json(
      { error: "We couldn't send that just now. Please call (301) 889-8546 — it goes to a person." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: source ? `Website enquiry: ${SOURCES[source]}` : `Website enquiry — ${name}${company ? ` (${company})` : ""}`,
      text: [
        name ? `Name:    ${name}` : `Source:  ${SOURCES[source]}`,
        `Email:   ${email}`,
        company ? `Company: ${company}` : null,
        phone ? `Phone:   ${phone}` : null,
        "",
        message,
      ].filter(Boolean).join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend rejected the send — enquiry kept here only:", res.status, await res.text(), { name, email, company, phone, message });
    return NextResponse.json(
      { error: "We couldn't send that just now. Please call (301) 889-8546 — it goes to a person." },
      { status: 502 },
    );
  }
  // Confirmation to the visitor. A failure here must not fail the enquiry, which already arrived.
  // At most one per address per 24 hours (F2); the enquiry itself always reaches us.
  const firstName = name.split(/\s+/)[0].slice(0, 40).replace(/[^\p{L}\p{M}'-]/gu, "") || "there";
  if ((await bump("ack", await sha(`ack:${email.toLowerCase()}`), 86400)) > 1) return NextResponse.json({ ok: true });
  try {
    const ack = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [email],
        reply_to: TO,
        subject: "We have your message — Kortex",
        text: confirmation(firstName),
      }),
    });
    if (!ack.ok) console.error("[contact] confirmation not sent:", ack.status, await ack.text());
  } catch (err) {
    console.error("[contact] confirmation not sent:", err);
  }
  return NextResponse.json({ ok: true });
}
