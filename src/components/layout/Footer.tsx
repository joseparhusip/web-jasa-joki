import Link from "next/link";
import { isEmailConfigured, mainNav, siteConfig } from "@/config/site";
import { services } from "@/data/services";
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

export function Footer() {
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
            <Wordmark />
            <p className="font-display text-h3 font-semibold text-primary-foreground">{siteConfig.tagline}</p>
            <p className="text-body text-primary-muted">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer pages" className="flex flex-col gap-3">
            <h2 className="font-mono text-caption text-primary-muted">Pages</h2>
            <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="flex flex-col gap-3">
            <h2 className="font-mono text-caption text-primary-muted">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={linkClass}>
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
            <SocialLinks links={contactLinks} />
          ) : (
            <span className="font-mono text-caption">[Contact links not configured]</span>
          )}
          <p className="border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            &copy; <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
