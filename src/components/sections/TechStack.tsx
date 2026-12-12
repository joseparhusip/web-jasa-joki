import { getTechnologyGroups } from "@/data/technologies";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { Container, Reveal, SectionHeading } from "@/components/ui";
import { TechChip } from "./TechChip";

/*
  One row per layer, with tools in equal-width tiles so every row lines up.
  Logo and name only: the extra labels made the rows ragged and noisy.
*/
export async function TechStack() {
  const { locale, t } = await getI18n();
  const technologyGroups = getTechnologyGroups(locale);
  return (
    <section aria-labelledby="stack-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="stack-title"
          index="06"
          eyebrow={t.tech.eyebrow}
          title={t.tech.title}
          description={t.tech.description}
        />

        <ul className="flex flex-col border-t border-border">
          {technologyGroups.map((group, index) => (
            <Reveal
              as="li"
              key={group.id}
              delay={index * 60}
              className="grid gap-4 border-b border-border py-6 lg:grid-cols-[13rem_1fr] lg:items-center lg:gap-10"
            >
              <h3 className="font-display text-lead font-semibold">{group.label}</h3>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4" aria-label={fill(t.tech.tools, { group: group.label })}>
                {group.items.map((tech) => (
                  <li key={tech.name}>
                    <TechChip tech={tech} className="w-full" />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
