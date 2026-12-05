import Link from "next/link";

// 404 for root addresses (live-ready walk S2). The new site lives under /v1, so every way back points there.
export const metadata = { title: "Page not found | Kortex", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <p className="text-sm uppercase tracking-widest opacity-70">404</p>
      <h1 className="mt-4 text-4xl font-semibold">That page isn&rsquo;t here.</h1>
      <p className="mt-4 text-lg opacity-80">It may have moved when we rebuilt the site. Start from the problem you want solved, or talk to us.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="rounded-md border px-5 py-3" href="/v1/solutions">What we solve</Link>
        <Link className="rounded-md border px-5 py-3" href="/v1/fit-check">Take the AI + Automation Fit Check</Link>
        <Link className="rounded-md border px-5 py-3" href="/v1/contact">Request a Straight Talk call</Link>
      </div>
      <p className="mt-6">Or call <a className="underline" href="tel:+13018898546">(301) 889-8546</a>.</p>
    </section>
  );
}
