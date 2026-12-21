import type { Metadata } from "next";
import { person, projects } from "./portfolio";

function productionUrl() {
  const value = process.env.SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export const siteUrl = productionUrl();
export const metadataBase = new URL(siteUrl || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"));
export const canIndex = Boolean(siteUrl && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"));
export const sitePaths = ["/", "/work", "/expertise", "/about", "/contact", ...projects.map(({ slug }) => `/work/${slug}`)];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title: `${title} | ${person.shortName}`,
      description,
      siteName: person.shortName,
      type: "website",
      ...(siteUrl ? { url: path } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
