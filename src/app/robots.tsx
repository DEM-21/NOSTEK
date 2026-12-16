import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Sécurité : tant que le domaine est provisoire, on interdit l'indexation.
  const isProvisional = siteConfig.url.includes("example");

  return {
    rules: isProvisional
      ? { userAgent: "*", disallow: "/" }
      : { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}