import Link from "next/link";
import { v1 } from "./paths";
import { PHONE, PHONE_HREF, EMAIL } from "./nav-data";

const COLUMNS = [
  { title: "WHAT WE SOLVE", links: [
    ["/solutions", "What we solve"],
    ["/industries", "Industries"],
    ["/work", "Our work"],
    ["/process", "Our process"],
    ["/ai-agents-for-business", "AI agents"],
    ["/ai-customer-service", "Customer service"],
    ["/ai-receptionist", "Calls and bookings"],
    ["/ai-sdr", "Sales follow-up"],
    ["/answer-engine-optimization", "AI search visibility"],
  ]},
  { title: "CONTRACTORS", links: [
    ["/mep-contractors", "MEP contractors"],
    ["/hvac-operations-software", "HVAC"],
    ["/electrical-contractor-software", "Electrical"],
    ["/plumbing-software", "Plumbing"],
    ["/construction-contractors", "Self-performing trades"],
    ["/builders-and-general-contractors", "Builders and GCs"],
    ["/custom-field-service-software", "Field-service software, built for you"],
    ["/custom-construction-software", "Construction software, built for you"],
    ["/certified-payroll", "Certified payroll"],
  ]},
  { title: "FREE", links: [
    ["/fit-check", "AI + Automation Fit Check"],
    ["/contact", "Straight Talk call"],
    ["/tools", "Free calculators"],
    ["/blog", "Blog"],
  ]},
  { title: "COMPANY", links: [
    ["/about", "About"],
    ["/security", "Security, hosting and data"],
    ["/privacy", "Privacy notice"],
    ["/terms", "Website terms"],
    ["/contact", "Contact"],
    // Search doorways, footer only, never primary nav.
    ["/ai-consultant-washington-dc", "Washington DC AI consulting"],
    ["/ai-agent-development", "AI agent development"],
    ["/ai-employee", "AI employee"],
    ["/best-answering-service", "Choosing an answering service"],
  ]},
] as const;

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

      {COLUMNS.map((col) => (
        <div className="footer-column" key={col.title}>
          <strong>{col.title}</strong>
          {col.links.map(([href, label]) => <Link key={href} href={v1(href)}>{label}</Link>)}
        </div>
      ))}

      {/* NAP must match the Google Business Profile character for character —
          that consistency plus sameAs is what moves the brand SERP. */}
      <div className="footer-trust">
        <strong>CONTACT KORTEX</strong>
        <a href={PHONE_HREF}>{PHONE}</a>
        <address>6604 Millwood Rd<br />Bethesda, MD 20817</address>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div>
          <a href="https://www.linkedin.com/company/kortexconsulting">LinkedIn</a>
          <a href="https://www.google.com/search?q=Kortex+Consulting+Bethesda">Google Business Profile</a>
        </div>
      </div>

      <span className="copyright">© 2026 KORTEX</span>
    </footer>
  );
}
