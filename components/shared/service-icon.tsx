import {
  Cloud,
  Compass,
  Layers,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/lib/types/portfolio";

const ICON_MAP = {
  layers: Layers,
  layout: Layout,
  server: Server,
  cloud: Cloud,
  sparkles: Sparkles,
  compass: Compass,
} as const;

export function ServiceIcon({
  icon,
  className,
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  const Icon = ICON_MAP[icon];
  return <Icon className={className} strokeWidth={1.65} />;
}
