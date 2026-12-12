import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { formatPrice, getPricingGroups, type Currency, type PricingPackage, type PricingUnit } from "@/data/pricing";
import { fill, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getI18n } from "@/i18n/server";
import { Container, Reveal, SectionHeading, TextLink } from "@/components/ui";
import { CurrencyScope, CurrencyToggle } from "./CurrencySwitch";

type PricingText = Dictionary["pricing"];

/* One-time is the default, so only the units that change the meaning get a suffix. */
const unitSuffix = (unit: PricingUnit, t: PricingText): string | null =>
  unit === "per screen" ? t.perScreen : unit === "per month" ? t.perMonth : null;

/* A plain label and value: no icon, so it never reads as a refresh or loading control. */
function Terms({ item, t }: { item: PricingPackage; t: PricingText }) {
  if (!item.revisions && !item.allowance) return null;
  const label = item.revisions ? t.revisions : t.bugFixes;
  const value = item.revisions
    ? fill(item.revisions === 1 ? t.roundOne : t.roundMany, { count: item.revisions })
    : item.allowance;
  return (
    <span className="flex flex-col gap-0.5">
      <span className="text-caption text-muted">{label}</span>
      <span className="text-small font-semibold text-foreground">{value}</span>
    </span>
  );
}

function Amount({ item, currency, t }: { item: PricingPackage; currency: Currency; t: PricingText }) {
  const price = formatPrice(item, currency);
  if (price === null) {
    return <span className="text-small font-semibold whitespace-nowrap text-foreground">{t.quoted}</span>;
  }
  const suffix = unitSuffix(item.unit, t);
  return (
    <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
      <span className="font-display text-h3 leading-none font-bold tabular-nums">{price}</span>
      {suffix && <span className="text-small text-muted">{suffix}</span>}
    </span>
  );
}

/* Indonesian shows Rupiah only. English carries both; CurrencyScope picks the visible one. */
function Price({ item, locale, t }: { item: PricingPackage; locale: Locale; t: PricingText }) {
  if (locale === "id") return <Amount item={item} currency="idr" t={t} />;
  return (
    <>
      <span data-price="usd">
        <Amount item={item} currency="usd" t={t} />
      </span>
      <span data-price="idr">
        <Amount item={item} currency="idr" t={t} />
      </span>
    </>
  );
}

/*
  A rate card instead of eight identical cards: one row per package so prices
  line up in one column and can be compared at a glance. The whole row links to
  the inquiry form with the service preselected.
*/
type RowProps = { item: PricingPackage; href: string; locale: Locale; t: PricingText };

function RateRow({ item, href, locale, t }: RowProps) {
  return (
    <li className="group relative grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-b border-border py-6 transition-colors hover:bg-surface sm:px-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.5fr)_9rem_12rem_1.25rem] lg:items-center lg:gap-x-8 lg:py-7">
      <div className="flex flex-col gap-1">
        <h4 className="font-display text-h3 leading-tight font-semibold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {item.name}
            <span className="sr-only">{t.getQuoteSr}</span>
          </Link>
        </h4>
        <p className="text-small text-muted">{item.description}</p>
      </div>

      <div className="row-start-1 col-start-2 pt-1 lg:hidden">
        <Price item={item} locale={locale} t={t} />
      </div>

      <ul
        className="col-span-2 flex flex-col gap-1.5 text-small lg:col-span-1"
        aria-label={fill(t.includes, { name: item.name })}
      >
        {item.includes.map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <Check aria-hidden="true" strokeWidth={2.25} className="mt-[0.2em] size-3.5 shrink-0 text-foreground/60" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="col-span-2 flex items-end justify-between gap-4 lg:col-span-1 lg:items-center">
        <Terms item={item} t={t} />
        <span className="inline-flex items-center gap-1 font-sans text-small font-medium text-foreground lg:hidden">
          {t.getQuote}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </div>

      <div className="hidden justify-end lg:flex">
        <Price item={item} locale={locale} t={t} />
      </div>

      <ArrowUpRight
        aria-hidden="true"
        className="hidden size-5 text-muted transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground lg:block"
      />
      {/* The stretched link above carries focus; this ring makes the focused row visible. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-sm ring-primary ring-offset-2 group-has-[:focus-visible]:ring-2"
      />
    </li>
  );
}

export async function Pricing({ index = "05" }: { index?: string }) {
  const { locale, t: dict, href } = await getI18n();
  const t = dict.pricing;
  const pricingGroups = getPricingGroups(locale);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="pricing-title"
            index={index}
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          {locale === "en" && (
            <CurrencyToggle label={t.currencyLabel} usdLabel={t.currencyUsd} idrLabel={t.currencyIdr} />
          )}
        </div>

        <CurrencyScope className="flex flex-col gap-12">
          {pricingGroups.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 60}>
              <h3 className="border-b-2 border-foreground pb-3 font-display text-h3 font-semibold">{group.label}</h3>
              <ul>
                {group.packages.map((item) => (
                  <RateRow
                    key={item.id}
                    item={item}
                    href={href(`/contact?service=${item.serviceId}`)}
                    locale={locale}
                    t={t}
                  />
                ))}
              </ul>
            </Reveal>
          ))}
        </CurrencyScope>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="max-w-2xl text-small text-muted">
            {t.footnote}
          </p>
          <TextLink href={href("/contact")} className="shrink-0">
            {t.notOnList}
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
