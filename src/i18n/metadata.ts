import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localeMeta, localePath, type Locale } from "./config";

/*
  Share image from app/opengraph-image.tsx. Pages live under app/[lang], so the
  root file is not picked up automatically; it is referenced explicitly here.
  A page that sets its own openGraph replaces the layout's, so it must repeat this.
*/
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

/** Canonical URL plus hreflang alternates, so search engines pair the English and Indonesian pages. */
export function localizedAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      en: localePath("en", path),
      id: localePath("id", path),
      "x-default": localePath("en", path),
    },
  };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title: string; description?: string },
): Metadata {
  return {
    title,
    description,
    alternates: localizedAlternates(locale, path),
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      locale: localeMeta[locale].ogLocale,
      images: [shareImage],
    },
  };
}
