"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types";
import { fill } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { ProjectCard } from "./ProjectCard";

type Filter = ProjectCategory | "all";

export type GalleryText = Dictionary["gallery"] & { prototype: string };

type ProjectGalleryProps = {
  projects: Project[];
  categories: { value: Filter; label: string }[];
  categoryLabels: Record<ProjectCategory, string>;
  /** Localized case-study URL per project slug. */
  caseHrefs: Record<string, string>;
  contactHref: string;
  t: GalleryText;
};

export function ProjectGallery({ projects, categories, categoryLabels, caseHrefs, contactHref, t }: ProjectGalleryProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: projects.length };
    for (const project of projects) for (const category of project.categories) result[category] = (result[category] ?? 0) + 1;
    return result;
  }, [projects]);

  const visible = filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));
  const activeLabel = categories.find((category) => category.value === filter)?.label ?? "";

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label={t.filterLabel} className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((category) => {
          const active = category.value === filter;
          return (
            <button
              key={category.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category.value)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border px-4 text-small font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-strong text-foreground hover:border-foreground hover:bg-surface",
              )}
            >
              {category.label}
              <span className={cn("font-mono text-caption tabular-nums", active ? "text-primary-muted" : "text-muted")}>
                {counts[category.value] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {fill(visible.length === 1 ? t.showingOne : t.showingMany, { count: visible.length, label: activeLabel })}
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                href={caseHrefs[project.slug]}
                categoryLabel={categoryLabels[project.categories[0]]}
                t={t}
                eager={index < 3}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border-strong p-8 sm:p-12">
          <h2 className="text-h3 font-semibold">{fill(t.emptyTitle, { label: activeLabel.toLowerCase() })}</h2>
          <p className="max-w-lg text-body text-muted">{t.emptyBody}</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setFilter("all")}>
              {t.showAll}
            </Button>
            <Button href={contactHref} variant="ghost">
              {t.askAbout}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
