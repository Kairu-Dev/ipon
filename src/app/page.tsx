import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { IponMark } from "@/components/brand/ipon-mark";
import { LandingScrollStageshow } from "@/components/landing/landing-scroll-stageshow";
import { LandingThemeToggle } from "@/components/landing/landing-theme-toggle";
import { buildLandingJsonLd } from "@/lib/seo";
import { LANDING_COPY } from "@/locale/landing";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = buildLandingJsonLd(LANDING_COPY.faq.items);

  const heroSlot = (
    <div>
      <p className="inline-flex items-center rounded-full border border-outline-variant/50 bg-surface-container-low px-3.5 py-1 text-xs font-semibold text-primary">
        {LANDING_COPY.hero.eyebrow}
      </p>

      <h1 className="mt-5 text-[clamp(2rem,4.1vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-on-surface">
        {LANDING_COPY.hero.titleBefore}
        <span className="font-serif-keepsake italic font-medium text-primary">
          {LANDING_COPY.hero.titleEmphasis}
        </span>
        {LANDING_COPY.hero.titleAfter}
      </h1>

      <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-on-surface-variant sm:text-lg">
        {LANDING_COPY.hero.subtitle}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href="/sign-up"
          className="landing-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-on-primary shadow-sm hover:bg-primary-container"
        >
          <span>{LANDING_COPY.hero.primaryCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/login"
          className="landing-tactile inline-flex min-h-[44px] items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest px-6 py-3 text-base font-semibold text-on-surface hover:bg-surface-container-low"
        >
          {LANDING_COPY.hero.secondaryCta}
        </Link>
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs font-medium text-on-surface-variant">
        <ShieldCheck
          className="h-4 w-4 shrink-0 text-primary"
          aria-hidden="true"
        />
        <span>{LANDING_COPY.hero.trustNote}</span>
      </p>
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-background text-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-40 w-full border-b border-outline-variant/40 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
          <Link
            href="/"
            className="landing-tactile inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap font-bold text-on-surface sm:gap-2.5"
          >
            <IponMark size="sm" />
            <span className="text-base tracking-tight sm:text-lg">
              {LANDING_COPY.brand.name}
            </span>
            <span className="rounded-full border border-outline-variant/60 bg-surface-container-low px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              {LANDING_COPY.brand.badge}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="flex shrink-0 items-center gap-1 sm:gap-2"
          >
            <a
              href="#showcase"
              className="hidden min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-on-surface-variant transition-colors hover:text-on-surface md:inline-flex"
            >
              {LANDING_COPY.nav.showcase}
            </a>
            <a
              href="#features"
              className="hidden min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-on-surface-variant transition-colors hover:text-on-surface md:inline-flex"
            >
              {LANDING_COPY.nav.features}
            </a>
            <a
              href="#faq"
              className="hidden min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-on-surface-variant transition-colors hover:text-on-surface md:inline-flex"
            >
              {LANDING_COPY.nav.faq}
            </a>
            <span
              aria-hidden="true"
              className="mx-1 hidden h-5 w-px bg-outline-variant/50 md:block"
            />
            <Link
              href="/login"
              className="landing-tactile inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold text-on-surface hover:bg-surface-container-low sm:px-4 sm:text-sm"
            >
              {LANDING_COPY.nav.signIn}
            </Link>
            <Link
              href="/sign-up"
              className="landing-tactile inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl bg-primary px-3 text-xs font-semibold text-on-primary shadow-xs hover:bg-primary-container sm:px-4 sm:text-sm"
            >
              <span>
                {LANDING_COPY.nav.getStartedShort}
                <span className="hidden sm:inline">
                  {LANDING_COPY.nav.getStartedSuffix}
                </span>
              </span>
            </Link>
            <LandingThemeToggle />
          </nav>
        </div>
      </header>

      <main className="w-full flex-1">
        <LandingScrollStageshow heroSlot={heroSlot} />

        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="w-full scroll-mt-20 border-t border-outline-variant/40 bg-surface-container-low/45 py-16 sm:py-20"
        >
          <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 xl:px-14 2xl:px-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2
                  id="faq-heading"
                  className="text-2xl font-extrabold tracking-tight text-on-surface sm:text-3xl"
                >
                  {LANDING_COPY.faq.heading}
                </h2>
                <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {LANDING_COPY.faq.subheading}
                </p>
                <a
                  href="/llms.txt"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-outline-variant/50 bg-surface-container-lowest px-4 text-sm font-semibold text-primary transition-colors hover:bg-surface-container-low"
                >
                  <span>{LANDING_COPY.footer.llmsLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-3.5 lg:col-span-8">
              {LANDING_COPY.faq.items.map((item) => (
                <article
                  key={item.question}
                  className="grid grid-cols-1 items-baseline gap-2.5 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-2xs sm:p-6 md:grid-cols-12 md:gap-8"
                >
                  <h3 className="text-base font-bold leading-snug text-on-surface md:col-span-5 sm:text-lg">
                    {item.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant md:col-span-7 sm:text-base">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="cta-banner-heading"
          className="w-full border-t border-outline-variant/40 py-14 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
            <div className="horizon-hero-card rounded-3xl bg-primary p-8 text-on-primary shadow-sm sm:p-12 xl:px-16 xl:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2
                    id="cta-banner-heading"
                    className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    {LANDING_COPY.ctaBanner.title}
                  </h2>
                  <p className="horizon-hero-label mt-3 max-w-[56ch] text-sm leading-relaxed text-on-primary/90 sm:text-base">
                    {LANDING_COPY.ctaBanner.subtitle}
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link
                    href="/sign-up"
                    className="landing-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-on-primary px-6 py-3 text-sm font-bold text-primary shadow-sm hover:opacity-95"
                  >
                    <span>{LANDING_COPY.ctaBanner.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/login"
                    className="landing-tactile inline-flex min-h-[44px] items-center justify-center rounded-xl border border-on-primary/40 px-6 py-3 text-sm font-semibold text-on-primary hover:bg-on-primary/10"
                  >
                    {LANDING_COPY.ctaBanner.secondaryCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-outline-variant/40 bg-surface-container-lowest">
        <div className="mx-auto flex w-full max-w-[1800px] flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
          <div className="flex items-center gap-2.5">
            <IponMark size="sm" />
            <p>{LANDING_COPY.footer.copyright}</p>
          </div>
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
