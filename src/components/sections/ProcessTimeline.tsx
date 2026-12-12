import { getProcessSteps } from "@/data/content";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { Container, Reveal, SectionHeading } from "@/components/ui";

/*
  A route, not a table: one rail links the six steps, and each step shows only
  its name and what you receive. Descriptions stay on the page they belong to,
  so the home page reads at a glance.
*/
export async function ProcessTimeline() {
  const { locale, t } = await getI18n();
  const processSteps = getProcessSteps(locale);
  const last = processSteps.length - 1;

  return (
    <section aria-labelledby="process-title" className="bg-surface py-section">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="process-title"
          align="center"
          index="03"
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          description={t.process.description}
        />

        <ol className="relative grid gap-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12 xl:grid-cols-6 xl:gap-x-4">
          {processSteps.map((step, index) => {
            const isLast = index === last;
            return (
              <Reveal
                as="li"
                key={step.title}
                delay={(index % 3) * 70}
                className="relative grid grid-cols-[2.75rem_1fr] gap-x-4 md:grid-cols-1 md:gap-y-5"
              >
                {/* Rail: vertical on phones, horizontal from tablet up; it runs from each node to the next. */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-11 bottom-[-2rem] left-[1.375rem] w-px bg-border-strong/60 md:top-[1.375rem] md:right-[-1.5rem] md:bottom-auto md:left-11 md:h-px md:w-auto xl:right-[-1rem]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 inline-flex size-11 items-center justify-center rounded-md font-mono text-small tabular-nums",
                    isLast ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex flex-col gap-3 pb-2 md:pb-0">
                  <h3 className="font-display text-lead leading-snug font-semibold">
                    <span className="sr-only">{fill(t.process.step, { count: index + 1 })}</span>
                    {step.title}
                  </h3>
                  <p className="flex flex-col gap-0.5">
                    <span className="text-caption text-muted">{t.process.youReceive}</span>
                    <span className="text-small font-medium text-foreground">{step.deliverable}</span>
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
