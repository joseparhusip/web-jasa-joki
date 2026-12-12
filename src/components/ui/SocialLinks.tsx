import type { ReactNode } from "react";
import type { SocialLink } from "@/config/site";
import { cn } from "@/lib/utils";

/* Brand glyphs from Tabler Icons (MIT, github.com/tabler/tabler-icons): same 24px outline style as Lucide. */
const glyphs: Record<string, ReactNode> = {
  Email: (
    <>
      <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
      <path d="M3 7l9 6l9 -6" />
    </>
  ),
  Instagram: (
    <>
      <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
      <path d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 0 0 -7 0" />
      <path d="M17 7v.01" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 1 0 -4 0" />
      <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
    </>
  ),
  GitHub: (
    <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
  ),
};

type SocialLinksProps = {
  links: readonly SocialLink[];
  className?: string;
  /** Localized words for screen readers. */
  labels?: { email: string; newTab: string };
};

/* Icon-only links: each has an accessible name and a tooltip, and a 44px target. */
export function SocialLinks({ links, className, labels = { email: "Email", newTab: "(opens in a new tab)" } }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => {
        // mailto opens the mail app, so it stays in this tab and is named by its address.
        const isMail = link.href.startsWith("mailto:");
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(isMail
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={
                isMail
                  ? `${labels.email} ${link.href.slice(7).split("?")[0]}`
                  : `${link.label} ${labels.newTab}`
              }
              title={isMail ? link.href.slice(7).split("?")[0] : link.label}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-md border border-border-strong text-foreground transition-colors",
                "hover:border-foreground hover:bg-surface active:translate-y-px",
                "on-dark:border-white/25 on-dark:text-primary-foreground on-dark:hover:border-primary-foreground on-dark:hover:bg-white/10",
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-5"
              >
                {glyphs[link.label] ?? <circle cx="12" cy="12" r="8" />}
              </svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
