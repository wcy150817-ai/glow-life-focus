import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.glowlifefocus.com";
  const routes = [
    "",
    "/reviews/daily-skincare-ingredient-checker",
    "/reviews/hybrid-vs-memory-foam-mattress-guide",
    "/reviews/water-filter-pitcher-vs-under-sink-ro",
    "/reviews/family-password-manager-comparison",
    "/about",
    "/editorial-policy",
    "/privacy",
  ];
  return routes.map((r) => ({
    url: `${baseUrl}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1.0 : 0.85,
  }));
}
