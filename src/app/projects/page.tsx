import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description: "Website, mobile application, dashboard and UI/UX design projects, filterable by category.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Container className="flex flex-col gap-12 pt-12 pb-section sm:pt-16 lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow="Projects"
          title="Projects by category"
          description="Websites, mobile apps, dashboards and design work we have built, with live demos and source code where they can be shared."
        />
        <ProjectGallery />
      </Container>
      <CtaBanner title="Have a project like one of these?" ctaLabel="Discuss Your Project" />
    </>
  );
}
