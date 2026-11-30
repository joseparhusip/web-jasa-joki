/* Shared by Input, Textarea and Select so height, border, radius and focus stay identical. */
export const fieldBase =
  "w-full rounded-sm border border-border-strong bg-background px-3.5 text-body text-foreground " +
  "placeholder:text-muted transition-[border-color,box-shadow] duration-150 " +
  "hover:border-foreground " +
  "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 " +
  "disabled:bg-surface disabled:text-muted disabled:hover:border-border-strong " +
  "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive";

export const fieldHeight = "h-12";
