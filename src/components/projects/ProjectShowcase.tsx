"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { Badge, Button } from "@/components/ui";

const hostOf = (project: Project) =>
  project.demoUrl ? new URL(project.demoUrl).host : project.codeUrl ? new URL(project.codeUrl).host + new URL(project.codeUrl).pathname : project.slug;

/*
  A work index: pick a project on the left, see it whole on the right.
  Screens use object-contain at their own ratio, so nothing is cropped or zoomed.
  Tabs follow the WAI-ARIA pattern: roving tabindex, arrows, Home and End.
*/
type ShowcaseText = Dictionary["featured"] & { prototype: string };

export function ProjectShowcase({
  projects,
  caseHrefs,
  t,
}: {
  projects: Project[];
  /** Case study URL per project, already localized. */
  caseHrefs: string[];
  t: ShowcaseText;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const project = projects[active];

  // On phones the tabs are a horizontal strip; keep the chosen one in view.
  const select = (index: number, focus = false) => {
    setActive(index);
    const tab = tabs.current[index];
    if (focus) tab?.focus({ preventScroll: true });
    tab?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  };

  const focusTab = (index: number) => select((index + projects.length) % projects.length, true);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusTab(index + 1),
      ArrowRight: () => focusTab(index + 1),
      ArrowUp: () => focusTab(index - 1),
      ArrowLeft: () => focusTab(index - 1),
      Home: () => focusTab(0),
      End: () => focusTab(projects.length - 1),
    };
    if (keys[event.key]) {
      event.preventDefault();
      keys[event.key]();
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-12">
      <div
        role="tablist"
        aria-label={t.tablist}
        className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {projects.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`${baseId}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "group flex shrink-0 items-center gap-3 rounded-md border text-left transition-colors",
                "min-h-11 px-4 lg:min-h-12 lg:w-full lg:px-4",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-border-strong hover:bg-surface lg:border-transparent",
              )}
            >
              <span
                className={cn(
                  "hidden font-mono text-caption tabular-nums lg:block",
                  selected ? "text-accent" : "text-muted",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 truncate text-small font-semibold whitespace-nowrap lg:font-display lg:text-body">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="flex min-w-0 flex-col gap-6"
      >
        <div className="overflow-hidden rounded-lg border border-border-strong/50 bg-background shadow-elevated">
          <div className="flex h-9 items-center gap-2.5 border-b border-border bg-surface px-4">
            <span aria-hidden="true" className="size-2.5 shrink-0 rotate-45 rounded-[2px] bg-accent" />
            <span className="truncate font-mono text-caption text-muted">{hostOf(project)}</span>
            {project.status && (
              <Badge variant="accent" className="ml-auto shrink-0">
                {t.prototype}
              </Badge>
            )}
          </div>
          {/* Fixed 16:9 stage so switching projects never shifts the layout; contain keeps each screen whole. */}
          <div className="skeleton relative aspect-video">
            <Image
              key={project.slug}
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1280px) 820px, (min-width: 1024px) 65vw, 100vw"
              className="object-contain motion-safe:animate-[hero-rise_450ms_var(--ease-out-soft)_both]"
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
          {/* Two-line summary and one row of four tools keep this block the same height for every project. */}
          <div className="flex min-w-0 flex-col gap-3">
            <p className="line-clamp-2 min-h-[2lh] max-w-2xl text-body text-muted">{project.summary}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label={t.mainTech}>
              {project.stack.slice(0, 4).map((tech) => (
                <li key={tech}>
                  <Badge variant="code">{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={caseHrefs[active]} rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}>
              {t.caseStudy}
            </Button>
            {project.demoUrl && (
              <Button
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                rightIcon={<ArrowUpRight aria-hidden="true" className="size-4" />}
              >
                {project.demoLabel ?? t.liveDemo}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
