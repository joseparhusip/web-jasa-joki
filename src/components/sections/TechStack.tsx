import { projects } from "@/data/projects";
import { technologyCount, technologyGroups } from "@/data/technologies";
import { Container, Reveal, SectionHeading, TextLink } from "@/components/ui";
import { TechChip } from "./TechChip";

/*
  Rows per layer instead of equal columns, so a layer with two tools does not
  leave a tall empty box. Usage counts come from the real project stacks.
*/
export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="stack-title"
            index="04"
            eyebrow="Technology"
            title="Tools we build with"
            description="The stack behind our shipped projects. Each tool shows how many of the projects on this site use it."
          />
          <p className="shrink-0 font-mono text-caption text-muted">
            {technologyCount} tools · {projects.length} projects
          </p>
        </div>

        <ul className="flex flex-col border-t border-border">
          {technologyGroups.map((group, index) => (
            <Reveal
              as="li"
              key={group.label}
              delay={index * 60}
              className="grid gap-5 border-b border-border py-7 lg:grid-cols-[15rem_1fr] lg:gap-10"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-h3 font-semibold">{group.label}</h3>
                <p className="text-small text-muted">{group.note}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2.5" aria-label={`${group.label} tools`}>
                {group.items.map((tech) => (
                  <li key={tech.name}>
                    <TechChip tech={tech} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        <TextLink href="/projects" className="self-start">
          See where each tool was used
        </TextLink>
      </Container>
    </section>
  );
}
