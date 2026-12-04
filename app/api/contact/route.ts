import { NextResponse } from "next/server";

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
    ? `If you'd like to pick a time now, book a 30-minute Straight Talk call here: ${BOOKING_URL}`
    : "We'll reply within one business day with a few times for a 30-minute Straight Talk call.";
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

export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();
  const company = (body.company ?? "").trim();
  const phone = (body.phone ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }
  // Honeypot: a real person leaves this empty.
  if ((body.website ?? "").trim()) return NextResponse.json({ ok: true });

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
      subject: `Website enquiry — ${name}${company ? ` (${company})` : ""}`,
      text: [
        `Name:    ${name}`,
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
  const firstName = name.split(/\s+/)[0].slice(0, 40).replace(/[^\p{L}\p{M}'-]/gu, "") || "there";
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
