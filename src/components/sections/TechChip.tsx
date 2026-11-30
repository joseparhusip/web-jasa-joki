import Image from "next/image";
import type { Technology } from "@/data/technologies";
import { projectsUsing } from "@/data/technologies";
import { cn } from "@/lib/utils";

/* Static label, not a control: no hover state, so it never looks clickable. */
export function TechChip({ tech, showUsage = true, className }: { tech: Technology; showUsage?: boolean; className?: string }) {
  const count = projectsUsing(tech.name);
  const noun = count === 1 ? "project" : "projects";
  // Phones get the short form (number only) so two chips fit per row; screen readers always hear the full text.
  const usage =
    count > 0 ? (
      <>
        <span className="sr-only">, used in {count} {noun}</span>
        <span aria-hidden="true">
          {count}
          <span className="max-sm:hidden"> {noun}</span>
        </span>
      </>
    ) : tech.onThisSite ? (
      <>
        <span className="sr-only">, used on this site</span>
        <span aria-hidden="true">
          <span className="max-sm:hidden">this </span>site
        </span>
      </>
    ) : null;

  return (
    <span
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background pr-3 pl-2.5 text-small sm:gap-2.5",
        className,
      )}
    >
      <Image src={tech.logo} alt="" width={20} height={20} className="size-5 object-contain" />
      <span className="font-medium text-foreground">{tech.name}</span>
      {showUsage && usage && (
        <span className="border-l border-border pl-2 font-mono sm:pl-2.5 text-caption text-muted tabular-nums">{usage}</span>
      )}
    </span>
  );
}
