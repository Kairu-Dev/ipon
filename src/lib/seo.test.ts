import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { buildLandingJsonLd, SITE_URL } from "@/lib/seo";
import { LANDING_COPY } from "@/locale/landing";

describe("seo foundation", () => {
  it("anchors SITE_URL to the canonical production origin by default", () => {
    expect(SITE_URL).toBe("https://aking-ipon.vercel.app");
  });

  it("builds a @graph JSON-LD payload with SoftwareApplication, Organization, and matching FAQPage entries", () => {
    const jsonLd = buildLandingJsonLd(LANDING_COPY.faq.items);
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(Array.isArray(jsonLd["@graph"])).toBe(true);

    const software = jsonLd["@graph"].find(
      (node) => node["@type"] === "SoftwareApplication",
    );
    expect(software).toBeDefined();
    expect(software).toMatchObject({
      "@type": "SoftwareApplication",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "PHP",
      },
    });

    const org = jsonLd["@graph"].find(
      (node) => node["@type"] === "Organization",
    );
    expect(org).toMatchObject({
      "@type": "Organization",
      url: SITE_URL,
    });

    const faqPage = jsonLd["@graph"].find(
      (node): node is Extract<(typeof jsonLd)["@graph"][number], { "@type": "FAQPage" }> =>
        node["@type"] === "FAQPage",
    );
    expect(faqPage).toBeDefined();
    expect(faqPage?.mainEntity).toHaveLength(LANDING_COPY.faq.items.length);
    expect(faqPage?.mainEntity[0]).toEqual({
      "@type": "Question",
      name: LANDING_COPY.faq.items[0].question,
      acceptedAnswer: {
        "@type": "Answer",
        text: LANDING_COPY.faq.items[0].answer,
      },
    });
  });

  it("configures robots.txt for search and AI crawlers while blocking private routes", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const agents = rules.flatMap((rule) =>
      Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent],
    );

    expect(agents).toEqual(
      expect.arrayContaining([
        "*",
        "Googlebot",
        "OAI-SearchBot",
        "ChatGPT-User",
        "PerplexityBot",
        "ClaudeBot",
        "Google-Extended",
      ]),
    );

    for (const rule of rules) {
      expect(rule.allow).toEqual(expect.arrayContaining(["/", "/llms.txt"]));
      expect(rule.disallow).toEqual(
        expect.arrayContaining([
          "/dashboard/",
          "/onboarding",
          "/sso-callback",
          "/verify",
          "/api/",
        ]),
      );
    }

    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("generates sitemap entries for canonical public routes", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toEqual([
      `${SITE_URL}/`,
      `${SITE_URL}/login`,
      `${SITE_URL}/sign-up`,
    ]);
  });

  it("exposes a valid PWA web manifest with Classic Emerald theme colors", () => {
    const data = manifest();
    expect(data).toMatchObject({
      name: "Aking Ipon",
      short_name: "Ipon",
      start_url: "/",
      display: "standalone",
      background_color: "#f8f9ff",
      theme_color: "#006b2c",
      icons: expect.arrayContaining([
        expect.objectContaining({ src: "/icon.svg", type: "image/svg+xml" }),
        expect.objectContaining({ src: "/apple-icon", type: "image/png" }),
      ]),
    });
  });
});
