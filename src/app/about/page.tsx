import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { principles } from "@/data/content";
import { technologyGroups } from "@/data/technologies";
import { TechChip } from "@/components/sections/TechChip";
import { Card, CardDescription, CardTitle, Container, FrameMarks, SectionHeading, TextLink } from "@/components/ui";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About",
  description: `How ${siteConfig.name} works: our vision, mission, working principles and the technical areas we cover.`,
  alternates: { canonical: "/about" },
  openGraph: { title: "About", url: "/about" },
};

const values = [
  {
    title: "Say what we will deliver, then deliver that",
    description: "Scope is written down before work starts. If it has to change, we agree the change in writing first.",
  },
  {
    title: "Show work early",
    description: "You see wireframes, prototypes and preview builds while there is still time to change direction.",
  },
  {
    title: "Leave the code better documented than we found it",
    description: "Every handover includes notes another developer can follow, so you are never locked in to us.",
  },
  {
    title: "Be honest about trade-offs",
    description: "When a feature costs more than it returns, we say so and suggest a smaller version.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="grid gap-12 pt-12 pb-section sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pt-20">
        <SectionHeading
          as="h1"
          size="page"
          eyebrow="About"
          title="A software studio for businesses that need the thing to work"
          description={`${siteConfig.name} designs and builds websites, mobile apps, dashboards and data tools. We take a project from the first conversation to a launched product, and stay on for maintenance when you need it.`}
        />
        {siteConfig.nameStory && (
          <div className="relative rounded-lg bg-surface p-8">
            <FrameMarks />
            <p className="font-display text-h3 leading-snug">{siteConfig.nameStory}</p>
          </div>
        )}
      </Container>

      <section aria-labelledby="vision-title" className="on-dark bg-primary py-section text-primary-foreground">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-caption text-primary-muted">Vision</p>
            <h2 id="vision-title" className="text-h2 font-semibold">
              Every business we work with runs on software it understands and owns.
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-caption text-primary-muted">Mission</p>
            <p className="text-lead text-primary-muted">
              Build digital products that solve one clearly named problem at a time, explain every decision in plain language,
              and hand over code and documentation that the client can keep using without us.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="py-section">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            id="principles-title"
            eyebrow="Working principles"
            title="How a project runs"
            description="The same six principles from the homepage, applied to every engagement regardless of size."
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
          <p className="font-mono text-caption text-muted">Development philosophy</p>
          <h2 id="philosophy-title" className="text-h2 font-semibold">
            Small, tested releases beat one big reveal
          </h2>
          <div className="flex flex-col gap-5 text-lead text-muted">
            <p>
              We break a project into parts you can use and review on their own. A booking flow ships before the reporting
              screen; a working prototype comes before polished visuals. Each part is tested on real phones and desktop
              browsers before it is called done.
            </p>
            <p>
              We prefer a short list of maintained tools over a long list of trendy ones, and we write code for the next
              developer who reads it, who may not be us. That keeps the cost of the next change low.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="expertise-title" className="py-section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            id="expertise-title"
            eyebrow="Technical expertise"
            title="Where we can help"
            description="Interface, mobile, backend and data work, with design running through all of it."
          />
          <dl className="flex flex-col">
            {technologyGroups.map((group) => (
              <div key={group.label} className="grid gap-3 border-t border-border py-6 sm:grid-cols-[10rem_1fr]">
                <dt className="flex flex-col">
                  <span className="font-semibold">{group.label}</span>
                  <span className="text-small text-muted">{group.note}</span>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li key={tech.name}>
                        <TechChip tech={tech} showUsage={false} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
            <div className="border-t border-border pt-6">
              <TextLink href="/services">See how these map to our services</TextLink>
            </div>
          </dl>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="pb-section">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="values-title" eyebrow="Professional values" title="What you can hold us to" />
          <ul className="grid gap-6 md:grid-cols-2">
            {values.map((value) => (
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
