import { isEmailConfigured, siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/utils";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { Button, Container, TextLink } from "@/components/ui";

type CtaBannerProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  href?: string;
};

/*
  One focused ask: short headline on the left, the action on the right. The
  steps already live in the Process section, so they are not repeated here.
*/
export async function CtaBanner({ title, description, ctaLabel, href }: CtaBannerProps) {
  const { t, href: localize } = await getI18n();
  return (
    <section aria-labelledby="cta-title" className="py-section-sm">
      <Container>
        <div className="on-dark grid gap-8 rounded-lg bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16 lg:px-14 lg:py-14">
          <div className="flex flex-col gap-3">
            <svg aria-hidden="true" viewBox="270 310 260 380" className="h-7 w-auto self-start text-accent">
              <path
                d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="52"
                strokeLinejoin="round"
              />
            </svg>
            <h2 id="cta-title" className="text-h2 font-semibold">
              {title ?? t.cta.title}
            </h2>
            <p className="max-w-xl text-body text-primary-muted">{description ?? t.cta.description}</p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Button href={href ?? localize("/contact")} size="lg" className="w-full sm:w-auto">
              {ctaLabel ?? t.cta.label}
            </Button>
            {isEmailConfigured && (
              <p className="text-small text-primary-muted">
                {t.cta.or}{" "}
                <TextLink href={buildMailtoUrl(siteConfig.contact.email, fill(t.cta.mailSubject, { name: siteConfig.name }))}>
                  {t.cta.emailDirectly}
                </TextLink>
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
