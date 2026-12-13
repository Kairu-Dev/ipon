import { LANDING_COPY, type LandingFaqItem } from "@/locale/landing";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aking-ipon.vercel.app";

export function buildLandingJsonLd(faqs: readonly LandingFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication" as const,
        name: LANDING_COPY.brand.name,
        alternateName: LANDING_COPY.brand.shortName,
        url: SITE_URL,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        inLanguage: "en-PH",
        description: LANDING_COPY.seo.description,
        offers: {
          "@type": "Offer" as const,
          price: "0",
          priceCurrency: "PHP",
        },
      },
      {
        "@type": "Organization" as const,
        name: LANDING_COPY.brand.name,
        url: SITE_URL,
      },
      {
        "@type": "FAQPage" as const,
        mainEntity: faqs.map((item) => ({
          "@type": "Question" as const,
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer" as const,
            text: item.answer,
          },
        })),
      },
    ],
  };
}
