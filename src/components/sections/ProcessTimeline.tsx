import { ChevronRight } from "lucide-react";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";
import { Container, Reveal, SectionHeading } from "@/components/ui";

/*
  All six steps visible at once, left to right like the Forvex chevron: the
  point of this section is that every step ends in something reviewable, so the
  deliverables sit on one aligned row instead of hiding behind a click.
  Each step spans four shared subgrid rows (rail, title, description,
  deliverable) so every part lines up across columns.
*/
const STEP_ROWS = 4;

export function ProcessTimeline() {
  const last = processSteps.length - 1;

  return (
    <section aria-labelledby="process-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="process-title"
            index="05"
            eyebrow="Process"
            title="From first message to handover"
            description="Six steps, and each one ends with something you can review before the next begins."
          />
          <p className="shrink-0 font-mono text-caption text-muted">
            {processSteps.length} steps · {processSteps.length} deliverables
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3 xl:grid-cols-6">
          {processSteps.map((step, index) => {
            const isLast = index === last;
            return (
              <Reveal
                as="li"
                key={step.title}
                delay={(index % 3) * 70}
                className="grid grid-rows-subgrid gap-y-4 bg-background p-6 xl:p-5"
                style={{ gridRow: `span ${STEP_ROWS}` }}
              >
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span
                    className={cn(
                      "inline-flex h-7 min-w-9 items-center justify-center rounded-sm px-1.5 font-mono text-caption tabular-nums",
                      isLast ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-border-strong/50" />
                  {isLast ? (
                    <span className="font-mono text-caption text-foreground">Live</span>
                  ) : (
                    <ChevronRight className="size-4 shrink-0 rotate-90 text-muted md:rotate-0" />
                  )}
                </div>

                <h3 className="font-display text-lead leading-snug font-semibold">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-small text-muted">{step.description}</p>

                <div className="flex flex-col gap-1 self-start border-t border-border pt-4">
                  <span className="font-mono text-caption text-muted">You receive</span>
                  <span className="text-small font-medium text-foreground">{step.deliverable}</span>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
