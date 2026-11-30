import { Check } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  description?: ReactNode;
};

/* The whole row is the label, so the touch target is the full line, not the 20px box. */
export function Checkbox({ label, description, id, className, disabled, ...rest }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex min-h-11 items-start gap-3 py-2",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      <span className="relative mt-0.5 inline-flex size-5 shrink-0">
        <input
          id={id}
          type="checkbox"
          disabled={disabled}
          className={cn(
            "peer size-5 appearance-none rounded-[4px] border border-border-strong bg-background transition-colors",
            "checked:border-primary checked:bg-primary hover:border-foreground",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          )}
          {...rest}
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none absolute inset-0 m-auto size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-body text-foreground">{label}</span>
        {description && <span className="text-small text-muted">{description}</span>}
      </span>
    </label>
  );
}
