import { cn } from "@/lib/utils";

/*
  Forvex mark: an orange chevron (forward) meeting two ink bars at a vertex.
  Sharp 45° shapes drawn with a round-join stroke to soften the corners.
  Same geometry as public/brand/forvex-mark.svg; the bars flip to light on dark surfaces.
*/
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="170 170 660 660" aria-hidden="true" focusable="false" className={cn("size-8 shrink-0", className)}>
      <g strokeWidth="52" strokeLinejoin="round">
        <path
          d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z"
          className="fill-accent stroke-accent"
        />
        <g className="fill-primary stroke-primary on-dark:fill-primary-foreground on-dark:stroke-primary-foreground">
          <path d="M438.8 281L487 232.8L680.2 426L583.8 426Z" />
          <path d="M583.8 574L680.2 574L487 767.2L438.8 719Z" />
        </g>
      </g>
    </svg>
  );
}
