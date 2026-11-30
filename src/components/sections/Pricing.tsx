import { Check, Clock, RotateCcw } from "lucide-react";
import { formatRupiah, pricingGroups, pricingNotes, type PricingPackage } from "@/data/pricing";
import { Button, Card, CardDescription, CardTitle, Container, Reveal, SectionHeading } from "@/components/ui";

/* Title block, price, terms, includes, action. */
const PRICE_CARD_ROWS = 5;

const unitLabel: Record<PricingPackage["unit"], string> = {
  "one-time": "One-time payment",
  "per screen": "Per screen",
  "per month": "Per month",
};

/*
  Every card has the same row structure (title, description, price, terms,
  includes, action) with fixed heights for the first rows, so the rows line
  up across a group instead of drifting with text length.
*/
function PriceCard({ item }: { item: PricingPackage }) {
  return (
    <Card variant="bordered" padding="lg" rows={PRICE_CARD_ROWS} className="gap-y-6">
      <div className="flex flex-col gap-2">
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </div>

      <div className="flex flex-col gap-1 border-t border-border pt-5">
        <span className="text-small text-muted">{item.price !== null ? "Starts at" : "Price"}</span>
        <span className="font-display text-h3 font-bold whitespace-nowrap tabular-nums">
          {item.price !== null ? formatRupiah(item.price) : "Quoted per project"}
        </span>
        <span className="text-small text-muted">{item.price !== null ? unitLabel[item.unit] : "After a free data review"}</span>
      </div>

      {/* Always rendered (even empty) so every card keeps the same five grid rows. */}
      <p className="flex items-center gap-2.5 self-start rounded-sm bg-surface px-3 py-2.5 text-small">
          {item.revisions ? (
            <>
              <RotateCcw aria-hidden="true" className="size-4 shrink-0 text-foreground" />
              <strong className="font-semibold">
                {item.revisions} revision {item.revisions === 1 ? "round" : "rounds"}
              </strong>
            </>
          ) : (
            <>
              <Clock aria-hidden="true" className="size-4 shrink-0 text-foreground" />
              <strong className="font-semibold">{item.allowance}</strong>
            </>
          )}
      </p>

      <ul className="flex flex-col gap-2.5">
        {item.includes.map((line) => (
          <li key={line} className="flex gap-3 text-small">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="self-end">
        <Button href={`/contact?service=${item.serviceId}`} variant="outline" fullWidth>
          {item.price !== null ? "Get a quote" : "Ask for a data review"}
        </Button>
      </div>
    </Card>
  );
}

/*
  A price list grouped by kind of work rather than three tiers with a
  highlighted middle: the packages are different products, not levels.
*/
export function Pricing({ index = "06" }: { index?: string }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-section">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="pricing-title"
          index={index}
          eyebrow="Pricing"
          title="Starting prices"
          description="What each type of project usually starts at, with a fixed number of revision rounds. Send your brief and we reply with a fixed quotation before any work begins."
        />

        <div className="flex flex-col gap-14">
          {pricingGroups.map((group) => (
            <div key={group.label} className="grid gap-6 lg:grid-cols-[13rem_1fr] lg:gap-10">
              <div className="flex flex-col gap-1 border-t-2 border-primary pt-4">
                <h3 className="font-display text-h3 font-semibold">{group.label}</h3>
                <p className="text-small text-muted">{group.note}</p>
              </div>
              <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {group.packages.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.name}
                    delay={i * 60}
                    className="grid grid-rows-subgrid"
                    style={{ gridRow: `span ${PRICE_CARD_ROWS}` }}
                  >
                    <PriceCard item={item} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="flex flex-col gap-2 rounded-md bg-surface p-5 text-small text-muted sm:p-6">
          {pricingNotes.map((note) => (
            <li key={note} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-accent" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
