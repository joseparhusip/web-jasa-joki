import { isEmailConfigured, siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/utils";
import { Button, Container, TextLink } from "@/components/ui";

type CtaBannerProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  href?: string;
};

/*
  The doubt at this point is "what happens after I click?", so the panel
  answers it with the three real first steps instead of decoration.
*/
const nextSteps = [
  { title: "Send a short brief", description: "Use the form or write an email. A few sentences about the problem are enough." },
  { title: "We reply with questions", description: "So the scope matches what you need, not a template." },
  { title: "Get a fixed quotation", description: "Scope and price in writing before any work starts." },
];

export function CtaBanner({
  title = "Have an idea? Let's work out what to build first.",
  description = "Tell us about your project and we'll turn it into a clear scope, a plan and a quotation.",
  ctaLabel = "Discuss Your Project",
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section aria-labelledby="cta-title" className="py-section-sm">
      <Container>
        <div className="on-dark relative isolate grid overflow-hidden rounded-lg bg-primary text-primary-foreground lg:grid-cols-[1.2fr_1fr]">
          {/* Brand chevron from the Forvex mark, cropped at the edge as a quiet watermark behind the steps. */}
          <svg
            aria-hidden="true"
            viewBox="270 310 260 380"
            className="pointer-events-none absolute -right-16 -bottom-24 -z-10 h-[26rem] text-white opacity-[0.045] sm:h-[32rem] lg:-right-10 lg:-bottom-16"
          >
            <path
              d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="52"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col gap-8 px-6 py-12 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            <div className="flex flex-col gap-4">
              <h2 id="cta-title" className="text-h1 font-semibold">
                {title}
              </h2>
              <p className="max-w-xl text-lead text-primary-muted">{description}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <Button href={href} size="lg" className="w-full sm:w-auto">
                {ctaLabel}
              </Button>
              {isEmailConfigured && (
                <p className="text-small text-primary-muted">
                  or email{" "}
                  <TextLink href={buildMailtoUrl(siteConfig.contact.email, `Project inquiry for ${siteConfig.name}`)}>
                    {siteConfig.contact.email}
                  </TextLink>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 border-t border-white/10 px-6 py-10 sm:px-12 lg:border-t-0 lg:border-l lg:px-12 lg:py-16">
            <p className="font-mono text-caption text-primary-muted">What happens next</p>
            <ol className="flex flex-col">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-white/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
                  <span className="font-mono text-small text-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-lead font-semibold text-primary-foreground">{step.title}</span>
                    <span className="text-small text-primary-muted">{step.description}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
