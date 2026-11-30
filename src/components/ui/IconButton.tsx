import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> & {
  /** Required: icon-only controls need an accessible name. */
  label: string;
  icon: ReactNode;
  variant?: "ghost" | "outline";
};

export function IconButton({ label, icon, variant = "ghost", className, type = "button", ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-md border text-foreground transition-colors duration-150",
        "active:translate-y-px disabled:opacity-50",
        variant === "ghost"
          ? "border-transparent hover:bg-surface"
          : "border-border-strong hover:border-foreground hover:bg-surface",
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="inline-flex">
        {icon}
      </span>
    </button>
  );
}
