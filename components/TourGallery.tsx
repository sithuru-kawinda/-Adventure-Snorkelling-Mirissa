"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import SafeImage from "./SafeImage";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category?: string;
  /** When set, the item is a video and `src` is its poster image. */
  video?: string;
}

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Silent looping preview for a gallery tile: plays only while on screen, never under reduced motion. */
function TileVideo({ src }: { src: string }) {
  const motionOk = useSyncExternalStore(
    subscribeMotion,
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [motionOk]);

  if (!motionOk) return null;
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 group-hover:scale-105 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

interface TourGalleryProps {
  images: GalleryImage[];
  /** When given, category filter pills are shown above the grid. */
  categories?: string[];
  layout?: "grid" | "masonry" | "strip";
}

export default function TourGallery({ images, categories, layout = "grid" }: TourGalleryProps) {
  const [filter, setFilter] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "All" ? images : images.filter((img) => img.category === filter);
  const current = openIndex !== null ? visible[openIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) dialog.close();
  }, [openIndex]);

  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length));

  const gridClass =
    layout === "masonry"
      ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"
      : layout === "strip"
        ? "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5"
        : "grid grid-cols-2 gap-4 lg:grid-cols-3";

  return (
    <div>
      {categories && (
        <div role="group" aria-label="Filter photos by category" className="mb-8 flex flex-wrap justify-center gap-2">
          {["All", ...categories].map((cat) => {
            const selected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon ${
                  selected
                    ? "border-deep bg-deep text-white shadow-md"
                    : "border-outline-soft bg-white text-ink hover:bg-sea-soft"
                }`}
              >
                {cat === "All" ? "All Moments" : cat}
              </button>
            );
          })}
        </div>
      )}

      <ul className={gridClass}>
        {visible.map((img, i) => {
          const tall = layout === "masonry" && i % 3 === 0;
          return (
            <li key={`${img.src}-${img.caption}`} className={`break-inside-avoid ${layout === "strip" && i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`${img.video ? "Play video" : "View photo"}: ${img.caption}`}
                className={`group relative block w-full overflow-hidden rounded-xl bg-deep shadow-md shadow-deep/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sea ${
                  tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <SafeImage
                  src={img.src}
                  alt={img.alt}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                {img.video && (
                  <>
                    <TileVideo src={img.video} />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-label-sm text-white backdrop-blur-sm">
                      <Play className="size-3 fill-current" aria-hidden="true" />
                      Video
                    </span>
                  </>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-deep/95 via-deep/70 to-transparent px-3 pt-8 pb-3 text-left text-white">
                  <span className="flex flex-col">
                    {img.category && layout === "masonry" && (
                      <span className="text-label-sm uppercase tracking-wider text-gold">{img.category}</span>
                    )}
                    <span className="text-label-md">{img.caption}</span>
                  </span>
                  <Maximize2 className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpenIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setOpenIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={current ? `${current.video ? "Video" : "Photo"}: ${current.caption}` : "Photo viewer"}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-deep/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="relative">
            <div className="relative aspect-[3/2] max-h-[78dvh] w-full overflow-hidden rounded-2xl bg-deep">
              {current.video ? (
                <video
                  key={current.video}
                  ref={(el) => {
                    // Start playing; if the browser blocks sound, fall back to muted playback.
                    el?.play().catch(() => {
                      el.muted = true;
                      el.play().catch(() => {});
                    });
                  }}
                  src={current.video}
                  poster={current.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  aria-label={current.alt}
                  className="absolute inset-0 size-full bg-black object-contain"
                />
              ) : (
                <SafeImage src={current.src} alt={current.alt} sizes="94vw" className="object-contain" />
              )}
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-white">
              <span className="text-title-md">{current.caption}</span>
              <span className="text-body-sm text-sea-soft tabular-nums">
                {(openIndex ?? 0) + 1} / {visible.length}
              </span>
            </figcaption>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Close photo viewer"
              className="absolute -top-3 -right-3 flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-lg hover:bg-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sea"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow-lg hover:bg-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sea"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow-lg hover:bg-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sea"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
