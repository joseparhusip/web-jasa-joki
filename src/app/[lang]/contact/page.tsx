import type { Metadata } from "next";
import { isEmailConfigured, siteConfig } from "@/config/site";
import { getFaqs } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { buildMailtoUrl } from "@/lib/utils";
import { Accordion, Container, SectionHeading, SocialLinks, TextLink } from "@/components/ui";
import { InquiryForm } from "@/components/contact/InquiryForm";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata(locale, "/contact", {
    title: t.contactPage.metaTitle,
    description: t.contactPage.metaDescription,
  });
}

function Placeholder({ children }: { children: string }) {
  return <span className="font-mono text-small text-muted">{children}</span>;
}

export default async function ContactPage() {
  const { locale, t: dict } = await getI18n();
  const t = dict.contactPage;
  const { email, location } = siteConfig.contact;
  const socialLabels = { email: dict.common.emailPrefix, newTab: dict.common.opensInNewTab };

  return (
    <>
      <Container className="flex flex-col gap-12 pt-12 pb-section sm:pt-16 lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
          <section aria-labelledby="inquiry-title" className="rounded-lg border border-border bg-background p-6 sm:p-10">
            <h2 id="inquiry-title" className="sr-only">
              {t.inquiryTitle}
            </h2>
            <InquiryForm locale={locale} t={{ ...dict.form, closeDialog: dict.common.closeDialog }} />
          </section>

          {/* Other ways to reach us: short, so the form stays the focus. */}
          <aside
            aria-label={t.otherWays}
            className="flex flex-col gap-6 rounded-lg bg-surface p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-height)+2rem)]"
          >
            <div className="flex flex-col gap-2">
              <p className="font-display text-lead font-semibold">{t.preferEmail}</p>
              {isEmailConfigured ? (
                <TextLink href={buildMailtoUrl(email)} className="self-start break-all">
                  {email}
                </TextLink>
              ) : (
                <Placeholder>{t.emailNotConfigured}</Placeholder>
              )}
            </div>
            {location && (
              <div className="flex flex-col gap-1">
                <p className="text-small text-muted">{t.basedIn}</p>
                <p className="text-small font-medium">{location}</p>
              </div>
            )}
            <div className="flex flex-col gap-3 border-t border-border pt-6">
              <p className="text-small text-muted">{t.followWork}</p>
              {siteConfig.social.length > 0 ? (
                <SocialLinks links={siteConfig.social} labels={socialLabels} />
              ) : (
                <Placeholder>{t.socialNotConfigured}</Placeholder>
              )}
            </div>
          </aside>
        </div>
      </Container>

      <section aria-labelledby="faq-title" className="bg-surface py-section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            id="faq-title"
            eyebrow={t.faqEyebrow}
            title={t.faqTitle}
            description={t.faqDescription}
          />
          <Accordion items={getFaqs(locale).map((faq) => ({ title: faq.question, content: <p>{faq.answer}</p> }))} defaultOpen={[0]} />
        </Container>
      </section>
    </>
  );
}
