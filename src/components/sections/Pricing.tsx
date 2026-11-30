import Link from "next/link";
import { ArrowUpRight, Clock, RotateCcw } from "lucide-react";
import { formatRupiah, pricingGroups, pricingNotes, type PricingPackage } from "@/data/pricing";
import { Button, Container, Reveal, SectionHeading } from "@/components/ui";

const unitLabel: Record<PricingPackage["unit"], string> = {
  "one-time": "one-time",
  "per screen": "per screen",
  "per month": "per month",
};

function Terms({ item }: { item: PricingPackage }) {
  if (item.revisions) {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <RotateCcw aria-hidden="true" className="size-3.5" />
        {item.revisions} revision {item.revisions === 1 ? "round" : "rounds"}
      </span>
    );
  }
  if (item.allowance) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Clock aria-hidden="true" className="size-3.5" />
        {item.allowance}
      </span>
    );
  }
  return null;
}

function Price({ item }: { item: PricingPackage }) {
  if (item.price === null) {
    return (
      <span className="flex flex-col items-end text-right">
        <span className="text-caption text-muted">price</span>
        <span className="font-display text-lead font-semibold whitespace-nowrap">Quoted per project</span>
      </span>
    );
  }
  return (
    <span className="flex flex-col items-end text-right">
      <span className="text-caption text-muted">from</span>
      <span className="font-display text-h3 leading-none font-bold whitespace-nowrap tabular-nums">
        {formatRupiah(item.price)}
      </span>
      <span className="mt-1 text-caption text-muted">{unitLabel[item.unit]}</span>
    </span>
  );
}

/*
  A rate card instead of eight identical cards: one row per package so prices
  line up in one column and can be compared at a glance. The whole row links to
  the inquiry form with the service preselected.
*/
function RateRow({ item }: { item: PricingPackage }) {
  const href = `/contact?service=${item.serviceId}`;
  return (
    <li className="group relative grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-b border-border py-6 transition-colors hover:bg-surface sm:px-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.5fr)_9.5rem_11rem_2rem] lg:items-center lg:gap-x-8 lg:py-7">
      <div className="flex flex-col gap-1">
        <h4 className="font-display text-h3 leading-tight font-semibold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {item.name}
            <span className="sr-only">, get a quote</span>
          </Link>
        </h4>
        <p className="text-small text-muted">{item.description}</p>
      </div>

      <div className="row-start-1 col-start-2 lg:hidden">
        <Price item={item} />
      </div>

      <ul className="col-span-2 flex flex-wrap gap-x-4 gap-y-1.5 text-small lg:col-span-1" aria-label={`${item.name} includes`}>
        {item.includes.map((line) => (
          <li key={line} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-foreground/60" />
            {line}
          </li>
        ))}
      </ul>

      <p className="col-span-2 flex items-center justify-between gap-4 font-mono text-caption text-muted lg:col-span-1">
        <Terms item={item} />
        <span className="inline-flex items-center gap-1 font-sans text-small font-medium text-foreground lg:hidden">
          Get a quote
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </p>

      <div className="hidden lg:block">
        <Price item={item} />
      </div>

      <span
        aria-hidden="true"
        className="hidden size-8 items-center justify-center rounded-sm border border-border-strong text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-has-[:focus-visible]:border-primary lg:inline-flex"
      >
        <ArrowUpRight className="size-4" />
      </span>
      {/* The stretched link above carries focus; this ring makes the focused row visible. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-sm ring-primary ring-offset-2 group-has-[:focus-visible]:ring-2"
      />
    </li>
  );
}

export function Pricing({ index = "06" }: { index?: string }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="pricing-title"
            index={index}
            eyebrow="Pricing"
            title="Starting prices"
            description="What each type of project usually starts at, with a fixed number of revision rounds. Pick a row to request a quotation for it."
          />
          <p className="shrink-0 font-mono text-caption text-muted">Prices in IDR · fixed quote before work starts</p>
        </div>

        <div className="flex flex-col gap-12">
          {pricingGroups.map((group, groupIndex) => (
            <Reveal key={group.label} delay={groupIndex * 60}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-foreground pb-3">
                <h3 className="flex items-baseline gap-3 font-display text-h3 font-semibold">
                  <span className="font-mono text-caption font-normal text-muted tabular-nums">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  {group.label}
                </h3>
                <p className="text-small text-muted">{group.note}</p>
              </div>
              <ul>
                {group.packages.map((item) => (
                  <RateRow key={item.name} item={item} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-8 rounded-lg bg-surface p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12">
          <ul className="flex flex-col gap-2.5 text-small text-muted">
            {pricingNotes.map((note) => (
              <li key={note} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-accent" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-3 lg:items-end lg:text-right">
            <p className="font-display text-lead font-semibold">Not on the list?</p>
            <Button href="/contact" variant="outline">
              Describe your project
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
