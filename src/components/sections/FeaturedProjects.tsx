import { projects } from "@/data/projects";
import { Button, Container, SectionHeading } from "@/components/ui";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export function FeaturedProjects() {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="projects-title" className="py-section-lg">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow="Selected projects"
            title="Recent work"
            description="Pick a project to see the real screen, the stack behind it and where to try it."
          />
          <Button href="/projects" variant="outline" className="self-start md:self-auto">
            View all projects
          </Button>
        </div>
        <ProjectShowcase projects={projects} />
      </Container>
    </section>
  );
}
