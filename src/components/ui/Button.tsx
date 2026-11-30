import Link from "next/link";
import { Loader2 } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & { href?: undefined };

type ButtonAsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
    disabled?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border font-medium whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,transform] duration-150 ease-out " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

/* On dark surfaces the primary CTA switches to the signal-orange accent so it stays the focal point. */
const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-primary text-primary-foreground hover:bg-primary-hover " +
    "on-dark:bg-accent on-dark:text-accent-foreground on-dark:hover:bg-accent-hover",
  secondary:
    "border-transparent bg-surface text-foreground hover:bg-surface-strong " +
    "on-dark:bg-primary-foreground on-dark:text-primary on-dark:hover:bg-white",
  outline:
    "border-border-strong bg-transparent text-foreground hover:border-foreground hover:bg-surface " +
    "on-dark:border-primary-muted on-dark:text-primary-foreground on-dark:hover:border-primary-foreground on-dark:hover:bg-white/10",
  ghost:
    "border-transparent bg-transparent text-foreground hover:bg-surface " +
    "on-dark:text-primary-foreground on-dark:hover:bg-white/10",
  destructive:
    "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive-hover",
};

/* Every size keeps at least a 44px touch target. */
const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-small",
  md: "h-12 px-5 text-body",
  lg: "h-14 px-7 text-lead",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<SharedProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    loading = false,
    fullWidth,
    leftIcon,
    rightIcon,
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClasses({ variant, size, fullWidth, className });
  const content = (
    <>
      {loading ? (
        <Loader2 aria-hidden="true" className="size-[1.1em] motion-safe:animate-spin" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", disabled, ...buttonProps } = rest as ButtonAsButton;
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
