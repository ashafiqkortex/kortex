import Link from "next/link";
import "./home-v2.css";
import { KX2 } from "@/components/v1/kx2";
import { PHONE, PHONE_HREF } from "@/components/v1/nav-data";

// Branded 404 for /v1 (live-ready walk S2): a way back from any wrong or old address.
export const metadata = { title: "Page not found | Kortex", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top" style={{ minHeight: "56vh" }}>
        <p className="kx-eyebrow">404</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>That page isn&rsquo;t here.</h1>
        <p className="lede" style={{ maxWidth: "56ch" }}>
          It may have moved when we rebuilt the site. Start from the problem you want solved, or talk to us.
        </p>
        <div className="ctas" style={{ marginTop: 28 }}>
          <Link className="btn solid" href="/v1/solutions">What we solve</Link>
          <Link className="btn" href="/v1/fit-check">Take the AI + Automation Fit Check</Link>
          <Link className="btn" href="/v1/contact">Request a Straight Talk call</Link>
        </div>
        <p className="note" style={{ marginTop: 22 }}>Or call <a href={PHONE_HREF}>{PHONE}</a>.</p>
      </div>
    </div>
  );
}
