import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Compass, Info } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SafeImage from "@/components/SafeImage";
import SectionHeading from "@/components/SectionHeading";
import { btn, CheckList, TourIcon } from "@/components/ui";
import { tours, type TourSlug } from "@/data/tours";
import { cdn } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Mirissa Snorkeling Tours & Packages",
  description:
    "All Mirissa ocean tours and prices: whale & dolphin snorkeling (from $125), turtle snorkeling ($10), scuba diving ($40) and deep sea fishing (contact for pricing).",
};

const priceTable = [
  { tour: "Whale & Dolphin Snorkeling: Join Group", price: "$125 / person", href: "/tours/whale-dolphin" },
  { tour: "Whale & Dolphin Snorkeling: Private Boat", price: "$250 / 1 person", href: "/tours/whale-dolphin" },
  { tour: "Whale & Dolphin Snorkeling: Private Boat", price: "$300 / 2 people", href: "/tours/whale-dolphin" },
  { tour: "Turtle Snorkeling", price: "$10 / person", href: "/tours/turtle-snorkeling" },
  { tour: "Scuba Diving", price: "$40 / person", href: "/tours/scuba-diving" },
  { tour: "Deep Sea Fishing", price: "Contact for pricing", href: "/tours/deep-sea-fishing" },
];

const secondaryBadge: Record<TourSlug, string> = {
  "whale-dolphin": "Max 4 people per boat",
  "turtle-snorkeling": "Professional guide included",
  "scuba-diving": "1 instructor per person",
  "deep-sea-fishing": "Free Mirissa pickup & drop-off",
};

export default function ToursPage() {
  return (
    <>
      <HeroSection
        image="/images/turtle-reef.jpg"
        video={cdn("/videos/tours-turtle.mp4")}
        imageAlt="Sea turtle swimming near the sunlit ocean surface"
        badge="Tour Packages • Mirissa, Sri Lanka"
        BadgeIcon={Compass}
        title="Choose Your Ocean Adventure"
        subtitle="Unforgettable experiences in the beautiful waters of Mirissa."
      >
        <nav aria-label="Jump to a tour" className="flex flex-wrap items-center gap-2.5 pt-2">
          {tours.map((tour) => (
            <a
              key={tour.slug}
              href={`#${tour.slug}`}
              className="rounded-full border border-white/25 bg-white/15 px-4 py-2 text-label-md text-white transition-colors hover:bg-gold hover:text-on-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {tour.shortName}
            </a>
          ))}
        </nav>
      </HeroSection>

      {/* Packages: 2 × 2 grid of cards, each linking to its package page */}
      <section id="packages" className="scroll-mt-16 bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="packages-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading
            eyebrow="Our Packages"
            title="Four Ways to Explore the Ocean"
            description="Pick a package to see the full details, or book straight away."
            id="packages-heading"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {tours.map((tour, i) => {
              const bookHref = `/booking?tour=${tour.slug}`;
              return (
                <article
                  key={tour.slug}
                  id={tour.slug}
                  aria-labelledby={`${tour.slug}-heading`}
                  className="reveal group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-surface-high bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-deep/20 hover:shadow-xl hover:shadow-deep/10"
                >
                  <Link href={bookHref} className="relative block aspect-[16/9] overflow-hidden bg-deep" tabIndex={-1} aria-hidden="true">
                    <SafeImage
                      src={tour.image.src}
                      alt=""
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-deep/80 px-3.5 py-1.5 text-label-md text-white backdrop-blur-sm">
                      Package {i + 1}
                    </span>
                    <span className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-label-sm text-deep">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {tour.scheduleLine}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-label-sm text-deep">
                        <TourIcon icon={tour.icon} className="size-3.5" />
                        {secondaryBadge[tour.slug]}
                      </span>
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                    <h2 id={`${tour.slug}-heading`} className="text-headline-sm text-ink md:text-headline-md">
                      <Link href={bookHref} className="transition-colors hover:text-lagoon focus-visible:underline focus-visible:outline-none">
                        {tour.name}
                      </Link>
                    </h2>
                    <p className="text-body-md text-ink-muted">{tour.summary}</p>

                    <dl className={`grid gap-2.5 ${tour.slug === "whale-dolphin" ? "grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3" : "grid-cols-1"}`}>
                      {tour.packages.flatMap((pkg) =>
                        pkg.tiers.map((tier) => (
                          <div key={`${pkg.id}-${tier.label}`} className="rounded-lg bg-surface-low px-3.5 py-3">
                            <dt className="text-label-sm text-ink-muted">
                              {pkg.id === tour.name ? (tier.price ? "Price" : "Pricing") : `${pkg.name} (${tier.label})`}
                            </dt>
                            <dd>
                              {tier.price ? (
                                <>
                                  <span className="font-serif text-title-lg text-deep tabular-nums">{tier.price}</span>
                                  <span className="block text-body-sm text-ink-muted">{tier.unit}</span>
                                </>
                              ) : (
                                <span className="font-serif text-title-lg text-deep">{tier.unit}</span>
                              )}
                            </dd>
                          </div>
                        )),
                      )}
                    </dl>
                    {tour.slug === "whale-dolphin" && (
                      <p className="-mt-1 text-body-sm text-lagoon">Private boat: special discounts for more people.</p>
                    )}

                    <CheckList items={tour.included.slice(0, 4)} columns className="text-body-sm text-ink-muted" />

                    {tour.notice && (
                      <p className="flex items-start gap-2 rounded-lg border border-outline-soft/50 bg-surface-low px-3.5 py-2.5 text-body-sm text-ink-muted">
                        <Info className="mt-0.5 size-4 shrink-0 text-lagoon" aria-hidden="true" />
                        <span>
                          <strong className="text-ink">{tour.notice.title}.</strong> {tour.notice.body[0]}
                        </span>
                      </p>
                    )}

                    <div className="mt-auto border-t border-surface-high pt-5">
                      <Link href={bookHref} className={`${btn.primary} ${btn.sizeLg} w-full`}>
                        Book Now<span className="sr-only">: {tour.name}</span>
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Price overview */}
      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="prices-heading">
        <div className="mx-auto max-w-4xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading eyebrow="Price List" title="All Tour Prices at a Glance" id="prices-heading" />
          <div className="reveal mt-8 overflow-hidden rounded-2xl border border-surface-high shadow-lg shadow-deep/10">
            <table className="w-full text-left text-body-md">
              <caption className="sr-only">Tour prices</caption>
              <thead className="bg-deep text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 text-label-lg md:px-6">Tour</th>
                  <th scope="col" className="px-4 py-3 text-right text-label-lg md:px-6">Price</th>
                </tr>
              </thead>
              <tbody>
                {priceTable.map((row) => (
                  <tr key={`${row.tour}-${row.price}`} className="border-t border-surface-high odd:bg-white even:bg-surface-low">
                    <th scope="row" className="px-4 py-3 font-medium text-ink md:px-6">
                      <Link href={row.href} className="hover:text-lagoon hover:underline">
                        {row.tour}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-right font-semibold whitespace-nowrap text-lagoon tabular-nums md:px-6">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-body-sm text-ink-muted">
            Private boat bookings: special discounts are available for additional people. Contact us for a quote.
          </p>
        </div>
      </section>
    </>
  );
}
