import type { Metadata } from "next";
import { getServices } from "@/data/services";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container, SectionHeading } from "@/components/ui";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServicesNav } from "@/components/services/ServicesNav";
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

      <Container className="grid gap-8 pb-section lg:grid-cols-[13rem_1fr] lg:gap-12">
        <ServicesNav
          items={services.map((service) => ({ id: service.id, label: service.shortTitle }))}
          title={t.onThisPage}
          label={t.navLabel}
        />

        <div className="flex min-w-0 flex-col gap-6">
          {services.map((service, index) => (
            <ServiceDetail
              key={service.id}
              service={service}
              index={index}
              total={services.length}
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
