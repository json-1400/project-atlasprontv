import type { MetadataRoute } from "next";
import entities from "../../entities.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/"],
      },
    ],
    sitemap: `${entities.siteUrl}/sitemap.xml`,
    host: entities.siteUrl,
  };
}
