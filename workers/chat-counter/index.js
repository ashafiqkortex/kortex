// Atomic counters for the site chat (app/api/chat/route.ts): a Cloudflare Durable Object.
//
// Why a separate Worker (5 Dec 2026): a Durable Object runs one request at a time per name, so "check, then
// count" can't be raced by concurrent requests the way the old cache read/write could. The class lives here,
// not in the site's own Worker, because Cloudflare does not create version (preview) URLs for a Worker that
// implements a Durable Object, and a new class needs `wrangler deploy` (production) to apply its migration:
// either would break the branch previews the site is tested on. The site only BINDS to this class
// (wrangler.jsonc "durable_objects", script_name "kortex-chat-counter"), which needs neither.
//
// Deploy (only when this file changes): npx wrangler deploy --config workers/chat-counter/wrangler.jsonc
// Undo: remove the binding from wrangler.jsonc (the chat then hands every question to the team), then
//       npx wrangler delete --name kortex-chat-counter
import { DurableObject } from "cloudflare:workers";
import { decide } from "./decide.js";

/**
 * One instance per name: "v:<visitor hash>" for one visitor, "global" for the all-visitors ceiling.
 * take() checks every window and counts one only if all of them have room, in a single step nothing else
 * can interleave with. Windows are fixed (UTC minute, day, hour). Storage clears itself after a quiet spell.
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

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

// No public address (workers_dev off, no routes); this answers nothing if reached.
const worker = { fetch: () => new Response("Not found", { status: 404 }) };
export default worker;
