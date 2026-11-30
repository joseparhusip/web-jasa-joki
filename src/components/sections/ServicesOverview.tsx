import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Badge, Card, CardDescription, CardFooter, CardHeader, CardTitle, Container, Reveal, SectionHeading } from "@/components/ui";
import { ServiceIcon } from "@/components/services/ServiceIcon";

/*
  Two weights on purpose: web and mobile builds are the core of the studio and
  get full cards; the four supporting services read as a compact index.
*/
export function ServicesOverview() {
  const core = services.filter((service) => service.tier === "core");
  const supporting = services.filter((service) => service.tier === "supporting");

  return (
    <section aria-labelledby="services-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="services-title"
          index="01"
          eyebrow="Services"
          title="What we design and build"
          description="Most projects combine two or three of these. We scope them together so design, code and data fit from the start."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {core.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <Card variant="interactive" padding="lg" className="h-full">
                <CardHeader className="gap-5">
                  <span className="inline-flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <CardTitle size="lg">
                    <Link href={`/services#${service.id}`} className="after:absolute after:inset-0 after:rounded-md">
                      {service.shortTitle}
                    </Link>
                  </CardTitle>
                  <CardDescription size="lg">{service.summary}</CardDescription>
                </CardHeader>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${service.shortTitle} includes`}>
                  {service.offerings.map((offering) => (
                    <li key={offering.title}>
                      <Badge>{offering.title}</Badge>
                    </li>
                  ))}
                </ul>
                <CardFooter>
                  <span className="inline-flex items-center gap-2 text-small font-medium text-primary">
                    What&apos;s included
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>

        <ul className="grid border-t border-border-strong/40 sm:grid-cols-2 lg:grid-cols-4">
          {supporting.map((service, index) => (
            <Reveal as="li" key={service.id} delay={index * 60} className="border-b border-border-strong/40 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0">
              <Link
                href={`/services#${service.id}`}
                className="group flex h-full flex-col gap-3 px-1 py-7 transition-colors hover:bg-background sm:px-6"
              >
                <ServiceIcon name={service.icon} className="text-primary" />
                <span className="font-display text-h3 font-semibold text-foreground">{service.shortTitle}</span>
                <span className="text-small text-muted">{service.summary}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-small font-medium text-primary underline-offset-4 group-hover:underline">
                  Scope and deliverables
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
