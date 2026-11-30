import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** "narrow" is for long reading text, where a full-width line gets hard to follow. */
  width?: "default" | "narrow";
};

export function Container({ as: Component = "div", width = "default", className, ...rest }: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-gutter",
        width === "default" ? "max-w-site" : "max-w-3xl",
        className,
      )}
      {...rest}
    />
  );
}
