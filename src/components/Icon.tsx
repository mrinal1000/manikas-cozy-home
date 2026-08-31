import {
  Droplets,
  Home,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";

/**
 * Facilities reference an icon by name in content/facilities.ts, so content
 * stays free of imported components. Add a facility with a new icon by adding
 * one entry here.
 */
const ICONS: Record<string, LucideIcon> = {
  pot: UtensilsCrossed,
  wifi: Wifi,
  droplet: Droplets,
  sparkle: Sparkles,
  shield: ShieldCheck,
  home: Home,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = ICONS[name] ?? Sparkles;
  return <Component aria-hidden className={className} strokeWidth={1.5} />;
}
