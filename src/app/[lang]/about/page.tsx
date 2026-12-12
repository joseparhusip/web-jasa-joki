import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPrinciples } from "@/data/content";
import { getTechnologyGroups } from "@/data/technologies";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { TechChip } from "@/components/sections/TechChip";
import { Card, CardDescription, CardTitle, Container, FrameMarks, SectionHeading, TextLink } from "@/components/ui";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata(locale, "/about", {
    title: t.aboutPage.metaTitle,
    description: fill(t.aboutPage.metaDescription, { name: siteConfig.name }),
  });
}

export default async function AboutPage() {
  const { locale, t: dict, href } = await getI18n();
  const t = dict.aboutPage;
  const principles = getPrinciples(locale);
  const technologyGroups = getTechnologyGroups(locale);

  return (
    <>
      <Container className="grid gap-12 pt-12 pb-section sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow={t.eyebrow}
          title={t.title}
          description={fill(t.description, { name: siteConfig.name })}
        />
        {dict.site.nameStory && (
          <div className="relative rounded-lg bg-surface p-8">
            <FrameMarks />
            <p className="font-display text-h3 leading-snug">{dict.site.nameStory}</p>
          </div>
        )}
      </Container>

      <section aria-labelledby="vision-title" className="on-dark bg-primary py-section text-primary-foreground">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-caption text-primary-muted">{t.visionLabel}</p>
            <h2 id="vision-title" className="text-h2 font-semibold">
              {t.vision}
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-caption text-primary-muted">{t.missionLabel}</p>
            <p className="text-lead text-primary-muted">{t.mission}</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="py-section">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            id="principles-title"
            eyebrow={t.principlesEyebrow}
            title={t.principlesTitle}
            description={t.principlesDescription}
          />
          <ol className="grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <li key={principle.title} className="flex flex-col gap-2 border-t border-border py-6">
                <span className="font-mono text-caption text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 font-semibold">{principle.title}</h3>
                <p className="text-body text-muted">{principle.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="philosophy-title" className="bg-surface py-section">
        <Container width="narrow" className="flex flex-col gap-6">
          <p className="font-mono text-caption text-muted">{t.philosophyEyebrow}</p>
          <h2 id="philosophy-title" className="text-h2 font-semibold">
            {t.philosophyTitle}
          </h2>
          <div className="flex flex-col gap-5 text-lead text-muted">
            <p>{t.philosophy1}</p>
            <p>{t.philosophy2}</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="expertise-title" className="py-section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            id="expertise-title"
            eyebrow={t.expertiseEyebrow}
            title={t.expertiseTitle}
            description={t.expertiseDescription}
          />
          <dl className="flex flex-col">
            {technologyGroups.map((group) => (
              <div key={group.id} className="grid gap-3 border-t border-border py-6 sm:grid-cols-[10rem_1fr]">
                <dt className="flex flex-col">
                  <span className="font-semibold">{group.label}</span>
                  <span className="text-small text-muted">{group.note}</span>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li key={tech.name}>
                        <TechChip tech={tech} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
            <div className="border-t border-border pt-6">
              <TextLink href={href("/services")}>{t.seeServices}</TextLink>
            </div>
          </dl>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="pb-section">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="values-title" eyebrow={t.valuesEyebrow} title={t.valuesTitle} />
          <ul className="grid gap-6 md:grid-cols-2">
            {t.values.map((value) => (
              <li key={value.title}>
                <Card variant="bordered" className="h-full gap-2">
                  <CardTitle size="sm">{value.title}</CardTitle>
                  <CardDescription>{value.description}</CardDescription>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
