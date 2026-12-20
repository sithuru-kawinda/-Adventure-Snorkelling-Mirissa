import type { ReactNode } from "react";
import {
  Anchor,
  Camera,
  CircleCheck,
  FishingRod,
  LifeBuoy,
  Sailboat,
  ShieldCheck,
  Turtle,
  UserRound,
  WavesHorizontal,
  type LucideIcon,
} from "lucide-react";
import type { TourIcon as TourIconKey } from "@/data/tours";

/* Shared button styles */
const base =
  "group inline-flex items-center justify-center gap-2 rounded-sm font-semibold uppercase transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

export const btn = {
  primary: `${base} bg-gold text-on-gold hover:bg-[#e0b45a] focus-visible:ring-gold`,
  primaryHero: `${base} bg-gold text-on-gold hover:bg-white hover:text-deep focus-visible:ring-gold`,
  dark: `${base} bg-deep text-white hover:bg-lagoon focus-visible:ring-lagoon`,
  glass: `${base} border border-white/50 text-white hover:border-gold hover:bg-gold hover:text-on-gold focus-visible:ring-white`,
  glassGreen: `${base} border text-white hover:border-whatsapp hover:bg-whatsapp hover:text-white focus-visible:ring-white`,
  outlineGold: `${base} border border-deep/25 text-ink hover:border-gold hover:bg-gold hover:text-on-gold focus-visible:ring-gold`,
  outline: `${base} border border-deep/25 text-ink hover:border-deep hover:bg-deep hover:text-white focus-visible:ring-lagoon`,
  whatsapp: `${base} bg-whatsapp text-white hover:brightness-110 focus-visible:ring-whatsapp`,
  sizeMd: "px-5 py-3 text-label-md",
  sizeLg: "px-7 py-4 text-label-lg",
};

export const tourIcons: Record<TourIconKey, LucideIcon> = {
  whale: WavesHorizontal,
  turtle: Turtle,
  scuba: LifeBuoy,
  fishing: FishingRod,
};

export function TourIcon({ icon, className = "size-5" }: { icon: TourIconKey; className?: string }) {
  const Icon = tourIcons[icon];
  return <Icon className={className} aria-hidden="true" />;
}

export const featureIcons: Record<string, LucideIcon> = {
  boat: Sailboat,
  private: Anchor,
  guide: UserRound,
  gear: LifeBuoy,
  camera: Camera,
  honest: ShieldCheck,
};

export function CheckList({
  items,
  className = "",
  columns = false,
}: {
  items: string[];
  className?: string;
  columns?: boolean;
}) {
  return (
    <ul className={`grid gap-2 ${columns ? "sm:grid-cols-2" : ""} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CircleCheck className="mt-0.5 size-[18px] shrink-0 text-lagoon" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Eyebrow({ children, light = false, line = false }: { children: ReactNode; light?: boolean; line?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-label-md uppercase tracking-[0.2em] ${light ? "text-gold" : "text-lagoon"}`}
    >
      {line && <span className="h-px w-8 bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
