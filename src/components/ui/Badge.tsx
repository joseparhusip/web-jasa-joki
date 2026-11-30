import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "outline" | "primary" | "accent" | "code";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant };

/*
  Badges carry real labels only: a project category, a technology name, or
  the "Prototype" status. Square-ish radius on purpose, never a pill.
*/
const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface text-foreground",
  outline: "border border-border-strong text-foreground on-dark:border-primary-muted on-dark:text-primary-foreground",
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  code: "bg-surface font-mono text-foreground on-dark:bg-white/10 on-dark:text-primary-foreground",
};

export function Badge({ variant = "neutral", className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-caption font-medium",
        variants[variant],
        className,
      )}
      {...rest}
    />
  );
}
