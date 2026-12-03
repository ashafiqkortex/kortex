import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { FaqSection, faqSchema, type Faq } from "@/components/faq-section";

const SITE = "https://kortexconsulting.com";
const URL = `${SITE}/best-answering-service`;

// Owner rule (3 Dec 2026): never name a competitor or quote a named
// provider's prices. This page explains how to compare any quote, by kind of
// service, without naming providers.

export const metadata: Metadata = {
  title: "Best Answering Service for Small Business | Kortex",
  description:
    "How to compare answering service quotes like for like: divide the monthly price by the included minutes, check rounding and overage, and ask whether the call ends in a booking or a message.",
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: `${SITE}/opengraph-image`, width: 1200, height: 630 }],
    title: "Best Answering Service for Small Business | Kortex",
    description:
      "How to compare answering service quotes like for like, and what to ask before you sign.",
    url: URL,
    type: "website",
  },
};

type Kind = { name: string; staff: string; how: string; fit: string; watch: string };

const KINDS: Kind[] = [
  {
    name: "Plan-based live service",
    staff: "Human, often 24/7",
    how: "A monthly plan with a set number of included minutes, and an overage rate once you pass it.",
    fit: "Routine calls where the priority is that somebody picks up.",
    watch: "Rounding. If every interaction rounds up to a whole minute, many short calls burn the allowance faster than talk time suggests.",
  },
  {
    name: "Pay-as-you-go live service",
    staff: "Human",
    how: "A small monthly fee plus a per-minute rate, with no allowance to use up.",
    fit: "Genuinely low or unpredictable volume, where buying an allowance you will not use makes little sense.",
    watch: "The per-minute rate at your real volume. Past a point, a plan becomes cheaper.",
  },
  {
    name: "Premium live receptionist",
    staff: "Human",
    how: "A higher cost per minute, often with a small allowance on entry plans.",
    fit: "Callers making a high-value decision on the strength of that first conversation.",
    watch: "Whether your calls really need that quality, or whether you are paying for it on routine ones.",
  },
];

const FAQS: Faq[] = [
  {
    q: "What is the best answering service for a small business?",
    a: "The one that does the job your calls need at a cost you can predict. Compare cost per minute only between services that do the same job. If you need appointments booked during the call rather than a message taken, that capability matters more than the rate.",
  },
  {
    q: "How do I compare answering service prices?",
    a: "Divide each monthly price by its included minutes to get an effective rate per minute, then add overage, rounding, setup fees and add-ons at your real volume. Headline monthly prices tell you very little on their own, because included minutes vary widely between plans.",
  },
  {
    q: "Why do some services cost much more per minute?",
    a: "Some compete on the quality of the interaction rather than the price of the minute. Whether the premium is worth it depends on whether your callers are making a high-value decision on that call.",
  },
  {
    q: "What counts as a minute?",
    a: "This varies and it is worth asking. Some services round every interaction up to a whole minute, so ten 40-second calls cost ten minutes, not seven. Others do not publish the detail, so ask directly.",
  },
  {
    q: "Is an AI answering service cheaper than a human one?",
    a: "Often, because the cost structure is different: there is no per-minute staffing cost to recover. The trade is real though: humans still handle genuine complexity and upset callers better. The honest question is what share of your calls actually need that.",
  },
  {
    q: "Do answering services book appointments during the call?",
    a: "Many offer appointment scheduling. The thing to verify is whether they book into the calendar you actually use, against real availability, or collect a preferred time for someone on your side to confirm later. Those are very different products.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: "Best Answering Service for Small Business: how to compare quotes like for like",
      description:
        "How to convert any answering service quote to an effective cost per minute, and which kind of service suits which calls.",
      url: URL,
      author: { "@type": "Organization", name: "Kortex Consulting", url: SITE },
      publisher: { "@id": `${SITE}/#organization` },
      mainEntityOfPage: URL,
      dateModified: "2026-12-03",
    },
    faqSchema(URL, FAQS),
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Best Answering Service", item: URL },
      ],
    },
  ],
};

