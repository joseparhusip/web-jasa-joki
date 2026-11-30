"use client";

import { useMemo, useState } from "react";
import type { ProjectCategory } from "@/types";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { ProjectCard } from "./ProjectCard";

type Filter = ProjectCategory | "all";

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: projects.length };
    for (const project of projects) for (const category of project.categories) result[category] = (result[category] ?? 0) + 1;
    return result;
  }, []);

  const visible = filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));
  const activeLabel = projectCategories.find((category) => category.value === filter)?.label ?? "";

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filter projects by category" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {projectCategories.map((category) => {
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
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in {activeLabel}
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <li key={project.slug}>
              <ProjectCard project={project} eager={index < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border-strong p-8 sm:p-12">
          <h2 className="text-h3 font-semibold">No {activeLabel.toLowerCase()} projects to show yet</h2>
          <p className="max-w-lg text-body text-muted">
            This category has no published projects at the moment. You can see every project, or ask us about this kind of
            work directly.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setFilter("all")}>
              Show all projects
            </Button>
            <Button href="/contact" variant="ghost">
              Ask about this work
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
