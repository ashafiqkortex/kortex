// The counting rule for ChatCounter (index.js), kept free of Workers imports so scripts/chat-guard-unit.mjs can test it.

/** Pure decision, exported for the unit check: counts one in every window, or none if any is full. */
export function decide(state, windows, now) {
  for (const w of windows) {
    const start = Math.floor(now / (w.seconds * 1000));
    const n = state[w.name]?.start === start ? state[w.name].n : 0;
    if (n >= w.max) return { ok: false, window: w.name };
  }
  for (const w of windows) {
    const start = Math.floor(now / (w.seconds * 1000));
    const n = state[w.name]?.start === start ? state[w.name].n : 0;
    state[w.name] = { start, n: n + 1 };
  }
  return { ok: true };
}
