// Atomic counters for the site chat (app/api/chat/route.ts), plus the owner's daily email digest of it.
// A Cloudflare Durable Object and a daily cron, in their own Worker.
//
// Why a separate Worker (5 Dec 2026): a Durable Object runs one request at a time per name, so "check, then
// count" can't be raced by concurrent requests the way the old cache read/write could. The class lives here,
// not in the site's own Worker, because Cloudflare does not create version (preview) URLs for a Worker that
// implements a Durable Object, and a new class needs `wrangler deploy` (production) to apply its migration:
// either would break the branch previews the site is tested on. The site only BINDS to this class
// (wrangler.jsonc "durable_objects", script_name "kortex-chat-counter"), which needs neither.
//
// Daily digest (5 Dec 2026): the chat sends one event per message to the "stats" instance (record()), which keeps
// per-UTC-day totals only (aggregate.js; no text, no IPs; 90 days). The cron in wrangler.jsonc (12:00 UTC) emails
// yesterday's totals, month-to-date and the budget outlook (digest.js) through Resend. Setup: SETUP.md.
//
// Deploy (only when this folder changes): Workers Builds on push (SETUP.md), or
//   npx wrangler deploy --config workers/chat-counter/wrangler.jsonc
// Undo: remove the binding from wrangler.jsonc (the chat then hands every question to the team), then
//       npx wrangler delete --name kortex-chat-counter
import { DurableObject } from "cloudflare:workers";
import { decide } from "./decide.js";
import { sanitize, applyEvent, emptyDay, dayKey, daysToPrune, monthDays } from "./aggregate.js";
import { renderDigest } from "./digest.js";

const STATS = "stats";
const DIGEST_TO_DEFAULT = "ashafiq@kortexconsulting.com";
const DIGEST_FROM_DEFAULT = "Kortex <hello@kortexconsulting.com>"; // same sender as app/api/contact/route.ts

/**
 * One instance per name: "v:<visitor hash>" for one visitor, "global" for the all-visitors ceiling, "stats" for
 * the digest totals. take() checks every window and counts one only if all of them have room, in a single step
 * nothing else can interleave with. Windows are fixed (UTC minute, day, hour). Counter storage clears itself
 * after a quiet spell (alarm); the stats instance never sets an alarm and prunes by day instead.
 */
export class ChatCounter extends DurableObject {
  /** @param {{ name: string, seconds: number, max: number }[]} windows */
  async take(windows) {
    return this.ctx.blockConcurrencyWhile(async () => {
      const now = Date.now();
      /** @type {Record<string, { start: number, n: number }>} */
      const state = (await this.ctx.storage.get("w")) ?? {};
      const result = decide(state, windows, now);
      if (result.ok) {
        await this.ctx.storage.put("w", state);
        const longest = Math.max(...windows.map((w) => w.seconds));
        await this.ctx.storage.setAlarm(now + (longest + 60) * 1000);
      }
      return result;
    });
  }

  /** One chat event (lib/chat-events.ts) added to today's totals. Returns false for anything malformed. */
  async record(event) {
    const e = sanitize(event);
    if (!e) return false;
    return this.ctx.blockConcurrencyWhile(async () => {
      const day = dayKey(Date.now());
      const existing = await this.ctx.storage.get(`d:${day}`);
      await this.ctx.storage.put(`d:${day}`, applyEvent(existing ?? emptyDay(day), e));
      if (!existing) await this.prune(day); // once a day, on the day's first event
      return true;
    });
  }

  /** The stored totals for these days (missing days come back as null). */
  async days(list) {
    const got = await this.ctx.storage.get(list.map((d) => `d:${d}`));
    return list.map((d) => got.get(`d:${d}`) ?? null);
  }

  /** Deletes days older than 90 days before `today`. Returns how many were deleted. */
  async prune(today = dayKey(Date.now())) {
    const keys = [...(await this.ctx.storage.list({ prefix: "d:" })).keys()];
    const old = daysToPrune(keys, today);
    for (let i = 0; i < old.length; i += 128) await this.ctx.storage.delete(old.slice(i, i + 128));
    return old.length;
  }

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

const stats = (env) => env.CHAT_COUNTER.get(env.CHAT_COUNTER.idFromName(STATS));
const budget = (env) => {
  const n = Number(env.MONTHLY_BUDGET_USD ?? 20);
  return Number.isFinite(n) && n > 0 ? n : 20;
};

/** Yesterday's digest (or `day`'s), from the stored totals. */
export async function buildDigest(env, day) {
  const month = monthDays(day);
  const totals = await stats(env).days(month);
  return renderDigest({ day, yesterday: totals[totals.length - 1], month: totals, budgetUsd: budget(env) });
}

async function sendDigest(env, scheduledTime) {
  const day = dayKey(scheduledTime - 86400_000);
  await stats(env).prune(dayKey(scheduledTime));
  const d = await buildDigest(env, day);
  if (!env.RESEND_API_KEY) {
    console.error(JSON.stringify({ evt: "chat_digest", ok: false, reason: "no RESEND_API_KEY", day, subject: d.subject }));
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.DIGEST_FROM || DIGEST_FROM_DEFAULT, to: [env.DIGEST_TO || DIGEST_TO_DEFAULT], subject: d.subject, html: d.html, text: d.text }),
  });
  console.log(JSON.stringify({ evt: "chat_digest", ok: res.ok, status: res.status, day }));
  // A failed send fails the cron run, so it shows as an error under the Worker's Cron Events.
  if (!res.ok) throw new Error(`Resend rejected the digest: ${res.status} ${(await res.text()).slice(0, 300)}`);
}

// Constant-time comparison of two strings (for the preview token).
function same(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

const notFound = () => new Response("Not found", { status: 404 });

// No public address (workers_dev off, no routes). The only path is the digest preview, and only when the
// DIGEST_PREVIEW_TOKEN secret is set and sent as "Authorization: Bearer <token>"; otherwise everything is 404.
const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/digest-preview" || !env.DIGEST_PREVIEW_TOKEN) return notFound();
    const auth = request.headers.get("Authorization") ?? "";
    if (!same(auth, `Bearer ${env.DIGEST_PREVIEW_TOKEN}`)) return notFound();
    const day = url.searchParams.get("day") ?? dayKey(Date.now() - 86400_000);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(Date.parse(day))) return new Response("day must be YYYY-MM-DD", { status: 400 });
    const d = await buildDigest(env, day);
    const asText = url.searchParams.get("format") === "text";
    return new Response(asText ? `Subject: ${d.subject}\n\n${d.text}` : d.html, {
      headers: { "Content-Type": asText ? "text/plain; charset=utf-8" : "text/html; charset=utf-8", "Cache-Control": "no-store" },
    });
  },
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(sendDigest(env, controller.scheduledTime));
  },
};
export default worker;
