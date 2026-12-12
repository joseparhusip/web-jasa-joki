import Image from "next/image";
import { Check } from "lucide-react";
import type { Service } from "@/types";
import { techLogo } from "@/data/technologies";
import { fill } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Button } from "@/components/ui";
import { ServiceIcon } from "./ServiceIcon";

type ServiceDetailProps = {
  service: Service;
  index: number;
  total: number;
  quoteHref: string;
  t: Dictionary["servicesPage"];
};

const labelClass = "font-mono text-caption text-muted";

/*
  One panel per service. Left: what it is, the stack and the quote button.
  Right: what we build (a two-column list, not grey cards) and what every
  project of this kind always includes.
*/
export function ServiceDetail({ service, index, total, quoteHref, t }: ServiceDetailProps) {
  const headingId = `${service.id}-title`;

  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      className="grid scroll-mt-[calc(var(--header-height)+1.5rem)] gap-10 rounded-lg border border-border bg-background p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:p-10"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-md bg-surface">
            <ServiceIcon name={service.icon} className="size-5 text-foreground" />
          </span>
          <span className="font-mono text-caption text-muted tabular-nums">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>

        <h2 id={headingId} className="text-h2 leading-tight font-semibold">
          {service.title}
        </h2>
        <p className="text-body text-muted">{service.description}</p>

        <div className="flex flex-col gap-3">
          <h3 className={labelClass}>{t.technologies}</h3>
          <ul className="flex flex-wrap gap-2">
            {service.technologies.map((tech) => {
              const logo = techLogo(tech);
              return (
                <li
                  key={tech}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-2.5 text-caption font-medium"
                >
                  {logo && <Image src={logo} alt="" width={16} height={16} className="size-4 object-contain" />}
                  {tech}
                </li>
              );
            })}
          </ul>
        </div>

        <Button href={quoteHref} variant="primary" className="mt-2 self-start lg:mt-auto">
          {t.requestQuote}
        </Button>
      </div>

      <div className="flex flex-col gap-8 lg:border-l lg:border-border lg:pl-12">
        <div className="flex flex-col gap-4">
          <h3 className={labelClass}>{t.whatWeBuild}</h3>
          <ul className="grid gap-x-8 sm:grid-cols-2" aria-label={fill(t.offerings, { title: service.title })}>
            {service.offerings.map((offering) => (
              <li key={offering.title} className="flex flex-col gap-1 border-t border-border py-4">
                <span className="text-small font-semibold text-foreground">{offering.title}</span>
                <span className="text-small text-muted">{offering.description}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className={labelClass}>{t.keyFeatures}</h3>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-small">
                <Check aria-hidden="true" strokeWidth={2.25} className="mt-[0.2em] size-3.5 shrink-0 text-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
