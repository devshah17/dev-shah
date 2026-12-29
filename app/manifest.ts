import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Software Engineer & Technology Consultant`,
    short_name: siteConfig.monogram,
    description: siteConfig.intro,
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#c8461a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
