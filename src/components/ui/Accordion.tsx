"use client";

import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { id?: string; title: string; content: ReactNode };

type AccordionProps = {
  items: AccordionItem[];
  /** "single" closes the open item when another opens. */
  type?: "single" | "multiple";
  headingLevel?: "h3" | "h4";
  defaultOpen?: number[];
  className?: string;
};

export function Accordion({
  items,
  type = "single",
  headingLevel: Heading = "h3",
  defaultOpen = [],
  className,
}: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen);

  const toggle = (index: number) => {
    setOpen((current) => {
      const isOpen = current.includes(index);
      if (type === "single") return isOpen ? [] : [index];
      return isOpen ? current.filter((i) => i !== index) : [...current, index];
    });
  };

  return (
    <div className={cn("divide-y divide-border border-y border-border", className)}>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const buttonId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.id ?? item.title}>
            <Heading className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left text-lead font-medium text-foreground transition-colors hover:text-primary"
              >
                <span>{item.title}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-border-strong transition-[transform,background-color,color,border-color] duration-200",
                    "group-hover:border-primary",
                    isOpen && "rotate-45 border-primary bg-primary text-primary-foreground",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-14 text-body text-muted"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
