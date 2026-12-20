"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

type SafeImageProps = Omit<ImageProps, "fill"> & { alt: string };

/**
 * next/image in "fill" mode with a branded fallback: if the file fails to
 * load, an ocean gradient with an icon is shown instead of a broken image.
 * The parent must be positioned (relative/absolute) and sized.
 */
export default function SafeImage({ alt, className = "", ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-lagoon via-deep to-navy text-sea-soft/70"
      >
        <ImageOff className="size-8" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      fill
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
