import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { hasLocale, localeMeta, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizedAlternates, shareImage } from "@/i18n/metadata";
import { Navbar, NavbarWithPath } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { introBootScript } from "@/lib/intro";
import "../globals.css";

/*
  Bricolage Grotesque (headings): slightly irregular, ink-trapped forms that read as made by hand, fitting a studio that sells craft.
  Instrument Sans (body): a calm grotesk that stays readable in long service descriptions.
  IBM Plex Mono (labels): used only for technology names and indexes, which are literally code-like data.
*/
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  // metadataBase is set even for unknown segments, so share-image URLs always resolve to the real domain.
  if (!hasLocale(lang)) return { metadataBase: new URL(siteConfig.url) };
  const t = dictionaries[lang];
  const homeTitle = `${siteConfig.name} | ${t.site.homeTitle}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: homeTitle, template: `%s | ${siteConfig.name}` },
    description: t.site.description,
    applicationName: siteConfig.name,
    alternates: localizedAlternates(lang, "/"),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: homeTitle,
      description: t.site.description,
      url: "/",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((locale) => locale !== lang).map((locale) => localeMeta[locale].ogLocale),
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name,
      description: t.site.description,
      images: [shareImage.url],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#141518",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const navProps = { locale: lang, t: t.nav };

  return (
    <html
      lang={localeMeta[lang].htmlLang}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      // The intro boot script sets data-intro on <html> before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.intro{display:none!important}`}</style>
        </noscript>
        <IntroLoader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          {t.common.skipToContent}
        </a>
        <Suspense fallback={<Navbar pathname={null} {...navProps} />}>
          <NavbarWithPath {...navProps} />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <BackToTop label={t.footer.backToTop} />
      </body>
    </html>
  );
}
