import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/favicon.ico",
        "/icon.png",
        "/apple-icon.png",
        "/icon-48x48.png",
        "/icon-96x96.png",
        "/icon-192x192.png",
        "/apple-touch-icon.png",
      ],
      disallow: ["/admin", "/api", "/auth", "/checkout", "/cart"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
