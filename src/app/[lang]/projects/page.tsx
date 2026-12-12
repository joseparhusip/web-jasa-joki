import type { Metadata } from "next";
import { getCategoryLabels, getProjectCategories, getProjects } from "@/data/projects";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { Container, SectionHeading } from "@/components/ui";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata(locale, "/projects", {
    title: t.projectsPage.metaTitle,
    description: t.projectsPage.metaDescription,
  });
}

export default async function ProjectsPage() {
  const { locale, t, href } = await getI18n();
  const projects = getProjects(locale);

  return (
    <>
      <Container className="flex flex-col gap-12 pt-12 pb-section sm:pt-16 lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow={t.projectsPage.eyebrow}
          title={t.projectsPage.title}
          description={t.projectsPage.description}
        />
        <ProjectGallery
          projects={projects}
          categories={getProjectCategories(locale)}
          categoryLabels={getCategoryLabels(locale)}
          caseHrefs={Object.fromEntries(projects.map((project) => [project.slug, href(`/projects/${project.slug}`)]))}
          contactHref={href("/contact")}
          t={{ ...t.gallery, prototype: t.common.prototype }}
        />
      </Container>
      <CtaBanner title={t.projectsPage.ctaTitle} />
    </>
  );
}
