"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { isTourSlug, tours, type TourSlug } from "@/data/tours";
import BookingForm from "./BookingForm";
import PackageDetailsPanel from "./PackageDetailsPanel";

interface BookingLayoutProps {
  /** Heading + intro shown above the form. */
  header: ReactNode;
  /** Sidebar shown when no package was chosen. */
  generalAside: ReactNode;
}

/**
 * Booking form on the left and, on the right, either the chosen package's details
 * (from ?tour=<slug>&package=<name>) or the general booking sidebar.
 * Reads the URL, so it must render inside <Suspense>; use BookingLayout as the fallback.
 */
export default function BookingFormFromQuery(props: BookingLayoutProps) {
  const params = useSearchParams();
  const tour = params.get("tour");
  const pkg = params.get("package") ?? undefined;
  return <BookingLayout {...props} defaultTour={isTourSlug(tour) ? tour : undefined} defaultPackage={pkg} />;
}

export function BookingLayout({
  header,
  generalAside,
  defaultTour,
  defaultPackage,
}: BookingLayoutProps & { defaultTour?: TourSlug; defaultPackage?: string }) {
  const tour = defaultTour ? tours.find((t) => t.slug === defaultTour) : undefined;

  return (
    <div className={`mx-auto grid max-w-7xl grid-cols-1 gap-8 ${tour ? "items-stretch" : "items-start"} px-4 md:px-6 lg:grid-cols-12 lg:px-[21px]`}>
      <div className={`rounded-2xl border border-outline-soft/40 bg-white p-6 shadow-xl shadow-deep/10 md:p-10 ${tour ? "lg:col-span-7" : "lg:col-span-8"}`}>
        {header}
        <BookingForm key={`${defaultTour}-${defaultPackage}`} defaultTour={defaultTour} defaultPackage={defaultPackage} />
      </div>

      {tour ? (
        <aside className="flex lg:col-span-5" aria-label="Package details">
          <PackageDetailsPanel tour={tour} />
        </aside>
      ) : (
        <aside className="flex flex-col gap-6 lg:col-span-4" aria-label="Booking information">
          {generalAside}
        </aside>
      )}
    </div>
  );
}
