import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Tour } from "@/data/tours";
import SafeImage from "./SafeImage";
import { btn, CheckList, TourIcon } from "./ui";

/** Package card (home page "Choose Your Ocean Adventure" grid & related tours). */
export default function TourCard({ tour, headingLevel = "h3" }: { tour: Tour; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const whale = tour.slug === "whale-dolphin";
  const priced = tour.slug !== "deep-sea-fishing";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-surface-high bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-deep/20 hover:shadow-xl">
      <Link href={tour.href} className="relative block aspect-[4/3] overflow-hidden bg-deep" tabIndex={-1} aria-hidden="true">
        <SafeImage
          src={tour.image.src}
          alt=""
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-deep/0 to-deep/0" />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-deep/70 px-3 py-1.5 text-label-sm text-white backdrop-blur-sm">
          <Clock className="size-3.5 text-gold" aria-hidden="true" />
          {tour.scheduleLine}
        </span>
        <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-white text-deep shadow-md">
          <TourIcon icon={tour.icon} className="size-[18px]" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-title-lg leading-snug text-ink">
          <Link href={tour.href} className="transition-colors hover:text-lagoon focus-visible:underline focus-visible:outline-none">
            {tour.name}
          </Link>
        </Heading>

        <CheckList items={tour.cardInclusions} className="mt-3 text-body-sm text-ink-muted" />

        <div className="mt-auto pt-5">
          <div className="rounded-lg bg-surface-low px-4 py-3">
            {whale ? (
              <dl className="grid gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-label-sm uppercase tracking-wider text-ink-muted">Join Group</dt>
                  <dd className="font-serif text-title-lg text-deep tabular-nums">
                    $125<span className="ml-1 font-sans text-body-sm text-ink-muted">/ person</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-label-sm uppercase tracking-wider text-ink-muted">Private Boat</dt>
                  <dd className="text-label-md text-ink tabular-nums">$250 (1) / $300 (2)</dd>
                </div>
              </dl>
            ) : (
              <dl className="flex items-baseline justify-between gap-2">
                <dt className="text-label-sm uppercase tracking-wider text-ink-muted">Price</dt>
                <dd className={priced ? "font-serif text-title-lg text-deep tabular-nums" : "text-label-md text-ink"}>
                  {tour.priceSummary}
                </dd>
              </dl>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <Link href={`/booking?tour=${tour.slug}`} className={`${btn.primary} w-full px-4 py-3 text-label-md`}>
              Book Now
              <span className="sr-only"> {tour.name}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
