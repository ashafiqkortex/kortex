import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import Link from "next/link";
import { POSTS } from "@/lib/blog";
import { Arrow } from "@/components/v1/icons";
import "./blog.css";
import { KXT } from "@/components/v1/kxt";

const SITE = "https://kortexconsulting.com";
const slugify = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


export const metadata: Metadata = withShare({
  title: "Field notes — Kortex",
  description:
    "Notes on AI + Automation for owners: where AI earns its place, where plain automation does the job, build versus buy, and what off-the-shelf really costs.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/blog` },
});

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export default function V1BlogIndex() {
  const posts = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  const [lead, ...rest] = posts;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE}/blog`,
    name: "Kortex field notes",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.metaDescription,
      datePublished: p.date,
      url: `${SITE}/blog/${p.slug}`,
    })),
  };

  return (
    <div className={KXT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="blog-hero">
        <div className="grid-overlay" />
        <p className="eyebrow"><span /> FIELD NOTES</p>
        <h1>What we learn building these systems.</h1>
        <p className="blog-lede">
          Written for owners, not for search engines. Where AI earns its place, where plain
          automation does the job, and what off-the-shelf really costs once it is in.
        </p>
      </section>

      <section className="blog-body section-pad">
        <Link className="blog-lead-card" href={`/v1/blog/${lead.slug}`}>
          <div className="blog-lead-meta">
            <span className="tag">{lead.category}</span>
            <span>{formatDate(lead.date)}</span>
            <span>{lead.readingTime}</span>
          </div>
          <h2>{lead.title}</h2>
          <p>{lead.excerpt}</p>
          <span className="blog-read">Read it <Arrow /></span>
        </Link>

        <nav className="cat-nav" aria-label="Categories">
          {[...new Set(POSTS.map((p) => p.category))].map((c) => (
            <Link key={c} href={`/v1/blog/category/${slugify(c)}`}>{c}</Link>
          ))}
        </nav>

        <div className="blog-grid">
          {rest.map((p) => (
            <Link className="blog-card" key={p.slug} href={`/v1/blog/${p.slug}`}>
              {/* Cover: the post's own in-house diagram (live-ready walk L3). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="blog-card-cover" src={p.hero} alt="" loading="lazy" width={1600} height={800} />
              <div className="blog-card-meta">
                <span className="tag">{p.category}</span>
                <span>{p.readingTime}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <span className="blog-card-date">{formatDate(p.date)}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
