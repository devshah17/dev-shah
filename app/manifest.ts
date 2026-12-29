import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.role}`,
    short_name: siteConfig.monogram,
    description: siteConfig.intro,
    start_url: "/",
    display: "standalone",
    background_color: "#fcfcfd",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
