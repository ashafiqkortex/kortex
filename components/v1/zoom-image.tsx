"use client";

import { useRef } from "react";

// Click-to-zoom image: renders the inline image plus a native <dialog>
// lightbox. Esc closes it natively; any click closes it too. `full` is the
// larger file to show enlarged (defaults to src); width/height reserve space.
export function ZoomImage({ src, alt, full, width, height, loading }: {
  src: string; alt: string; full?: string; width?: number; height?: number; loading?: "lazy" | "eager";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt={alt} width={width} height={height} loading={loading} onClick={() => ref.current?.showModal()} style={{ cursor: "zoom-in" }} />
    <dialog ref={ref} className="img-zoom" aria-label={`${alt} (enlarged)`} onClick={() => ref.current?.close()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={full ?? src} alt={alt} loading="lazy" />
    </dialog>
  </>;
}
