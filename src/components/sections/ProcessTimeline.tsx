"use client";

import { useState } from "react";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/ui";

/*
  Six real steps, shown as a selectable timeline: the rail gives the whole
  sequence at a glance, the panel shows what you receive at the chosen step.
*/
export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const step = processSteps[active];

  return (
    <section aria-labelledby="process-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          id="process-title"
          index="05"
          eyebrow="Process"
          title="From first message to handover"
          description="Each step ends with something you can review. Select a step to see what it produces."
        />

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <ol className="relative flex flex-col">
            <span aria-hidden="true" className="absolute top-6 bottom-6 left-[1.4375rem] w-px bg-border-strong/50" />
            {processSteps.map((item, index) => {
              const isActive = index === active;
              const isPast = index < active;
              return (
                <li key={item.title} className="relative">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(index)}
                    className={cn(
                      "group flex w-full items-start gap-5 rounded-md py-3 pr-4 text-left transition-colors",
                      isActive ? "bg-background" : "hover:bg-background/60",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border font-mono text-small tabular-nums transition-colors",
                        isActive
                          ? "border-primary bg-accent text-accent-foreground"
                          : isPast
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border-strong bg-surface text-foreground group-hover:border-primary",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex flex-col gap-1 pt-2.5">
                      <span className={cn("font-display text-h3 font-semibold", !isActive && "text-foreground/85")}>
                        {item.title}
                      </span>
                      {/* Mobile shows the detail inline; desktop moves it to the side panel. */}
                      {isActive && <span className="text-body text-muted lg:hidden">{item.description}</span>}
                      {isActive && (
                        <span className="text-small font-medium text-primary lg:hidden">You receive: {item.deliverable}</span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div aria-live="polite" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-height)+2rem)] flex flex-col gap-6 rounded-lg border border-border bg-background p-8">
              <p className="font-mono text-caption text-muted">
                Step {String(active + 1).padStart(2, "0")} of {String(processSteps.length).padStart(2, "0")}
              </p>
              <h3 className="text-h2 font-semibold">{step.title}</h3>
              <p className="text-lead text-muted">{step.description}</p>
              <div className="flex flex-col gap-1 border-t border-border pt-6">
                <span className="text-small text-muted">You receive</span>
                <span className="text-body font-medium">{step.deliverable}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
