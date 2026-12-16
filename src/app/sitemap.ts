import type { MetadataRoute } from "next";
import keywordMap from "../../seo-agent/config/keyword-map.json";
import entities from "../../entities.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return keywordMap.routes.map((route) => ({
    url: `${entities.siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency:
      route.silo === "root" || route.silo === "abonnements"
        ? "weekly"
        : "monthly",
    priority:
      route.path === "/"
        ? 1.0
        : route.silo === "abonnements"
          ? 0.9
          : route.silo === "applications"
            ? 0.85
            : route.silo === "guides"
              ? 0.8
              : 0.5,
  }));
}
