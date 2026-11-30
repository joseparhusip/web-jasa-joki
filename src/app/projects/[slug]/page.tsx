import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { ProjectCategory } from "@/types";
import { categoryLabel, getProjectBySlug, projects } from "@/data/projects";
import { Badge, Button, Container, FrameMarks, TextLink } from "@/components/ui";
import { CtaBanner } from "@/components/sections/CtaBanner";

type Params = { slug: string };

const categoryToService: Record<ProjectCategory, string> = {
  website: "web-development",
  mobile: "mobile-development",
  dashboard: "dashboard-development",
  uiux: "ui-ux-design",
};

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <article>
        <Container className="flex flex-col gap-10 pt-8 pb-section sm:pt-12">
          <TextLink href="/projects" className="self-start text-small">
            <span className="inline-flex items-center gap-2">
              <ArrowLeft aria-hidden="true" className="size-4" />
              All projects
            </span>
          </TextLink>

          <header className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                {project.categories.map((category) => (
                  <Badge key={category} variant={category === project.categories[0] ? "primary" : "outline"}>
                    {categoryLabel[category]}
                  </Badge>
                ))}
                {project.status && <Badge variant="accent">{project.status}</Badge>}
              </div>
              <h1 className="text-h1 font-semibold">{project.name}</h1>
              <p className="text-lead text-muted">{project.summary}</p>
              {(project.demoUrl || project.codeUrl) && (
                <div className="flex flex-col gap-3 sm:flex-row">
                  {project.demoUrl && (
                    <Button href={project.demoUrl} {...external} rightIcon={<ArrowUpRight aria-hidden="true" className="size-4" />}>
                      {project.demoLabel ?? "Open live demo"}
                    </Button>
                  )}
                  {project.codeUrl && (
                    <Button
                      href={project.codeUrl}
                      {...external}
                      variant="outline"
                      rightIcon={<ArrowUpRight aria-hidden="true" className="size-4" />}
                    >
                      View source code
                    </Button>
                  )}
                </div>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex flex-col gap-1">
                <dt className="text-small text-muted">Category</dt>
                <dd className="font-medium">{categoryLabel[project.categories[0]]}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-small text-muted">Type</dt>
                <dd className="font-medium">{project.kind}</dd>
              </div>
              <div className="col-span-2 flex flex-col gap-2">
                <dt className="text-small text-muted">Technology stack</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="code">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </header>

          <figure className="relative">
            <FrameMarks className="hidden sm:block" />
            <div
              className="skeleton overflow-hidden rounded-lg border border-border"
              style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
            >
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1200px) 1150px, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <section aria-labelledby="overview-title" className="flex flex-col gap-4">
              <h2 id="overview-title" className="text-h3 font-semibold">
                Overview
              </h2>
              <p className="text-lead text-muted">{project.overview}</p>
            </section>
            <section aria-labelledby="highlights-title" className="flex flex-col gap-5">
              <h2 id="highlights-title" className="text-h3 font-semibold">
                What was built
              </h2>
              <ul className="flex flex-col gap-4">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-body">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {project.gallery.length > 1 && (
            <section aria-labelledby="screens-title" className="flex flex-col gap-6 border-t border-border pt-10">
              <h2 id="screens-title" className="text-h3 font-semibold">
                Screens <span className="font-mono text-small font-normal text-muted">{project.gallery.length}</span>
              </h2>
              <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2">
                {project.gallery.map((image) => (
                  <li key={image.src}>
                    <figure className="flex flex-col gap-3">
                      <div
                        className="skeleton overflow-hidden rounded-md border border-border"
                        style={{ aspectRatio: `${image.width} / ${image.height}` }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(min-width: 768px) 560px, 100vw"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="text-small text-muted">{image.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="Next project" className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link href={`/projects/${next.slug}`} className="group flex min-h-11 flex-col gap-1">
              <span className="text-small text-muted">Next project</span>
              <span className="inline-flex items-center gap-2 font-display text-h3 font-semibold group-hover:text-primary">
                {next.name}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Button href={`/contact?service=${categoryToService[project.categories[0]]}`} variant="outline">
              Ask about a similar project
            </Button>
          </nav>
        </Container>
      </article>
      <CtaBanner />
    </>
  );
}
