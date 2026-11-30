import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "default" | "bordered" | "elevated" | "interactive";
export type CardPadding = "none" | "md" | "lg";

type CardProps = HTMLAttributes<HTMLElement> & {
  variant?: CardVariant;
  padding?: CardPadding;
  as?: ElementType;
  /**
   * Lay the card's children on the parent's grid rows (CSS subgrid), spanning this many rows.
   * Cards side by side then share row heights, so prices and buttons line up.
   */
  rows?: number;
};

const variants: Record<CardVariant, string> = {
  default: "border-transparent bg-surface",
  bordered: "border-border bg-background",
  elevated: "border-border bg-background shadow-elevated",
  // Lift on hover marks the whole card as one clickable target.
  interactive:
    "group relative border-border bg-background transition-[border-color,box-shadow,transform] duration-200 ease-out " +
    "hover:border-primary hover:shadow-elevated motion-safe:hover:-translate-y-0.5 focus-within:border-primary",
};

const paddings: Record<CardPadding, string> = {
  none: "",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  variant = "default",
  padding = "md",
  as: Component = "div",
  rows,
  className,
  style,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cn(
        rows ? "grid grid-rows-subgrid" : "flex flex-col",
        "rounded-md border",
        variants[variant],
        paddings[padding],
        className,
      )}
      style={rows ? { gridRow: `span ${rows}`, ...style } : style}
      {...rest}
    />
  );
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-2", className)} {...rest} />;
}

/* Sizes are props, not className overrides, so two text-size classes never compete. */
const titleSizes = { sm: "text-lead", md: "text-h3", lg: "text-h2" } as const;
const descriptionSizes = { md: "text-body", lg: "text-lead" } as const;

type CardTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h2" | "h3" | "h4";
  size?: keyof typeof titleSizes;
  children: ReactNode;
};

export function CardTitle({ as: Heading = "h3", size = "md", className, ...rest }: CardTitleProps) {
  return <Heading className={cn("font-semibold text-foreground", titleSizes[size], className)} {...rest} />;
}

type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement> & { size?: keyof typeof descriptionSizes };

export function CardDescription({ size = "md", className, ...rest }: CardDescriptionProps) {
  return <p className={cn("text-muted", descriptionSizes[size], className)} {...rest} />;
}

export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 flex flex-col gap-4", className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-auto flex flex-wrap items-center gap-3 pt-6", className)} {...rest} />;
}
