"use client";

import { useEffect, useRef, type RefObject } from "react";

// The site's one zoom lightbox: a native <dialog class="img-zoom">. Esc closes it natively; any click closes it too.
function ZoomDialog({ dref, src, alt, pan, onClose }: {
  dref: RefObject<HTMLDialogElement | null>; src: string; alt: string; pan?: boolean; onClose?: () => void;
}) {
  return (
    <dialog ref={dref} className={pan ? "img-zoom pan" : "img-zoom"} aria-label={`${alt} (enlarged)`}
      onClick={() => dref.current?.close()} onClose={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
      {pan && <span className="img-zoom-hint" aria-hidden="true">Drag to look around · tap to close</span>}
    </dialog>
  );
}

// Click-to-zoom image: renders the inline image plus the lightbox. `full` is the larger file to show enlarged
// (defaults to src); width/height reserve space.
export function ZoomImage({ src, alt, full, width, height, loading }: {
  src: string; alt: string; full?: string; width?: number; height?: number; loading?: "lazy" | "eager";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt={alt} width={width} height={height} loading={loading} onClick={() => ref.current?.showModal()} style={{ cursor: "zoom-in" }} />
    <ZoomDialog dref={ref} src={full ?? src} alt={alt} />
  </>;
}

// The same lightbox, opened by its owner (the home hero, live-ready walk H8): mounted only when asked for, so it costs
// nothing until someone taps a screen. Opens on mount; on close, focus goes back to what opened it. `pan` (phones):
// the screen is shown larger than the viewport and scrolled so `at` (the scene's important region, as fractions of
// the image) is centred; drag to look around, tap to close.
export function ZoomLightbox({ src, alt, pan, at, onClose }: {
  src: string; alt: string; pan?: boolean; at?: [number, number]; onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    const opener = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    const img = d.querySelector("img");
    const centre = () => {
      if (!pan || !at || !img) return;
      d.scrollLeft = at[0] * img.offsetWidth - d.clientWidth / 2;
      d.scrollTop = at[1] * img.offsetHeight - d.clientHeight / 2;
    };
    if (img?.complete) centre(); else img?.addEventListener("load", centre, { once: true });
    return () => { img?.removeEventListener("load", centre); if (!d.isConnected) opener?.focus?.({ preventScroll: true }); };
  }, [pan, at]);
  return <ZoomDialog dref={ref} src={src} alt={alt} pan={pan} onClose={onClose} />;
}
