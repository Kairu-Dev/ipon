import type { Metadata } from "next";
import Link from "next/link";
import { buildLandingJsonLd } from "@/lib/seo";
import { LANDING_COPY } from "@/locale/landing";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = buildLandingJsonLd(LANDING_COPY.faq.items);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="border-b border-outline-variant/30 bg-surface-container-lowest/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 font-bold text-on-surface"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-on-primary"
            >
              ₱
            </span>
            <span className="text-lg tracking-tight">
              {LANDING_COPY.brand.name}
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-low"
            >
              {LANDING_COPY.nav.signIn}
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
            >
              {LANDING_COPY.nav.getStarted}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-outline-variant/50 bg-surface-container-low px-3.5 py-1 text-xs font-semibold text-primary">
              {LANDING_COPY.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-on-surface sm:text-5xl">
              {LANDING_COPY.hero.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-on-surface-variant sm:text-lg">
              {LANDING_COPY.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/sign-up"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-3 text-base font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
              >
                {LANDING_COPY.hero.primaryCta}
              </Link>
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest px-6 py-3 text-base font-semibold text-on-surface transition-colors hover:bg-surface-container-low"
              >
                {LANDING_COPY.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-4 text-xs font-medium text-on-surface-variant">
              {LANDING_COPY.hero.trustNote}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {LANDING_COPY.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-lg font-bold text-on-surface">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="features-heading"
          className="border-t border-outline-variant/30 bg-surface-container-low/60 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2
                id="features-heading"
                className="text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl"
              >
                {LANDING_COPY.features.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                {LANDING_COPY.features.subheading}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {LANDING_COPY.features.items.map((feature) => (
                <article
                  key={feature.id}
                  className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {feature.eyebrow}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-on-surface">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="max-w-2xl">
            <h2
              id="faq-heading"
              className="text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl"
            >
              {LANDING_COPY.faq.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {LANDING_COPY.faq.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4">
            {LANDING_COPY.faq.items.map((item) => (
              <article
                key={item.question}
                className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-on-surface">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="cta-banner-heading"
          className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-low p-6 sm:p-10">
            <h2
              id="cta-banner-heading"
              className="text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl"
            >
              {LANDING_COPY.ctaBanner.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {LANDING_COPY.ctaBanner.subtitle}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
              >
                {LANDING_COPY.ctaBanner.primaryCta}
              </Link>
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container"
              >
                {LANDING_COPY.ctaBanner.secondaryCta}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant/30 bg-surface-container-lowest">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>{LANDING_COPY.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/llms.txt"
              className="inline-flex min-h-[44px] items-center hover:text-on-surface"
            >
              {LANDING_COPY.footer.llmsLabel}
            </a>
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center hover:text-on-surface"
            >
              {LANDING_COPY.footer.loginLabel}
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex min-h-[44px] items-center font-semibold text-primary hover:underline"
            >
              {LANDING_COPY.footer.signUpLabel}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
