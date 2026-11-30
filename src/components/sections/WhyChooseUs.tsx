import { principles } from "@/data/content";
import { Container, Reveal, SectionHeading } from "@/components/ui";

/* Text-led on the dark surface: these are working rules, so they read as a list, not as feature cards. */
export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="on-dark bg-primary py-section text-primary-foreground">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)] lg:self-start">
          <SectionHeading
            id="why-title"
            index="03"
            eyebrow="How we work"
            title="Rules we hold every project to"
            description="Six commitments that shape how we scope, design, write and test your product."
          />
        </div>
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal as="li" key={principle.title} delay={(index % 2) * 80} className="flex flex-col gap-3 border-t border-white/15 py-8">
              <span className="font-mono text-caption text-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-h3 font-semibold">{principle.title}</h3>
              <p className="text-body text-primary-muted">{principle.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
