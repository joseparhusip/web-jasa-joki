import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/*
  Hero visual: real shipped work, stacked on a diagonal that steps down and to
  the right like the Forvex chevron. Each card links to its case page.
*/

const hostOf = (project: Project) => (project.demoUrl ? new URL(project.demoUrl).host : project.slug);

type BrowserCardProps = { project: Project; href: string; className: string; delay: number; lcp?: boolean };

function BrowserCard({ project, href, className, delay, lcp }: BrowserCardProps) {
  return (
    <Link
      href={href}
      aria-label={`${project.name}, ${project.kind}`}
      data-hero-card
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        "group absolute block overflow-hidden rounded-md border border-border-strong/60 bg-background shadow-elevated",
        "transition-[translate,box-shadow] duration-300 ease-out hover:z-30 focus-visible:z-30 motion-safe:hover:-translate-y-1.5",
        "motion-safe:animate-[hero-rise_700ms_var(--ease-out-soft)_both]",
        className,
      )}
    >
      <span className="flex h-7 items-center gap-2 border-b border-border bg-surface px-3">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] bg-accent" />
        <span className="truncate font-mono text-[0.6875rem] text-muted">{hostOf(project)}</span>
      </span>
      <span className="skeleton relative block aspect-video">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          loading="eager"
          fetchPriority={lcp ? "high" : "auto"}
          sizes="(min-width: 1024px) 420px, 70vw"
          className="object-cover object-top"
        />
      </span>
    </Link>
  );
}

export function HeroShowcase({ projects, href }: { projects: Project[]; href: (path: string) => string }) {
  const find = (slug: string) => projects.find((project) => project.slug === slug);
  const back = find("dashboard-kol");
  const middle = find("toko-kelontong-online");
  const phone = find("mobile-jec");
  const caseHref = (project: Project) => href(`/projects/${project.slug}`);
  if (!back || !middle || !phone) return null;

  return (
    <figure className="relative">
      <div className="relative aspect-[10/8.6] w-full">
        <BrowserCard project={back} href={caseHref(back)} delay={0} className="top-0 left-0 z-0 w-[74%]" />
        <BrowserCard
          project={middle}
          href={caseHref(middle)}
          delay={120}
          lcp
          className="top-[24%] left-[13%] z-10 w-[74%]"
        />

        <Link
          href={caseHref(phone)}
          aria-label={`${phone.name}, ${phone.kind}`}
          data-hero-card
          style={{ animationDelay: "240ms" }}
          className={cn(
            "absolute right-0 bottom-0 z-20 block w-[25%] overflow-hidden bg-primary shadow-elevated",
            "aspect-[266/574] rounded-[16%/7.4%] transition-[translate] duration-300 ease-out motion-safe:hover:-translate-y-1.5",
            "motion-safe:animate-[hero-rise_700ms_var(--ease-out-soft)_both]",
          )}
        >
          {/* The source image holds four phones side by side; this window shows the sign-in screen. */}
          <Image
            src={phone.cover.src}
            alt={phone.cover.alt}
            width={phone.cover.width}
            height={phone.cover.height}
            loading="eager"
            sizes="(min-width: 1024px) 600px, 110vw"
            className="absolute top-[-5.2%] left-[-223.3%] w-[451.13%] max-w-none"
          />
        </Link>
      </div>
    </figure>
  );
}
