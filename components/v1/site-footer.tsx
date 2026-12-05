import Link from "next/link";
import { v1 } from "./paths";
import { PHONE, PHONE_HREF, EMAIL, FOOTER, FOOTER_BOTTOM, SOCIAL } from "./nav-data";

// Built from the same NAV data as the header (live-ready walk S10), so a page added to the menu
// appears here too, under the same name.
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="brand" href="/v1" aria-label="Kortex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/kortex-lockup-horizontal-field.svg" alt="Kortex" width={151} height={36} />
        </Link>
        <p>Custom AI + Automation platforms, built around your business and owned by you.</p>
      </div>

      {FOOTER.map((col) => (
        <div className="footer-column" key={col.title}>
          <strong>{col.title}</strong>
          {col.links.map((l) => <Link key={l.href + l.label} href={v1(l.href)}>{l.label}</Link>)}
        </div>
      ))}

      {/* NAP must match the Google Business Profile character for character. */}
      <div className="footer-trust">
        <strong>CONTACT KORTEX</strong>
        <a href={PHONE_HREF}>{PHONE}</a>
        <address>6604 Millwood Rd<br />Bethesda, MD 20817</address>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div>
          {SOCIAL.map((s) => <a key={s.href} href={s.href} data-social={s.name.toLowerCase()} rel="me noopener" target="_blank">{s.name}</a>)}
        </div>
      </div>

      <nav className="footer-bottom" aria-label="Legal and guides">
        {FOOTER_BOTTOM.map((l) => <Link key={l.href} href={v1(l.href)}>{l.label}</Link>)}
      </nav>

      <span className="copyright">© 2026 KORTEX</span>
    </footer>
  );
}
