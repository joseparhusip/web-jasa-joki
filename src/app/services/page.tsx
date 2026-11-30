import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { Container, SectionHeading } from "@/components/ui";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Pricing } from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website, mobile app, UI/UX, dashboard, data analytics and maintenance services, with the features, benefits and technologies for each.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Container className="pt-12 pb-section-sm sm:pt-16 lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow="Services"
          title="Six services, scoped together"
          description="Each service can be booked on its own, but most projects mix them: a dashboard needs design, a mobile app needs a backend, and a live site needs maintenance."
        />
      </Container>

      <Container className="grid gap-12 pb-section lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Services on this page" className="min-w-0 lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <p className="mb-3 font-mono text-caption text-muted">On this page</p>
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
            <ServiceDetail key={service.id} service={service} index={index} />
          ))}
        </div>
      </Container>

      <div className="bg-surface">
        <Pricing index="" />
      </div>

      <CtaBanner
        title="Not sure which service you need?"
        description="Describe the problem instead. We'll suggest the mix of design, development and data work that fits it."
        ctaLabel="Describe your project"
      />
    </>
  );
}
