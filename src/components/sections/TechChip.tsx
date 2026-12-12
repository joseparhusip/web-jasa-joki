import Image from "next/image";
import type { Technology } from "@/data/technologies";
import { cn } from "@/lib/utils";

/* Static label, not a control: no hover state, so it never looks clickable. Logo and name only. */
export function TechChip({ tech, className }: { tech: Technology; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background pr-3 pl-2.5 text-small sm:gap-2.5",
        className,
      )}
    >
      <Image src={tech.logo} alt="" width={20} height={20} className="size-5 object-contain" />
      <span className="font-medium text-foreground">{tech.name}</span>
    </span>
  );
}
