// Browser side of the chat's human check (Cloudflare Turnstile, invisible / managed). Server side and the switch:
// lib/chat-human.ts. Only used when /api/chat hands the panel a public site key, and only once the panel is open:
// Turnstile's script is fetched then, never with the page, so it costs nothing on page speed.
// Docs (6 Dec 2026): https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
// Explicit render with execution "execute" (the challenge runs only when we ask) and appearance
// "interaction-only" (nothing is shown unless Cloudflare needs the visitor to click). Tokens are single use and
// live 300 seconds, so one is taken right before it is sent and any older than FRESH_MS is replaced.

type Turnstile = {
  render(el: HTMLElement, o: Record<string, unknown>): string;
  execute(id: string): void;
  reset(id: string): void;
  remove(id: string): void;
};

const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const FRESH_MS = 240_000; // under the 300 s life, with room for the request to arrive
const WAIT_MS = 45_000; // a managed challenge may ask for a click; after this the message goes without a token

let script: Promise<Turnstile> | null = null;
function loadTurnstile(): Promise<Turnstile> {
  const w = window as unknown as { turnstile?: Turnstile };
  if (w.turnstile) return Promise.resolve(w.turnstile);
  script ??= new Promise<Turnstile>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = () => (w.turnstile ? resolve(w.turnstile) : reject(new Error("no turnstile")));
    s.onerror = () => { s.remove(); reject(new Error("turnstile blocked")); };
    document.head.appendChild(s);
  }).catch((e) => { script = null; throw e; });
  return script;
}

export type HumanCheck = { prepare(): void; take(): Promise<string | null>; dispose(): void };

export function createHumanCheck(siteKey: string, container: HTMLElement, action: string): HumanCheck {
  let ts: Turnstile | null = null;
  let id: string | null = null;
  let token: { v: string; at: number } | null = null;
  let running: Promise<string | null> | null = null;
  let settle: ((t: string | null) => void) | null = null;
  let gone = false;

  const finish = (t: string | null) => { const f = settle; settle = null; running = null; f?.(t); };

  const run = (): Promise<string | null> => {
    running ??= new Promise<string | null>((resolve) => {
      settle = resolve;
      const timer = window.setTimeout(() => finish(null), WAIT_MS);
      const done = settle;
      settle = (t) => { window.clearTimeout(timer); done(t); };
      loadTurnstile().then((t) => {
        if (gone) return finish(null);
        ts = t;
        if (!id) {
          id = t.render(container, {
            sitekey: siteKey,
            action,
            execution: "execute",
            appearance: "interaction-only",
            callback: (v: string) => { token = { v, at: Date.now() }; finish(v); },
            "error-callback": () => { finish(null); },
            "expired-callback": () => { token = null; },
            "timeout-callback": () => { finish(null); },
          });
        } else {
          t.reset(id); // a used, expired or failed widget gets a clean run
        }
        t.execute(id);
      }).catch(() => finish(null));
    });
    return running;
  };

  return {
    /** Starts getting a token in the background (panel opened), so the first message doesn't wait for it. */
    prepare() { if (!token && !running) void run(); },
    /** A fresh, unused token, or null if none could be had (the server then hands over to the team). */
    async take() {
      if (!token || Date.now() - token.at > FRESH_MS) { token = null; await run(); }
      const t = token as { v: string; at: number } | null;
      token = null; // single use
      return t?.v ?? null;
    },
    dispose() {
      gone = true;
      finish(null);
      try { if (ts && id) ts.remove(id); } catch { /* already gone */ }
      id = null;
    },
  };
}
