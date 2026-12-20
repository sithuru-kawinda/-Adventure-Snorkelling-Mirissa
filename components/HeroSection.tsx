import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import HeroVideo from "./HeroVideo";
import SafeImage from "./SafeImage";

interface HeroSectionProps {
  image: string;
  imageAlt: string;
  /** Optional muted background video (in public/videos); the image stays as its poster and fallback. */
  video?: string;
  badge: string;
  BadgeIcon?: LucideIcon;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  /** "right" places the copy in the right-hand columns; "center" centers it. */
  align?: "left" | "right" | "center";
  size?: "lg" | "md";
  overline?: ReactNode;
}

export default function HeroSection({
  image,
  imageAlt,
  video,
  badge,
  BadgeIcon,
  title,
  subtitle,
  children,
  align = "left",
  size = "md",
  overline,
}: HeroSectionProps) {
  const center = align === "center";
  return (
    <section
      className={`relative isolate overflow-hidden bg-deep text-white ${
        size === "lg" ? "flex min-h-[min(86svh,820px)] items-start" : "flex min-h-[min(52svh,460px)] max-md:min-h-0 items-center md:min-h-[min(60svh,520px)]"
      }`}
    >
      <SafeImage src={image} alt={imageAlt} preload sizes="100vw" className="object-center" />
      {video && <HeroVideo src={video} />}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/25 to-deep/75" aria-hidden="true" />
      {!center && (
        <div
          className={`absolute inset-0 hidden md:block ${
            align === "right" ? "bg-gradient-to-l" : "bg-gradient-to-r"
          } from-deep/60 via-deep/10 to-transparent`}
          aria-hidden="true"
        />
      )}
      <div className={`relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-[21px] ${size === "lg" ? "pt-6 pb-14 md:pt-6 md:pb-16" : "pt-10 pb-14 md:py-28"}`}>
        <div
          className={`flex animate-hero-rise flex-col gap-5 ${
            center
              ? "mx-auto max-w-4xl items-center text-center"
              : align === "right"
                ? "ml-auto max-w-3xl"
                : "max-w-3xl"
          }`}
        >
          <p className="inline-flex items-center gap-3 text-label-md uppercase tracking-[0.28em] text-gold">
            <span className="hidden h-px w-8 bg-gold md:block" aria-hidden="true" />
            {BadgeIcon && <BadgeIcon className="size-4" aria-hidden="true" />}
            {badge}
            <span className="hidden h-px w-8 bg-gold md:block" aria-hidden="true" />
          </p>
          {overline && <p className="text-label-lg uppercase tracking-[0.2em] text-white/80">{overline}</p>}
          <h1
            className={`font-semibold tracking-tight text-white text-balance text-display-sm drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)] md:text-display-lg ${
              size === "lg" ? "md:text-[5.5rem] md:leading-[1.02] md:tracking-[-0.035em]" : ""
            }`}
          >
            {title}
          </h1>
          {subtitle && <p className="max-w-xl text-pretty text-body-lg text-sea-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] md:text-title-lg md:font-normal">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