export default function BestAnsweringServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow="How to choose"
        title={
          <>
            Every answering service quotes
            <br />
            <span className="italic text-[var(--accent)]">a monthly price. Divide it.</span>
          </>
        }
        description="How to turn any quote into a like-for-like cost per minute, what each kind of service is for, and an honest note about who is writing this."
      />

      {/* Disclosure — first thing on the page */}
      <div className="pt-12">
        <Container size="default">
          <div className="rounded-xl border border-[var(--border-bright)] bg-[var(--surface)]/60 p-6 md:p-7">
            <div className="text-[12px] font-mono uppercase tracking-widest text-[var(--accent)] mb-3">
              Who is writing this
            </div>
            <p className="text-[16px] leading-[1.7] text-[var(--foreground-dim)]">
              Kortex builds{" "}
              <Link href="/ai-receptionist" className="text-[var(--accent)] hover:underline">
                AI receptionists
              </Link>
              . Take the recommendations with that in mind. We do not name providers or quote their
              prices here: prices change, and the method below works on any quote you hold. Where a
              human service is the better answer, we have said so.
            </p>
          </div>
        </Container>
      </div>

      <div className="py-14 md:py-16 border-b border-[var(--border)]">
        <Container size="default">
          <p className="max-w-3xl text-[20px] md:text-[23px] leading-[1.6] text-foreground">
            Most rankings of the best answering service for small business compare headline monthly
            prices, which tells you very little, because included minutes vary widely between plans.
            Divide price by minutes and the picture can change sharply: the same monthly price can buy
            very different amounts of time.
          </p>
        </Container>
      </div>

      <section className="py-20 md:py-24 border-b border-[var(--border)]">
        <Container size="default">
          <SectionHeader
            eyebrow="The method"
            title="What does a quote actually cost per minute?"
            description="Use the provider's own published plan or the quote in front of you. The arithmetic is the same for every one."
          />
          <div className="mt-12 max-w-3xl space-y-6 text-[17px] leading-[1.75] text-[var(--foreground-dim)]">
            <p>
              <span className="text-foreground">Monthly price &divide; included minutes</span> gives
              the effective rate per minute. Do it for every plan you are considering, because larger
              plans are usually cheaper per minute.
            </p>
            <p>
              <span className="text-foreground">Then add what the headline leaves out:</span> the
              overage rate once you pass the allowance, how calls are rounded, setup or onboarding
              fees, and add-ons such as scheduling, chat or bilingual answering.
            </p>
            <p>
              <span className="text-foreground">Then run it at your real volume,</span> including your
              busiest month, not your average one.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-[var(--border)]">
        <Container size="default">
          <SectionHeader
            eyebrow="The read"
            title="So who is each kind of service for?"
            description="The spread in cost per minute between kinds of service can be large. That is not a rounding difference."
          />
          <div className="mt-12 space-y-10">
            {KINDS.map((k) => (
              <div key={k.name} className="max-w-3xl">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-[26px] tracking-[-0.01em] text-foreground">
                    {k.name}
                  </h3>
                  <span className="text-[13px] font-mono uppercase tracking-widest text-[var(--accent)]">
                    {k.staff}
                  </span>
                </div>
                <div className="mt-4 space-y-3 text-[17px] leading-[1.75] text-[var(--foreground-dim)]">
                  <p><span className="text-foreground">How it is priced:</span> {k.how}</p>
                  <p><span className="text-foreground">Suits:</span> {k.fit}</p>
                  <p><span className="text-foreground">Watch:</span> {k.watch}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 max-w-3xl space-y-6 text-[17px] leading-[1.75] text-[var(--foreground-dim)]">
            <p>
              A note on scope: this covers general answering services. If you are searching for the
              best legal answering service or the best medical answering service specifically, the
              vertical specialists price differently again, and compliance obligations may narrow the
              field before cost does.
            </p>
            <p>
              What none of these numbers capture is the question that usually matters more.
            </p>
          </div>
          <p className="mt-10 text-[13px] text-[var(--muted)]">
            Pricing models described are typical, not quotes. Pricing changes, so check before you buy.
          </p>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-[var(--border)]">
        <Container size="default">
          <SectionHeader
            eyebrow="The other question"
            title="Does it finish the call, or hand the work back?"
            description="A message is a task you still have to do."
          />
          <div className="mt-12 max-w-3xl space-y-6 text-[17px] leading-[1.75] text-[var(--foreground-dim)]">
            <p>
              A good service answers your phone competently. The variable is what happens next.
              If the outcome is a message in your inbox, the work has moved rather than gone — and by
              the time you call back, a good share of callers have already hired whoever picked up
              and solved it there and then.
            </p>
            <p>
              So ask each one whether it books into your calendar against real availability during
              the call, or collects a preferred time for someone on your side to confirm later. Both
              get described as &quot;appointment scheduling&quot;. They are not the same product, and
              the difference is most of the value.
            </p>
            <p>
              The second question worth asking is what happens at your busiest hour rather than your
              average one. Any per-minute service is staffed to a forecast, and the calls you lose
              arrive in clusters.
            </p>
          </div>
          <p className="mt-8 max-w-2xl text-[16px] leading-[1.7] text-[var(--foreground-dim)]">
            For more on this, see{" "}
            <Link
              href="/blog/choosing-an-answering-service"
              className="text-[var(--accent)] hover:underline"
            >
              how to choose an answering service
            </Link>
            . For what we build instead, that is{" "}
            <Link href="/ai-receptionist" className="text-[var(--accent)] hover:underline">
              the AI receptionist
            </Link>{" "}
            — and if your volume is small,{" "}
            <Link
              href="/ai-receptionist/small-business"
              className="text-[var(--accent)] hover:underline"
            >
              the small business comparison
            </Link>{" "}
            is the more useful page.
          </p>
        </Container>
      </section>

      <FaqSection heading="What do people ask when comparing?" faqs={FAQS} />

      <section className="py-20 md:py-28">
        <Container size="default">
          <div className="rounded-2xl border border-[var(--border-bright)] bg-[var(--surface)]/60 p-9 md:p-14">
            <h2 className="font-display text-3xl md:text-[42px] leading-[1.08] tracking-[-0.02em] text-foreground max-w-2xl">
              If a human service is right for you, buy one.
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[var(--foreground-dim)]">
              We are only the better answer when the volume is high, the hours are long, or the calls
              need to end in a booking. Twenty minutes and we will tell you which side of that line
              you are on.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact" size="lg" arrow>
                Book a 20-minute call
              </Button>
              <Button href="tel:+13018898546" variant="secondary" size="lg">
                Call (301) 889-8546
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
