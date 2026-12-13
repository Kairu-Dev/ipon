import type { MetadataRoute } from "next";
import { LANDING_COPY } from "@/locale/landing";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: LANDING_COPY.brand.name,
    short_name: LANDING_COPY.brand.shortName,
    description: LANDING_COPY.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f9ff",
    theme_color: "#006b2c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
