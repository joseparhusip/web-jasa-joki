import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/data/services";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { Card, Container, Reveal, SectionHeading } from "@/components/ui";
import { ServiceIcon } from "@/components/services/ServiceIcon";

/*
  Six cards with one pattern (icon, name, one line, arrow), so the section scans
  evenly. Web and mobile, the core builds, take double width on large screens.
*/
export async function ServicesOverview() {
  const { locale, t, href } = await getI18n();
  const services = getServices(locale);
  return (
    <section aria-labelledby="services-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="services-title"
          index="01"
          eyebrow={t.servicesOverview.eyebrow}
          title={t.servicesOverview.title}
          description={t.servicesOverview.description}
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const core = service.tier === "core";
            return (
              <Reveal as="li" key={service.id} delay={(index % 4) * 60} className={cn(core && "lg:col-span-2")}>
                <Card variant="interactive" padding="lg" className="h-full min-h-44 gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center rounded-md",
                        core ? "size-12 bg-primary text-primary-foreground" : "size-11 bg-surface text-foreground",
                      )}
                    >
                      <ServiceIcon name={service.icon} className={core ? "size-6" : "size-5"} />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-muted transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    />
                  </div>
                  <div className="mt-auto flex flex-col gap-1.5">
                    <h3 className={cn("font-display font-semibold", core ? "text-h3" : "text-lead")}>
                      <Link href={href(`/services#${service.id}`)} className="after:absolute after:inset-0 after:rounded-md">
                        {service.shortTitle}
                      </Link>
                    </h3>
                    <p className="text-small text-muted">{service.oneLiner}</p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
