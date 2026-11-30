import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SkeletonProps = { className?: string; style?: CSSProperties };

/* One placeholder block. Size and radius come only from className (default radius-sm) so it can copy any real element. */
export function Skeleton({ className, style }: SkeletonProps) {
  const hasRadius = /rounded(-|)/.test(className ?? "");
  return <span aria-hidden="true" className={cn("skeleton block", !hasRadius && "rounded-sm", className)} style={style} />;
}

/* Lines of text at a given type size; the last line is shorter, like a real paragraph. */
export function SkeletonText({
  lines = 3,
  size = "body",
  className,
}: {
  lines?: number;
  size?: "caption" | "small" | "body" | "lead";
  className?: string;
}) {
  // Uses the real type token, and each line is 1lh tall, so the block takes exactly the space the text would.
  const type = { caption: "text-caption", small: "text-small", body: "text-body", lead: "text-lead" }[size];
  return (
    <span aria-hidden="true" className={cn("flex flex-col", type, className)}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="flex h-[1lh] items-center">
          <Skeleton className={cn("h-[0.62em]", i === lines - 1 && lines > 1 ? "w-3/5" : "w-full")} />
        </span>
      ))}
    </span>
  );
}

/* Wraps a page skeleton so assistive tech hears one "loading" message instead of empty boxes. */
export function SkeletonPage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
