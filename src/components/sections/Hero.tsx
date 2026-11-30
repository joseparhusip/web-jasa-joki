import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { Button, Container } from "@/components/ui";
import { HeroShowcase } from "./HeroShowcase";

export function Hero() {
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
            Building digital experiences that move businesses{" "}
            {/* The one accent moment on light pages: an orange stroke under the brand word. */}
            <span className="underline decoration-accent decoration-[0.09em] underline-offset-[0.14em]">forward.</span>
          </h1>
          <p className="max-w-lg text-lead text-muted">
            We design and develop modern websites, mobile applications, and digital solutions that help businesses turn
            ideas into impactful products.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
            <Button href="/services" size="lg" variant="outline">
              See our services
            </Button>
          </div>
          <Link
            href="/projects"
            className="group inline-flex min-h-11 items-center gap-3 self-start border-t border-border pt-5 text-small text-muted transition-colors hover:text-foreground"
          >
            <span>
              <span className="font-semibold text-foreground tabular-nums">{total} projects</span>,{" "}
              <span className="tabular-nums">{live}</span> with live demos
            </span>
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <HeroShowcase />
      </Container>
    </section>
  );
}
