import type { ReactNode } from "react";
import { Eyebrow } from "./ui";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  /** Heading level; sections default to h2. */
  as?: "h1" | "h2";
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-3 ${centered ? "mx-auto max-w-2xl items-center text-center" : "items-start"}`}>
      <Eyebrow light={light} line={!centered}>
        {eyebrow}
      </Eyebrow>
      <Tag
        id={id}
        className={`text-balance text-headline-mobile md:text-headline-lg ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </Tag>
      {description && (
        <p className={`text-pretty text-body-md md:text-body-lg ${light ? "text-white/75" : "text-ink-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
