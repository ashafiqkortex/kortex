import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import "../home-v2.css";
import "./legal.css";
import { KX2 } from "@/components/v1/kx2";

// Privacy notice (owner's yes, 5 Dec 2026). Written from what the site's code does, checked 5 Dec:
//  - forms post to /api/contact, which emails the enquiry through Resend to our mailbox (no database);
//  - the /v1 Fit Check and calculators run in the browser; "Send my numbers" uses /api/contact;
//  - the /v1 "Ask Kortex" chat (app/api/chat) and the older pages' AI diagnostic and case-study chat send the typed
//    text to Anthropic to answer; the chat logs only counts and refusal reasons, never the text or the IP address;
//  - Google Analytics 4 (lib/track.ts sends no names, emails or phones) and Cloudflare (hosting, security, web analytics);
//  - the WhatsApp button opens WhatsApp.
// Retention periods below are commitments set on the owner's yes; change them here if the practice changes.
export const metadata: Metadata = withShare({
  title: "Privacy notice | Kortex",
  description: "What the Kortex website collects, why, where it goes, how long it is kept, and how to ask us to see or delete it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/privacy" },
});

const UPDATED = "December 5, 2026";

const HEADS = ["When", "What", "Why", "Where it goes"];

const ROWS: [string, string, string, string][] = [
  ["You send a form (contact, “Request a Straight Talk call”, or a calculator)", "Name and email; optionally company, phone and your message", "To reply and arrange a call", "Emailed to our business mailbox through our email provider (Resend)"],
  ["You choose “Send my numbers to Kortex” on a calculator", "The numbers you entered and your email address", "To send you the breakdown and follow up if you ask", "Same as a form"],
  ["You use the Fit Check or a calculator without sending", "Your answers and numbers", "To show your result on screen", "Your answers stay in your browser. For the Fit Check, we record only that it was completed, in Google Analytics"],
  ["You use the “Ask Kortex” chat assistant, or the AI diagnostic or case-study chat on our older pages", "The text you type", "To generate the answer on screen", "Sent to our AI provider (Anthropic) to produce the answer. We don’t save it; for the chat assistant we keep only counts, such as how many questions were answered or turned away"],
  ["You browse the site", "Pages viewed, clicks on buttons such as call or request, device and browser type, approximate location", "To see which pages help visitors", "Google Analytics and Cloudflare Web Analytics. We don’t send names, emails or phone numbers to analytics"],
  ["Any visit", "IP address and request details", "Security and keeping the site running", "Our hosting and security provider (Cloudflare)"],
  ["You use “Chat on WhatsApp”", "What you send in WhatsApp", "To reply to you", "WhatsApp (Meta), under its own terms"],
];

export default function PrivacyPage() {
  return (
    <div className={KX2}>
      <div className="wrap sec kx-top lg">
        <p className="kx-eyebrow">Privacy notice · updated {UPDATED}</p>
        <h1 style={{ fontSize: "clamp(36px,4.4vw,60px)" }}>What this website collects, and why.</h1>
        <p className="lede" style={{ maxWidth: "62ch" }}>
          Kortex Consulting, 6604 Millwood Rd, Bethesda, MD 20817 (&ldquo;Kortex&rdquo;, &ldquo;we&rdquo;). This notice covers this
          website. Systems we build for clients are covered by the agreement for that engagement; see{" "}
          <Link href="/v1/security">Security, hosting and data</Link>.
        </p>

        <h2>What we collect, and where it goes</h2>
        <div className="lg-table" role="region" aria-label="What we collect" tabIndex={0}>
          <table>
            <thead><tr>{HEADS.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-l={HEADS[i]}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>

        <h2>Cookies</h2>
        <p>
          If you use the &ldquo;Ask Kortex&rdquo; chat assistant, we set one cookie that keeps your conversation together for up to
          two hours. It holds a random code, nothing about you, and it is only used by the chat. Google Analytics sets its own
          cookies to count visits; you can block them with your browser&rsquo;s settings.
        </p>

        <h2>What we don&rsquo;t do</h2>
        <p>We don&rsquo;t sell personal information, and we don&rsquo;t share it for cross-context behavioral advertising. We don&rsquo;t use advertising pixels on this site.</p>

        <h2>How long we keep it</h2>
        <ul className="check">
          <li>Inquiries and form messages: up to 24 months after our last contact with you, then deleted, unless they become part of a client engagement.</li>
          <li>Analytics: event data is kept for up to 14 months in Google Analytics.</li>
          <li>Server and security logs: as kept by Cloudflare under its own policies.</li>
        </ul>

        <h2>Your choices and rights</h2>
        <p>
          You can ask us to show you, correct or delete what we hold about you by emailing{" "}
          <a href="mailto:hello@kortexconsulting.com?subject=Privacy%20request">hello@kortexconsulting.com</a>. We reply within 30
          days. Residents of states with consumer privacy laws, such as California, Virginia and Colorado, have these rights by law;
          we honor the same requests from anyone. You can block analytics with your browser&rsquo;s settings or extensions.
        </p>

        <h2>Children</h2>
        <p>This website is for businesses and is not directed to children under 13.</p>

        <h2>Changes</h2>
        <p>If this notice changes, we update it here and change the date at the top.</p>

        <p className="lg-foot">Questions: <a href="mailto:hello@kortexconsulting.com">hello@kortexconsulting.com</a> · See also our <Link href="/v1/terms">website terms</Link>.</p>
      </div>
    </div>
  );
}
