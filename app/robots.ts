import type { MetadataRoute } from "next";

import {
  canonicalUrl,
  configuredSiteUrl,
  indexingEnabled,
  PRODUCTION_SITE_URL,
} from "@/lib/seo";

const PRIVATE_PATHS = ["/api/", "/report"];

export default function robots(): MetadataRoute.Robots {
  const base = configuredSiteUrl();
  const canIndex = indexingEnabled();
  const sitemap = canonicalUrl("/sitemap.xml") ?? `${PRODUCTION_SITE_URL}/sitemap.xml`;

  if (!canIndex) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap,
      host: base,
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: PRIVATE_PATHS,
    },
    sitemap,
    host: base,
  };
}
