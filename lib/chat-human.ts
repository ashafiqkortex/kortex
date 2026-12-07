// Human check for the site chat (Cloudflare Turnstile, invisible / managed). Server side of the flow in
// app/api/chat/route.ts; the browser side is components/v1/chat-human.ts. Free, Cloudflare-native.
// Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/ (checked 6 Dec 2026):
// POST the token to siteverify with the secret; tokens are at most 2048 characters, valid for 300 seconds and
// single use (a replay comes back "timeout-or-duplicate").
//
// Switch: on only when the Worker has BOTH TURNSTILE_SITE_KEY (public) and TURNSTILE_SECRET_KEY (secret).
// Either missing: the chat behaves exactly as it did before the check existed.
// The secret is only ever sent to siteverify. Nothing here logs it, the token or the visitor's address.

export const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
export const MAX_TOKEN_CHARS = 2048;
/** The action name the browser renders the widget with; siteverify echoes it back and it must match. */
export const HUMAN_ACTION = "chat";
const VERIFY_TIMEOUT_MS = 5000;

export type HumanResult = "verified" | "failed" | "missing" | "error";

export const humanCheckOn = (siteKey?: string, secret?: string) => !!(siteKey && secret);

/** A token the browser sent, if it has a sane shape; null otherwise (counted as missing). */
export function readToken(raw: unknown): string | null {
  return typeof raw === "string" && raw.length > 0 && raw.length <= MAX_TOKEN_CHARS ? raw : null;
}

/**
 * Asks siteverify once (no retries: a token is single use). "verified" only on success with the expected action;
 * "failed" on any refusal; "error" when siteverify can't be reached or answers nonsense. Callers fail closed on
 * both "failed" and "error".
 */
export async function verifyHuman(
  token: string,
  secret: string,
  ip: string | null,
  fetchFn: typeof fetch = fetch,
): Promise<HumanResult> {
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetchFn(SITEVERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS) });
    if (!r.ok) return "error";
    const j = (await r.json()) as { success?: unknown; action?: unknown };
    if (j.success !== true) return "failed";
    // The action is set by the widget; a token minted for another form on another page is not accepted here.
    return j.action === undefined || j.action === "" || j.action === HUMAN_ACTION ? "verified" : "failed";
  } catch {
    return "error";
  }
}
