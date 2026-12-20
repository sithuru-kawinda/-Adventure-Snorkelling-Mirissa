import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CalendarCheck, CircleCheck, Mail, MessageCircle } from "lucide-react";
import BookingFormFromQuery, { BookingLayout } from "@/components/BookingFormFromQuery";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import { tours } from "@/data/tours";
import { cdn } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Book Your Adventure",
  description:
    "Send a booking request for whale & dolphin snorkeling, turtle snorkeling, scuba diving or deep sea fishing in Mirissa, Sri Lanka.",
};

const steps = [
  { Icon: Mail, title: "Send your request", text: "Fill in the form. Your details are emailed straight to our team." },
  { Icon: MessageCircle, title: "We contact you", text: "We reply by email or WhatsApp to confirm availability." },
  { Icon: CalendarCheck, title: "Booking confirmed", text: "Once we confirm, your ocean adventure is booked." },
];

export default function BookingPage() {
  return (
    <>
      <HeroSection
        image="/images/coastline.jpg"
        video={cdn("/videos/booking-coast.mp4")}
        imageAlt="Turquoise waves meeting a sandy beach seen from above"
        badge="Booking Requests • Mirissa"
        BadgeIcon={CalendarCheck}
        title="Book Your Ocean Adventure"
        subtitle="Choose your tour and preferred date. We'll confirm availability with you directly."
      />

      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="booking-heading">
        {/* The package can be pre-selected with ?tour=<slug>; reading the URL needs a Suspense boundary. */}
        <Suspense fallback={<BookingLayout header={formHeader} generalAside={generalAside} />}>
          <BookingFormFromQuery header={formHeader} generalAside={generalAside} />
        </Suspense>
      </section>
    </>
  );
}

const formHeader = (
  <>
    <h2 id="booking-heading" className="mb-1 text-headline-mobile text-ink md:text-headline-lg">
      Booking Request
    </h2>
    <p className="mb-6 text-body-md text-ink-muted">
      Submitting this form does not confirm your booking. We&apos;ll contact you to confirm availability.
    </p>
  </>
);

const generalAside = (
  <>
    <div className="rounded-2xl bg-gradient-to-br from-deep via-deep to-lagoon p-6 text-white shadow-xl md:p-8">
      <h2 className="mb-4 text-headline-sm">How Booking Works</h2>
      <ol className="flex flex-col gap-4">
        {steps.map(({ Icon, title, text }, i) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-on-gold">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-title-md">
                {i + 1}. {title}
              </p>
              <p className="text-body-sm text-sea-soft">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>

    <div className="rounded-2xl border border-surface-high bg-surface-low p-6 md:p-8">
      <h2 className="mb-4 text-headline-sm text-ink">Tour Prices</h2>
      <ul className="flex flex-col gap-3 text-body-md">
        {tours.map((t) => (
          <li key={t.slug} className="flex items-start justify-between gap-3 border-b border-surface-high pb-3 last:border-0 last:pb-0">
            <Link href={t.href} className="text-ink hover:text-lagoon hover:underline">
              {t.name}
            </Link>
            <span className="text-right font-semibold whitespace-nowrap text-lagoon">
              {t.slug === "whale-dolphin" ? "from $125" : t.slug === "deep-sea-fishing" ? "On request" : t.priceSummary}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-start gap-2 text-body-sm text-ink-muted">
        <CircleCheck className="mt-0.5 size-4 shrink-0 text-lagoon" aria-hidden="true" />
        Whale &amp; dolphin private boat: $250 (1 person), $300 (2 people), special discounts for more people.
      </p>
    </div>

    <div className="rounded-2xl border border-sea/30 bg-sea-soft/60 p-6">
      <h2 className="mb-2 text-title-lg text-ink">Prefer WhatsApp?</h2>
      <p className="mb-4 text-body-md text-ink-muted">Chat with us directly for quick answers.</p>
      <WhatsAppButton fullWidth />
    </div>
  </>
);
