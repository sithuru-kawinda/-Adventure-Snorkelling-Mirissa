import Link from "next/link";
import { ArrowRight, Check, Info, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { tours, type Tour, type TourNotice } from "@/data/tours";
import { tourEnquiryMessage } from "@/lib/whatsapp";
import BookingForm from "./BookingForm";
import HeroSection from "./HeroSection";
import PricingCard from "./PricingCard";
import SectionHeading from "./SectionHeading";
import TourCard from "./TourCard";
import TourGallery from "./TourGallery";
import WhatsAppButton from "./WhatsAppButton";
import { btn, CheckList, TourIcon, tourIcons } from "./ui";

const noticeStyles: Record<TourNotice["tone"], { icon: LucideIcon; box: string; iconBox: string }> = {
  info: { icon: Info, box: "border-lagoon/30 bg-sea-soft", iconBox: "bg-lagoon text-white" },
  promise: { icon: Sparkles, box: "border-gold/70 bg-gold/15", iconBox: "bg-gold text-on-gold" },
  safety: { icon: ShieldCheck, box: "border-lagoon/30 bg-surface-mid", iconBox: "bg-deep text-white" },
};

function Notice({ notice }: { notice: TourNotice }) {
  const s = noticeStyles[notice.tone];
  const Icon = s.icon;
  return (
    <aside className={`flex gap-4 rounded-2xl border p-5 ${s.box}`} aria-label={notice.title}>
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${s.iconBox}`}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-title-lg text-ink">{notice.title}</h3>
        {notice.body.map((p) => (
          <p key={p} className="text-body-md text-ink-muted">
            {p}
          </p>
        ))}
      </div>
    </aside>
  );
}

/** Shared layout for every individual tour page. */
export default function TourDetail({ tour }: { tour: Tour }) {
  const message = tourEnquiryMessage(tour.name);
  const related = tours.filter((t) => t.slug !== tour.slug);
  const BadgeIcon = tourIcons[tour.icon];

  return (
    <>
      <HeroSection
        image={tour.image.src}
        video={tour.heroVideo}
        imageAlt={tour.image.alt}
        badge="Mirissa, Sri Lanka"
        BadgeIcon={BadgeIcon}
        title={tour.name}
        subtitle={tour.heroTagline}
      >
        <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tour facts">
          {tour.facts.map((f) => (
            <li key={f.label} className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-label-md backdrop-blur-sm">
              <span className="text-sea-soft">{f.label}:</span> {f.value}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <Link href={`#book`} className={`${btn.primary} ${btn.sizeLg}`}>
            Book This Tour
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <WhatsAppButton message={message} label="Book on WhatsApp" size="lg" />
        </div>
      </HeroSection>

      {/* Overview */}
      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="overview-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:px-6 lg:px-[21px] lg:grid-cols-12">
          <div className="reveal flex flex-col gap-5 lg:col-span-7">
            <SectionHeading eyebrow="Tour Overview" title={`About the ${tour.name} Tour`} align="left" id="overview-heading" />
            {tour.description.map((p) => (
              <p key={p} className="text-pretty text-body-lg text-ink-muted">
                {p}
              </p>
            ))}
            {tour.notice && <Notice notice={tour.notice} />}
          </div>

          <aside className="reveal lg:col-span-5" aria-label="Tour details">
            <div className="flex flex-col gap-4 rounded-2xl border-4 border-sea-soft bg-surface-low p-6 shadow-xl shadow-deep/10 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-full bg-deep text-gold">
                  <TourIcon icon={tour.icon} className="size-6" />
                </span>
                <h2 className="text-headline-sm text-ink">Tour Details</h2>
              </div>
              <dl className="grid gap-3">
                {tour.facts.map((f) => (
                  <div key={f.label} className="flex items-center justify-between gap-4 border-b border-surface-high pb-3 last:border-0 last:pb-0">
                    <dt className="text-label-md text-ink-muted">{f.label}</dt>
                    <dd className="text-right text-title-md text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid gap-2.5 pt-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link href="#book" className={`${btn.dark} ${btn.sizeMd}`}>
                  Book Now
                </Link>
                <WhatsAppButton message={message} />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Highlights & inclusions */}
      <section className="relative bg-surface-low py-section-sm md:py-section-lg">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pt-6 md:px-6 lg:px-[21px] lg:grid-cols-2">
          <div className="reveal card-lift rounded-2xl border border-surface-high bg-white p-6 shadow-lg shadow-deep/10 md:p-8">
            <h2 className="mb-4 flex items-center gap-3 text-headline-md text-ink">
              <span className="flex size-10 items-center justify-center rounded-full bg-sea-soft text-lagoon">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              Tour Highlights
            </h2>
            <ul className="grid gap-3 text-body-md text-ink-muted">
              {tour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold text-on-gold">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal card-lift rounded-2xl border border-surface-high bg-white p-6 shadow-lg shadow-deep/10 md:p-8">
            <h2 className="mb-4 flex items-center gap-3 text-headline-md text-ink">
              <span className="flex size-10 items-center justify-center rounded-full bg-sea-soft text-lagoon">
                <Check className="size-5" aria-hidden="true" />
              </span>
              What&apos;s Included
            </h2>
            <CheckList items={tour.included} columns className="text-body-md text-ink-muted" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="pricing-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading
            eyebrow="Pricing"
            title={tour.packages.length > 1 ? "Choose Your Package" : "Tour Price"}
            description={
              tour.slug === "deep-sea-fishing"
                ? "Prices for deep sea fishing are provided on request. Contact us and we'll get back to you with details."
                : "Clear, upfront prices. All the equipment listed above is included."
            }
            id="pricing-heading"
          />
          <div className={`mx-auto mt-10 grid gap-6 ${tour.packages.length > 1 ? "max-w-5xl md:grid-cols-2" : "max-w-xl"}`}>
            {tour.packages.map((pkg) => (
              <div key={pkg.id} className="reveal">
                <PricingCard pkg={pkg} tourSlug={tour.slug} tourName={tour.name} whatsappMessage={message} />
              </div>
            ))}
          </div>
          {tour.pricingFootnote && (
            <p className="mx-auto mt-6 max-w-3xl text-center text-body-md text-ink-muted">{tour.pricingFootnote}</p>
          )}
          {tour.notice?.tone === "info" && (
            <p className="mx-auto mt-3 max-w-3xl text-center text-body-sm font-semibold text-lagoon">
              Note: whale sightings are not guaranteed (current estimated chance approx. 90%).
            </p>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section className="relative bg-gradient-to-br from-deep via-lagoon to-deep py-section-lg text-white" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-6 md:px-6 lg:px-[21px]">
          <div className="mb-10">
            <SectionHeading eyebrow="Gallery" title={`${tour.shortName} in Pictures`} light id="gallery-heading" />
          </div>
          <TourGallery images={tour.gallery} />
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="scroll-mt-24 bg-white py-section-sm md:py-section-lg" aria-labelledby="book-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-surface-high bg-surface-low p-6 shadow-xl shadow-deep/10 md:p-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-4">
              <SectionHeading
                eyebrow="Reserve Your Spot"
                title={`Book ${tour.name}`}
                description="Send us your details and preferred date. We'll contact you to confirm availability."
                align="left"
                id="book-heading"
              />
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-label-sm uppercase tracking-wider text-ink-muted">Price</p>
                <p className="text-headline-sm text-lagoon">{tour.priceSummary}</p>
              </div>
              <p className="text-body-md text-ink-muted">Prefer to chat? Message us and we&apos;ll reply on WhatsApp.</p>
              <WhatsAppButton message={message} label="Book on WhatsApp" className="self-start" />
            </div>
            <div className="rounded-xl border border-surface-high bg-white p-6 shadow-md shadow-deep/10 md:p-8 lg:col-span-8">
              <BookingForm defaultTour={tour.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Related tours */}
      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading eyebrow="More Adventures" title="Related Tours" id="related-heading" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <div key={t.slug} className="reveal">
                <TourCard tour={t} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
