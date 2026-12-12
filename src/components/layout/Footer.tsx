import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isEmailConfigured, siteConfig } from "@/config/site";
import { getServices } from "@/data/services";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { buildMailtoUrl } from "@/lib/utils";
import { Container, SocialLinks } from "@/components/ui";
import { Wordmark } from "./Wordmark";

const linkClass =
  "inline-flex py-1.5 text-small text-primary-muted transition-colors hover:text-primary-foreground focus-visible:text-primary-foreground";

const headingClass = "font-mono text-caption text-primary-muted/70";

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

/*
  Four even columns: brand, pages, services, contact. Links sit close together
  so each column reads as one list, and the tagline moves to the bottom bar so
  the brand column stays short.
*/
export async function Footer() {
  const { locale, t, href } = await getI18n();
  const services = getServices(locale);
  const email = siteConfig.contact.email;

  return (
    <footer className="on-dark bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-12 pt-section-sm pb-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.25fr_0.6fr_1fr_1.25fr] lg:gap-x-10 xl:gap-x-12">
          <div className="col-span-2 flex max-w-xs flex-col gap-4 lg:col-span-1">
            <Wordmark href={href("/")} label={fill(t.nav.homeLabel, { name: siteConfig.name })} />
            <p className="text-small leading-relaxed text-primary-muted">{t.site.description}</p>
          </div>

          <nav aria-label={t.footer.pagesLabel} className="flex flex-col gap-3">
            <h2 className={headingClass}>{t.footer.pages}</h2>
            <ul className="flex flex-col">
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
            <h2 className={headingClass}>{t.footer.services}</h2>
            <ul className="flex flex-col">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={href(`/services#${service.id}`)} className={linkClass}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
            <h2 className={headingClass}>{t.footer.contact}</h2>
            <p className="text-small text-primary-muted">{t.footer.contactNote}</p>
            {isEmailConfigured ? (
              <a
                href={buildMailtoUrl(email)}
                className="group inline-flex w-fit items-center gap-1.5 py-1 text-small font-semibold whitespace-nowrap text-primary-foreground"
              >
                <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-accent">
                  {email}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
              </a>
            ) : (
              <span className="font-mono text-caption">{t.footer.contactNotConfigured}</span>
            )}
            {siteConfig.social.length > 0 && (
              <SocialLinks
                links={siteConfig.social}
                labels={{ email: t.common.emailPrefix, newTab: t.common.opensInNewTab }}
                className="mt-2"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-6 text-caption text-primary-muted">
          <p>
            &copy; <CopyrightYear /> {siteConfig.name}. {t.footer.rights}
          </p>
          <p className="hidden font-mono sm:block">{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
