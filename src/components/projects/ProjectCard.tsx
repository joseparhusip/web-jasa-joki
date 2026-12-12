import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge, Card } from "@/components/ui";

type ProjectCardProps = {
  project: Project;
  /** Localized case-study URL. */
  href: string;
  categoryLabel: string;
  t: { details: string; techStack: string; prototype: string };
  headingLevel?: "h2" | "h3";
  /** Load immediately instead of lazily; for cards visible on first paint. */
  eager?: boolean;
};

export function ProjectCard({ project, href, categoryLabel, t, headingLevel: Heading = "h3", eager }: ProjectCardProps) {

  return (
    <Card
      as="article"
      variant="interactive"
      padding="none"
      className="h-full overflow-hidden"
    >
      <div className="skeleton relative aspect-video overflow-hidden border-b border-border">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
        />
        {project.status && (
          <Badge variant="accent" className="absolute top-3 left-3">
            {t.prototype}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted">
          <span className="font-medium text-foreground">{categoryLabel}</span>
          <span aria-hidden="true">/</span>
          <span>{project.kind}</span>
        </p>
        <Heading className="text-h3 font-semibold text-foreground">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-md">
            {project.name}
          </Link>
        </Heading>
        <p className="text-body text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label={t.techStack}>
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Badge variant="code">{tech}</Badge>
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-small font-medium text-primary">
          {t.details}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Card>
  );
}
