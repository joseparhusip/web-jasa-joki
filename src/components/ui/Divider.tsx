import { cn } from "@/lib/utils";

type DividerProps = {
  orientation?: "horizontal" | "vertical";
  label?: string;
  className?: string;
};

export function Divider({ orientation = "horizontal", label, className }: DividerProps) {
  if (orientation === "vertical") {
    return <span role="separator" aria-orientation="vertical" className={cn("w-px self-stretch bg-border", className)} />;
  }

  if (label) {
    return (
      <div role="separator" className={cn("flex items-center gap-4 text-caption text-muted", className)}>
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono">{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    );
  }

  return <hr className={cn("border-0 border-t border-border on-dark:border-white/15", className)} />;
}
