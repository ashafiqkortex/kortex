import SHOTS from "./work-shots.json";

// The image to show for a work screenshot: its display-size WebP with its real width and height
// (so the space is reserved before it loads), or the PNG itself if no WebP was made for it.
// The PNG stays the "open full size" target. Regenerate with: node scripts/make-work-webp.mjs
const MAP = SHOTS as Record<string, { webp: string; w: number; h: number }>;

export function shotImg(src: string): { src: string; width?: number; height?: number } {
  const s = MAP[src];
  return s ? { src: s.webp, width: s.w, height: s.h } : { src };
}
