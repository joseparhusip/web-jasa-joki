import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { isEmailConfigured, siteConfig } from "@/config/site";
import { faqs } from "@/data/content";
import { buildMailtoUrl } from "@/lib/utils";
import { Accordion, Container, SectionHeading, SocialLinks, TextLink } from "@/components/ui";
import { InquiryForm } from "@/components/contact/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a project inquiry by email. Tell us what you want to build, your budget range and timeline.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", url: "/contact" },
};

function Placeholder({ children }: { children: string }) {
  return <span className="font-mono text-small text-muted">{children}</span>;
}

export default function ContactPage() {
  const { email, location } = siteConfig.contact;

  return (
    <>
      <Container className="grid gap-14 pt-12 pb-section sm:pt-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-10 lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <SectionHeading
            as="h1"
            size="page"
            eyebrow="Contact"
            title="Tell us what you want to build"
            description="Fill in the form and it lands straight in our inbox. Prefer to write it yourself? Email us at the address below."
          />

          <dl className="flex flex-col divide-y divide-border border-y border-border">
            <div className="flex items-start gap-4 py-5">
              <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="flex flex-col gap-0.5">
                <dt className="text-small text-muted">Email</dt>
                <dd>
                  {isEmailConfigured ? (
                    <TextLink href={buildMailtoUrl(email)}>
                      {email}
                    </TextLink>
                  ) : (
                    <Placeholder>[Email address not configured]</Placeholder>
                  )}
                </dd>
              </div>
            </div>
            {location && (
              <div className="flex items-start gap-4 py-5">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-small text-muted">Based in</dt>
                  <dd>{location}</dd>
                </div>
              </div>
            )}
            <div className="flex flex-col gap-2 py-5">
              <dt className="text-small text-muted">Social media</dt>
              <dd>
                {siteConfig.social.length > 0 ? (
                  <SocialLinks links={siteConfig.social} />
                ) : (
                  <Placeholder>[Social links not configured]</Placeholder>
                )}
              </dd>
            </div>
          </dl>
        </div>

        <section aria-labelledby="inquiry-title" className="flex flex-col gap-8 rounded-lg border border-border p-6 sm:p-10">
          <h2 id="inquiry-title" className="text-h2 font-semibold">
            Project inquiry
          </h2>
          <InquiryForm />
        </section>
      </Container>

      <section aria-labelledby="faq-title" className="bg-surface py-section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            id="faq-title"
            eyebrow="Questions"
            title="Before you send a brief"
            description="How the inquiry works, and what to expect from the first conversation."
          />
          <Accordion items={faqs.map((faq) => ({ title: faq.question, content: <p>{faq.answer}</p> }))} defaultOpen={[0]} />
        </Container>
      </section>
    </>
  );
}
