import { ZoomImage } from "./zoom-image";
import { shotImg } from "./work-shot";

// A real screen from a system we built, filled with sample data (live-ready walk, section B). One component
// for every page that shows one: amber frame, the "real screen" bar, click to enlarge, and a caption.
// `shot` is the PNG path under /public/work; the display-size WebP is used inline and the PNG when enlarged.
export const HOT_COLD_CAPTION = "Real screen from the Hot & Cold system, filled with sample data.";
export const SAMPLE_CAPTION = "Real screen, sample data.";

export type ScreenSpec = { shot: string; alt: string; caption?: string; note?: string; className?: string };

export function RealScreen({ shot, alt, caption, note, className }: ScreenSpec) {
  const img = shotImg(shot);
  return (
    <figure className={`rs-fig${className ? ` ${className}` : ""}`}>
      <span className="rs-bar" aria-hidden="true"><i /><i /><i /><span>Real screen · sample data</span></span>
      <ZoomImage src={img.src} full={shot} alt={alt} width={img.width} height={img.height} loading="lazy" />
      <figcaption>{caption ?? SAMPLE_CAPTION}{note && <span className="rs-note"> {note}</span>}</figcaption>
    </figure>
  );
}
