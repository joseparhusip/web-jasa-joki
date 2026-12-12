import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/components/ui";

/*
  Building blocks that mirror the real components one to one: same wrappers,
  same type tokens (1lh line boxes), same radii and control heights.
*/

/** A heading of N lines at a given type token. Bars are ~0.72em tall, like cap height plus descenders. */
export function SkeletonHeadingLines({
  lines,
  className,
  widths = ["w-full", "w-4/5", "w-3/5", "w-2/5"],
}: {
  lines: number;
  className: string;
  widths?: string[];
}) {
  return (
    <span aria-hidden="true" className={cn("flex flex-col", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="flex h-[1lh] items-center">
          <Skeleton className={cn("h-[0.72em] rounded-md", widths[i % widths.length])} />
        </span>
      ))}
    </span>
  );
}

/** Mirrors SectionHeading: optional index box + eyebrow, title, lead description. */
export function SkeletonSectionHeading({
  page = false,
  index = false,
  titleLines = 1,
  descriptionLines = 2,
  split = false,
  className,
}: {
  page?: boolean;
  index?: boolean;
  titleLines?: number;
  descriptionLines?: number;
  /** Mirrors SectionHeading layout="split": description beside the title on wide screens. */
  split?: boolean;
  className?: string;
}) {
  if (split) {
    return (
      <div className={cn("grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16", className)}>
        <SkeletonSectionHeading page={page} index={index} titleLines={titleLines} descriptionLines={0} />
        <SkeletonText lines={descriptionLines} size="lead" className="lg:max-w-md lg:pb-1" />
      </div>
    );
  }
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", className)}>
      <span className="flex items-center gap-3 text-caption">
        {index && <Skeleton className="h-6 w-8 rounded-sm" />}
        <span className="flex h-[1lh] items-center">
          <Skeleton className="h-[0.7em] w-24" />
        </span>
      </span>
      <SkeletonHeadingLines lines={titleLines} className={page ? "text-h1" : "text-h2"} />
      {descriptionLines > 0 && <SkeletonText lines={descriptionLines} size="lead" />}
    </div>
  );
}

/** Mirrors Button heights: sm 44px, md 48px, lg 56px, radius-md. Width comes from className (default w-40). */
export function SkeletonButton({ size = "md", className = "w-40" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const h = { sm: "h-11", md: "h-12", lg: "h-14" }[size];
  return <Skeleton className={cn("rounded-md", h, className)} />;
}

/** Mirrors ProjectCard (stacked layout). */
export function SkeletonProjectCard() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-background">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <SkeletonText lines={1} size="caption" className="w-2/5" />
        <SkeletonHeadingLines lines={1} className="text-h3" widths={["w-3/4"]} />
        <SkeletonText lines={3} />
        <span className="flex flex-wrap gap-1.5">
          {["w-14", "w-20", "w-16", "w-12"].map((w) => (
            <Skeleton key={w} className={cn("h-[1.6rem] rounded-sm", w)} />
          ))}
        </span>
        <SkeletonText lines={1} size="small" className="mt-auto w-32 pt-2" />
      </div>
    </div>
  );
}

/** Mirrors FormField + Input: small label line, 48px control (or the 6-row textarea), optional hint line. */
export function SkeletonField({ tall = false, hint = false, className }: { tall?: boolean; hint?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <SkeletonText lines={1} size="small" className="w-28" />
      <Skeleton className={cn("w-full rounded-sm", tall ? "h-[11.4rem]" : "h-12")} />
      {hint && <SkeletonText lines={1} size="small" className={tall ? "w-2/3" : "w-1/2"} />}
    </div>
  );
}
