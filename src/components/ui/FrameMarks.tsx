import { cn } from "@/lib/utils";

/*
  Identity motif: four corner marks, small vertices that echo the angles in the
  Forvex mark, so key visuals are framed rather than decorated.
  Place inside a `relative` parent.
*/
export function FrameMarks({ className, inset = "-0.75rem" }: { className?: string; inset?: string }) {
  const mark = "absolute size-4 border-current";
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute text-primary on-dark:text-accent", className)}
      style={{ inset }}
    >
      <span className={cn(mark, "top-0 left-0 border-t-2 border-l-2")} />
      <span className={cn(mark, "top-0 right-0 border-t-2 border-r-2")} />
      <span className={cn(mark, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span className={cn(mark, "right-0 bottom-0 border-r-2 border-b-2")} />
    </span>
  );
}
