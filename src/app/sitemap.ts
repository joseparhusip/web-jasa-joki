import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projectSlugs } from "@/data/projects";
import { localePath, locales } from "@/i18n/config";

/* Every page in both languages, each entry listing its translations for hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/projects", "/about", "/contact", ...projectSlugs.map((slug) => `/projects/${slug}`)];
  const absolute = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      alternates: {
        languages: Object.fromEntries(locales.map((other) => [other, absolute(localePath(other, path))])),
      },
    })),
  );
}
