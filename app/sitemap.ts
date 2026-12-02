import type { MetadataRoute } from "next";
import { SITEMAP_PATHS, SITE_URL } from "@/lib/seo";

/** Solo URL canónicas. Sin lastmod, changefreq ni priority: Google ignora los dos últimos y no tenemos fechas fiables para el primero. */
export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({ url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}` }));
}
