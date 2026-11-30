import { Check } from "lucide-react";
import type { Service } from "@/types";
import { Badge, Button, Card, CardDescription, CardTitle } from "@/components/ui";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const headingId = `${service.id}-title`;

  return (
    <section id={service.id} aria-labelledby={headingId} className="flex flex-col gap-10 border-t border-border-strong/40 pt-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="flex items-center gap-3 font-mono text-caption text-muted">
            <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <ServiceIcon name={service.icon} className="size-5 text-primary" />
          </p>
          <h2 id={headingId} className="text-h2 font-semibold">
            {service.title}
          </h2>
          <p className="text-lead text-muted">{service.description}</p>
        </div>
        <Button href={`/contact?service=${service.id}`} className="self-start" variant="primary">
          Request a quotation
        </Button>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2" aria-label={`${service.title} offerings`}>
        {service.offerings.map((offering) => (
          <li key={offering.title}>
            <Card variant="default" className="h-full gap-2">
              <CardTitle as="h3" size="sm">
                {offering.title}
              </CardTitle>
              <CardDescription>{offering.description}</CardDescription>
            </Card>
          </li>
        ))}
      </ul>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr]">
        <div className="flex flex-col gap-4">
          <h3 className="text-small font-semibold">Key features</h3>
          <ul className="flex flex-col gap-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-body">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-small font-semibold">What it changes for you</h3>
          <ul className="flex flex-col">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="border-t border-border py-3 text-body text-muted first:border-t-0 first:pt-0">
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-1">
          <h3 className="text-small font-semibold">Technologies</h3>
          <ul className="flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <li key={tech}>
                <Badge variant="code">{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
