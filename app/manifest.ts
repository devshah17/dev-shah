import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Software Engineer & Technology Consultant`,
    short_name: siteConfig.monogram,
    description: siteConfig.intro,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f2ea",
    theme_color: "#ff5c26",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
