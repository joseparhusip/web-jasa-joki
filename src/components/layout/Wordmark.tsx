import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./LogoMark";

export function Wordmark({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className={cn("inline-flex min-h-11 items-center gap-2 font-display text-foreground on-dark:text-primary-foreground", className)}
      aria-label={`${siteConfig.name}, home`}
    >
      <LogoMark className="size-9" />
      <span className="text-[1.5rem] leading-none font-bold tracking-[-0.035em]">{siteConfig.shortName}</span>
    </Link>
  );
}
