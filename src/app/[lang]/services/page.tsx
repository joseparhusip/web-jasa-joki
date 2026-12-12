import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/data/services";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container, SectionHeading } from "@/components/ui";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Pricing } from "@/components/sections/Pricing";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata(locale, "/services", {
    title: t.servicesPage.metaTitle,
    description: t.servicesPage.metaDescription,
  });
}

export default async function ServicesPage() {
  const { locale, t: dict, href } = await getI18n();
  const t = dict.servicesPage;
  const services = getServices(locale);

  return (
    <>
      <Container className="pt-12 pb-section-sm sm:pt-16 lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
      </Container>

      <Container className="grid gap-12 pb-section lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label={t.navLabel} className="min-w-0 lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <p className="mb-3 font-mono text-caption text-muted">{t.onThisPage}</p>
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {services.map((service, index) => (
              <li key={service.id} className="shrink-0">
                <Link
                  href={`#${service.id}`}
                  className="flex min-h-11 items-center gap-3 rounded-sm border border-border px-3 text-small whitespace-nowrap text-muted transition-colors hover:border-primary hover:text-foreground lg:border-0 lg:border-l-2 lg:border-l-border lg:px-4 lg:hover:border-l-primary"
                >
                  <span className="font-mono text-caption tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-section-sm">
          {services.map((service, index) => (
            <ServiceDetail
              key={service.id}
              service={service}
              index={index}
              quoteHref={href(`/contact?service=${service.id}`)}
              t={t}
            />
          ))}
        </div>
      </Container>

      <Pricing index="" />

      <CtaBanner title={t.ctaTitle} description={t.ctaDescription} ctaLabel={t.ctaLabel} />
    </>
  );
}
