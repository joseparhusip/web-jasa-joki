import Link from "next/link";
import { isEmailConfigured, siteConfig } from "@/config/site";
import { getServices } from "@/data/services";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { buildMailtoUrl } from "@/lib/utils";
import { Container, Divider, SocialLinks } from "@/components/ui";
import { Wordmark } from "./Wordmark";

const linkClass =
  "inline-flex min-h-11 items-center text-small text-primary-muted transition-colors hover:text-primary-foreground hover:underline underline-offset-4";

// Captured into the static shell at build time; a rebuild updates the year.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const pageKeys = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export async function Footer() {
  const { locale, t, href } = await getI18n();
  const services = getServices(locale);
  // Email sits first, as an icon in the same row as the social profiles.
  const contactLinks = [
    ...(isEmailConfigured ? [{ label: "Email", href: buildMailtoUrl(siteConfig.contact.email) }] : []),
    ...siteConfig.social,
  ];

  return (
    <footer className="on-dark bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-14 py-section-sm">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex max-w-sm flex-col gap-5">
            <Wordmark href={href("/")} label={fill(t.nav.homeLabel, { name: siteConfig.name })} />
            <p className="font-display text-h3 font-semibold text-primary-foreground">{siteConfig.tagline}</p>
            <p className="text-body text-primary-muted">{t.site.description}</p>
          </div>

          <nav aria-label={t.footer.pagesLabel} className="flex flex-col gap-3">
            <h2 className="font-mono text-caption text-primary-muted">{t.footer.pages}</h2>
            <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {pageKeys.map((item) => (
                <li key={item.href}>
                  <Link href={href(item.href)} className={linkClass}>
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.servicesLabel} className="flex flex-col gap-3">
            <h2 className="font-mono text-caption text-primary-muted">{t.footer.services}</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={href(`/services#${service.id}`)} className={linkClass}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Divider />

        {/*
          Source order is contact first, copyright last, so on phones the copyright closes the page
          and reading/tab order matches what is seen. On desktop the row is reversed: copyright left, contact right.
        */}
        <div className="flex flex-col gap-6 text-small text-primary-muted md:flex-row-reverse md:items-center md:justify-between">
          {contactLinks.length > 0 ? (
            <SocialLinks links={contactLinks} labels={{ email: t.common.emailPrefix, newTab: t.common.opensInNewTab }} />
          ) : (
            <span className="font-mono text-caption">{t.footer.contactNotConfigured}</span>
          )}
          <p className="border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            &copy; <CopyrightYear /> {siteConfig.name}. {t.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
