import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
};

/** Inline text link. Underline thickens on hover so the state is not signalled by color alone. */
export function TextLink({ href, children, icon, className, ...rest }: TextLinkProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center gap-1.5 font-medium text-primary underline decoration-1 underline-offset-[5px] " +
      "transition-[text-decoration-thickness,color] hover:decoration-2 hover:text-primary-hover " +
      "on-dark:text-primary-foreground on-dark:hover:text-white",
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
