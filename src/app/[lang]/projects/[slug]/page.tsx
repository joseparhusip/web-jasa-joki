import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCategory } from "@/types";
import { getCategoryLabels, getProjectBySlug, getProjects, projectSlugs } from "@/data/projects";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { localizedAlternates } from "@/i18n/metadata";
import { Badge, Button, Container, TextLink } from "@/components/ui";
import { CtaBanner } from "@/components/sections/CtaBanner";

type Params = { slug: string };

const categoryToService: Record<ProjectCategory, string> = {
  website: "web-development",
  mobile: "mobile-development",
  dashboard: "dashboard-development",
  uiux: "ui-ux-design",
};

export function generateStaticParams(): Params[] {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t, href } = await getI18n();
  const project = getProjectBySlug(slug, locale);
  if (!project) return { title: t.projectDetail.notFound };
  const path = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: localizedAlternates(locale, path),
    openGraph: {
      title: project.name,
      description: project.summary,
      url: href(path),
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { locale, t: dict, href } = await getI18n();
  const t = dict.projectDetail;
  const projects = getProjects(locale);
  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <article>
        <Container className="flex flex-col gap-10 pt-8 pb-section sm:pt-12">
          <TextLink href={href("/projects")} className="self-start text-small">
            <span className="inline-flex items-center gap-2">
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t.allProjects}
            </span>
          </TextLink>

          <header className="flex max-w-3xl flex-col gap-5">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-caption text-muted">
              <span>{getCategoryLabels(locale)[project.categories[0]]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.kind}</span>
              {project.status && (
                <Badge variant="accent" className="ml-1">
                  {dict.common.prototype}
                </Badge>
              )}
            </p>
            <h1 className="text-h1 font-semibold">{project.name}</h1>
            <p className="text-lead text-muted">{project.summary}</p>
            {(project.demoUrl || project.codeUrl) && (
              <div className="flex flex-col gap-3 sm:flex-row">
                {project.demoUrl && (
                  <Button href={project.demoUrl} {...external} rightIcon={<ArrowUpRight aria-hidden="true" className="size-4" />}>
                    {project.demoLabel ?? t.openDemo}
                  </Button>
                )}
                {project.codeUrl && (
                  <Button
                    href={project.codeUrl}
                    {...external}
                    variant="outline"
                    rightIcon={<ArrowUpRight aria-hidden="true" className="size-4" />}
                  >
                    {t.viewCode}
                  </Button>
                )}
              </div>
            )}
            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={t.techStack}>
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge variant="code">{tech}</Badge>
                </li>
              ))}
            </ul>
          </header>

          {/* The cover sits on a soft stage so the screenshot reads as a product, not a cropped image. */}
          <figure className="rounded-lg bg-surface p-3 sm:p-6 lg:p-10">
            <div
              className="skeleton overflow-hidden rounded-md border border-border shadow-elevated"
              style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}
            >
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1200px) 1080px, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
            <section aria-labelledby="overview-title" className="flex flex-col gap-3">
              <h2 id="overview-title" className="text-h3 font-semibold">
                {t.overview}
              </h2>
              <p className="text-body text-muted">{project.overview}</p>
            </section>
            <section aria-labelledby="highlights-title" className="flex flex-col gap-3">
              <h2 id="highlights-title" className="text-h3 font-semibold">
                {t.whatBuilt}
              </h2>
              <ol className="grid gap-x-8 sm:grid-cols-2">
                {project.highlights.map((item, i) => (
                  <li key={item} className="flex gap-3 border-t border-border py-4">
                    <span className="font-mono text-caption text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-small">{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {project.gallery.length > 1 && (
            <section aria-labelledby="screens-title" className="flex flex-col gap-6 border-t border-border pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="screens-title" className="text-h3 font-semibold">
                  {t.screens}
                </h2>
                <span className="text-small text-muted">{fill(t.screensCount, { count: project.gallery.length })}</span>
              </div>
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

          <nav aria-label={t.nextProjectLabel} className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link href={href(`/projects/${next.slug}`)} className="group flex min-h-11 flex-col gap-1">
              <span className="text-small text-muted">{t.nextProject}</span>
              <span className="inline-flex items-center gap-2 font-display text-h3 font-semibold group-hover:text-primary">
                {next.name}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Button href={href(`/contact?service=${categoryToService[project.categories[0]]}`)} variant="outline">
              {t.askSimilar}
            </Button>
          </nav>
        </Container>
      </article>
      <CtaBanner />
    </>
  );
}
