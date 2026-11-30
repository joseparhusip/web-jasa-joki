import { ChartColumn, LayoutDashboard, Monitor, PenTool, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import type { ServiceIconName } from "@/types";
import { cn } from "@/lib/utils";

/* Each glyph names the literal output of the service (a screen, a phone, a pen tool), not a mood. */
const icons: Record<ServiceIconName, LucideIcon> = {
  web: Monitor,
  mobile: Smartphone,
  design: PenTool,
  dashboard: LayoutDashboard,
  data: ChartColumn,
  maintenance: Wrench,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={cn("size-6", className)} />;
}
