import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap:
      "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site/sitemap.xml",
    host: "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site",
  };
}
