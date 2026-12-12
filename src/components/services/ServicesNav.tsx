"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

/*
  "On this page" list. Highlights the service currently in view so the visitor
  always knows where they are in a long page. Desktop: sticky column. Phone:
  a row of chips that scrolls sideways.
*/
export function ServicesNav({ items, title, label }: { items: Item[]; title: string; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      // A section counts as current once it crosses the upper third of the screen.
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="min-w-0 lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
      <p className="mb-3 font-mono text-caption text-muted">{title}</p>
      <ol className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item, index) => {
          const current = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-md px-3 text-small whitespace-nowrap transition-colors",
                  current
                    ? "bg-foreground text-background lg:bg-surface lg:text-foreground"
                    : "border border-border text-muted hover:text-foreground lg:border-transparent lg:hover:bg-surface",
                )}
              >
                <span className={cn("font-mono text-caption tabular-nums", current && "font-semibold")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
