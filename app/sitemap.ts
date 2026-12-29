import type { MetadataRoute } from "next";
import {
  getDbInsights,
  getDbProjects,
  getDbSiteConfig,
} from "@/lib/server/portfolio-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [siteConfig, projects, insights] = await Promise.all([
    getDbSiteConfig(),
    getDbProjects(),
    getDbInsights(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/expertise",
    "/projects",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = insights.map((article) => ({
    url: `${siteConfig.siteUrl}/insights/${article.slug}`,
    lastModified: article.publishedAt || undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...insightRoutes];
}
