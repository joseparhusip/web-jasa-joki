import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./LogoMark";

type WordmarkProps = {
  className?: string;
  onNavigate?: () => void;
  /** Home URL for the current language. */
  href?: string;
  /** Accessible name, e.g. "Forvex, home". */
  label?: string;
};

export function Wordmark({ className, onNavigate, href = "/", label = `${siteConfig.name}, home` }: WordmarkProps) {
  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      className={cn("inline-flex min-h-11 items-center gap-2 font-display text-foreground on-dark:text-primary-foreground", className)}
      aria-label={label}
    >
      <LogoMark className="size-9" />
      <span className="text-[1.5rem] leading-none font-bold tracking-[-0.035em]">{siteConfig.shortName}</span>
    </Link>
  );
}
