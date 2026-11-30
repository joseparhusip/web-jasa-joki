import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Card, Container, SectionHeading } from "@/components/ui";

/* Renders nothing until real testimonials are added to data/testimonials.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading id="testimonials-title" index="07" eyebrow="Client feedback" title="What clients said after launch" />
        <ul className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={`${item.clientName}-${item.quote.slice(0, 16)}`}>
              <Card as="figure" variant="bordered" padding="lg" className="h-full gap-6">
                {item.rating && (
                  <p className="flex gap-0.5 text-primary" aria-label={`Rated ${item.rating} out of 5`}>
                    {Array.from({ length: item.rating }, (_, i) => (
                      <Star key={i} aria-hidden="true" className="size-4 fill-current" />
                    ))}
                  </p>
                )}
                <blockquote className="font-display text-h3 leading-snug">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto flex flex-col text-small">
                  <span className="font-semibold">{item.clientName}</span>
                  <span className="text-muted">{item.projectCategory}</span>
                </figcaption>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
