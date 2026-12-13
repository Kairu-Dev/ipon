import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PUBLIC_ALLOW = ["/", "/llms.txt"];
const PRIVATE_DISALLOW = [
  "/dashboard/",
  "/onboarding",
  "/sso-callback",
  "/verify",
  "/api/",
];

const CRAWLER_AGENTS = [
  "*",
  "Googlebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: PUBLIC_ALLOW,
      disallow: PRIVATE_DISALLOW,
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
