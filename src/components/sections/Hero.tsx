import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/data/projects";
import { fill } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { Button, Container } from "@/components/ui";
import { HeroShowcase } from "./HeroShowcase";

export async function Hero() {
  const { locale, t, href } = await getI18n();
  const projects = getProjects(locale);
  const total = projects.length;
  const live = projects.filter((project) => project.demoUrl).length;

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-14 pt-10 pb-section-sm sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-16 lg:pb-section">
        <div className="flex flex-col gap-7">
          <p className="font-mono text-caption text-muted">{siteConfig.tagline}</p>
          <h1
            id="hero-title"
            className="text-[clamp(2.375rem,1.7rem+2.9vw,4rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground"
          >
            {t.hero.headline}{" "}
            {/* The one accent moment on light pages: an orange stroke under the brand word. */}
            <span className="underline decoration-accent decoration-[0.09em] underline-offset-[0.14em]">{t.hero.headlineAccent}</span>
          </h1>
          <p className="max-w-lg text-lead text-muted">
            {t.hero.lead}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={href("/contact")} size="lg">
              {t.hero.primary}
            </Button>
            <Button href={href("/services")} size="lg" variant="outline">
              {t.hero.secondary}
            </Button>
          </div>
          <Link
            href={href("/projects")}
            className="group inline-flex min-h-11 items-center gap-2 self-start text-small text-muted transition-colors hover:text-foreground"
          >
            <span>
              <span className="font-semibold text-foreground tabular-nums">{fill(t.hero.proofProjects, { count: total })}</span>,{" "}
              <span className="tabular-nums">{fill(t.hero.proofLive, { count: live })}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <HeroShowcase projects={projects} href={href} />
      </Container>
    </section>
  );
}
