import type { InputHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/utils";
import { fieldBase, fieldHeight } from "./form-styles";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  ref?: Ref<HTMLInputElement>;
};

export function Input({ invalid, className, ...rest }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, fieldHeight, className)}
      {...rest}
    />
  );
}
