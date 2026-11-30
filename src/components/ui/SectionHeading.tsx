import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Section index and label, e.g. index "02" + "Services". Echoes the numbering used in our scope documents. */
  eyebrow?: string;
  index?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  size?: "default" | "page";
  id?: string;
  className?: string;
};

export function SectionHeading({
  title,
  description,
  eyebrow,
  index,
  as: Heading = "h2",
  align = "left",
  size = "default",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="flex items-center gap-3 font-mono text-caption text-muted on-dark:text-primary-muted">
          {index && (
            <span className="inline-flex h-6 min-w-8 items-center justify-center rounded-sm border border-current px-1.5 tabular-nums">
              {index}
            </span>
          )}
          <span>{eyebrow}</span>
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "font-semibold text-foreground on-dark:text-primary-foreground",
          size === "page" ? "text-h1" : "text-h2",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-lead text-muted on-dark:text-primary-muted">{description}</p>
      )}
    </div>
  );
}
