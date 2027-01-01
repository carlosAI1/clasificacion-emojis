/**
 * @file site.ts
 * @description Resolución centralizada de la URL canónica de CareMoji para
 * `metadataBase`, `sitemap.xml`, `robots.txt`, enlaces canónicos y JSON-LD.
 * @copyright Copyright (c) 2027 carlosAI1. Distribuido bajo licencia MIT.
 */

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://caremoji.vercel.app"
);

export const SITE_NAME = "CareMoji";
export const SITE_DESCRIPTION =
  "Clasifica advertencias de contenido sin spoilers mediante emojis en burbujas de colores según su intensidad para cine, series, novelas, manga y cómics.";
