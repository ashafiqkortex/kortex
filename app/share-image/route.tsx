import { ImageResponse } from "next/og";
import { LOCKUP_SVG } from "@/lib/brand-lockup";

// The link-preview image for every page (live-ready walk B1): the official lockup on charcoal #1C1D1F with
// amber #F0A020, the home headline, and an optional section kicker (?k=). Built from the real logo and
// plain shapes only; no photos, no generated art.
const ALLOWED = new Set(["What we solve", "Industries", "Our work", "Client story", "Field notes", "Free tools", "How we build it", "How we work", "How we build", "Working with us"]);
const LOGO = `data:image/svg+xml;base64,${btoa(LOCKUP_SVG)}`;

export function GET(req: Request) {
  const k = new URL(req.url).searchParams.get("k");
  const kicker = k && ALLOWED.has(k) ? k : null;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1C1D1F", color: "#F2F0EA", padding: "72px 80px", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "#F0A020", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} width={302} height={72} alt="Kortex" />
          {kicker && <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, textTransform: "uppercase", color: "#F0A020", border: "2px solid #F0A020", borderRadius: 999, padding: "10px 24px" }}>{kicker}</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>AI + Automation that knows your business.</div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, color: "#F0A020", marginTop: 6 }}>Built as a platform you own.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#A8A9AB" }}>
          <span>kortexconsulting.com</span>
          <span>(301) 889-8546</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800", "X-Robots-Tag": "noindex" } },
  );
}
