import { AlertCircle } from "lucide-react";
import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FormLabelProps = LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean; optionalLabel?: string };

export function FormLabel({ required, optionalLabel = "(optional)", className, children, ...rest }: FormLabelProps) {
  return (
    <label className={cn("text-small font-medium text-foreground", className)} {...rest}>
      {children}
      {/* Forms state "all fields required unless marked", so only optional fields get a marker. */}
      {!required && <span className="ml-1 font-normal text-muted">{optionalLabel}</span>}
    </label>
  );
}

/* Error text is paired with an icon, so the state never depends on red alone. */
export function FormError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-small text-destructive">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function FormHint({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="text-small text-muted">
      {children}
    </p>
  );
}

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
  optionalLabel?: string;
};

/** Label, control, hint and error in one consistent stack. Pass `describedBy(id)` ids to the control. */
export function FormField({ id, label, required, hint, error, className, children, optionalLabel }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FormLabel htmlFor={id} required={required} optionalLabel={optionalLabel}>
        {label}
      </FormLabel>
      {children}
      {hint && !error && <FormHint id={`${id}-hint`}>{hint}</FormHint>}
      <FormError id={`${id}-error`}>{error}</FormError>
    </div>
  );
}

export function describedBy(id: string, { hint, error }: { hint?: boolean; error?: string }) {
  const ids = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}
