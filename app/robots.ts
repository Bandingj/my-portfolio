import type { MetadataRoute } from "next";
import { canIndex, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(canIndex ? { allow: "/" } : { disallow: "/" }) },
    ...(canIndex ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
