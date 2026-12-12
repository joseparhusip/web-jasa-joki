import { getProjects } from "@/data/projects";
import { getI18n } from "@/i18n/server";
import { Button, Container, SectionHeading } from "@/components/ui";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export async function FeaturedProjects() {
  const { locale, t, href } = await getI18n();
  const projects = getProjects(locale);
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="projects-title" className="py-section-lg">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow={t.featured.eyebrow}
            title={t.featured.title}
            description={t.featured.description}
          />
          <Button href={href("/projects")} variant="outline" className="self-start md:self-auto">
            {t.featured.viewAll}
          </Button>
        </div>
        <ProjectShowcase
          projects={projects}
          caseHrefs={projects.map((project) => href(`/projects/${project.slug}`))}
          t={{ ...t.featured, prototype: t.common.prototype }}
        />
      </Container>
    </section>
  );
}
