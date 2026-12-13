"use client";

import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { LandingStageshow } from "@/components/landing/landing-stageshow";
import { LANDING_COPY } from "@/locale/landing";
import { cn } from "@/lib/utils";

interface LandingScrollStageshowProps {
  heroSlot: React.ReactNode;
}

export function LandingScrollStageshow({
  heroSlot,
}: LandingScrollStageshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute("data-stage-index");
          if (idxAttr === null) continue;
          const parsed = Number(idxAttr);
          if (!Number.isNaN(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: 0.1,
      },
    );

    for (const el of chapterRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="showcase" className="horizon-canvas w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-[1800px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-10 lg:pb-24 lg:pt-16 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0 xl:gap-x-16">
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            {heroSlot}
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-start">
            <LandingStageshow
              activeIndex={activeIndex}
              onActiveIndexChange={setActiveIndex}
            />
          </div>

          <div
            id="features"
            aria-labelledby="features-heading"
            className="mt-4 scroll-mt-24 border-t border-outline-variant/40 pt-10 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-20 lg:pb-24 lg:pt-14"
          >
            <h2
              id="features-heading"
              className="text-2xl font-extrabold tracking-tight text-on-surface sm:text-3xl"
            >
              {LANDING_COPY.features.heading}
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {LANDING_COPY.features.subheading}
            </p>

            <div className="mt-8 space-y-5 lg:space-y-8">
              {LANDING_COPY.features.items.map((feature, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={feature.id}
                    ref={(el) => {
                      chapterRefs.current[index] = el;
                    }}
                    data-stage-index={index}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-5 transition-colors duration-200 sm:p-6 lg:py-8",
                      isActive
                        ? "border-primary/50 bg-surface-container-low shadow-xs"
                        : "border-outline-variant/40 bg-surface-container-lowest/80 hover:border-outline-variant hover:bg-surface-container-low/50",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-primary">
                        {feature.eyebrow}
                      </p>
                      <span
                        className={cn(
                          "font-currency text-xs font-bold",
                          isActive
                            ? "text-primary"
                            : "text-on-surface-variant/70",
                        )}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-on-surface sm:text-xl">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                      {feature.description}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-surface-container-lowest px-3 py-1.5 text-xs font-semibold text-on-surface">
                      {index === 2 && (
                        <Lock
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      )}
                      <span>{feature.highlight}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
