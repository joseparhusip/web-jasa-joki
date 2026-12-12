import { getPrinciples } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { Container, Reveal, SectionHeading } from "@/components/ui";

/*
  Heading across the top, then a compact three-column grid: six short rules read
  in one pass instead of a long two-column column beside an empty sidebar.
*/
export async function WhyChooseUs() {
  const { locale, t } = await getI18n();
  const principles = getPrinciples(locale);
  return (
    <section aria-labelledby="why-title" className="on-dark bg-primary py-section text-primary-foreground">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="why-title"
          index="04"
          layout="split"
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          description={t.why.description}
        />
        <ol className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => (
            <Reveal
              as="li"
              key={principle.title}
              delay={(index % 3) * 70}
              className="flex flex-col gap-2 bg-primary p-6 sm:p-7"
            >
              <span className="font-mono text-caption text-accent tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lead font-semibold">{principle.title}</h3>
              <p className="text-small text-primary-muted">{principle.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
