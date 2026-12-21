import type { MetadataRoute } from "next";
import { canIndex, sitePaths, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl && canIndex ? sitePaths.map((path) => ({ url: new URL(path, siteUrl).href })) : [];
}
