import { CalendarCheck, Clock, Info, Mail, MessageCircle } from "lucide-react";
import type { Tour } from "@/data/tours";
import SafeImage from "./SafeImage";
import { CheckList, TourIcon } from "./ui";

const steps = [
  { Icon: Mail, text: "Send your request with this form." },
  { Icon: MessageCircle, text: "We reply by email or WhatsApp to confirm availability." },
  { Icon: CalendarCheck, text: "Once we confirm, your adventure is booked." },
];

/** Details of the chosen package, shown beside the booking form. */
export default function PackageDetailsPanel({ tour }: { tour: Tour }) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-surface-high bg-white shadow-xl shadow-deep/10">
      <div className="relative aspect-[16/9] bg-deep">
        <SafeImage src={tour.image.src} alt={tour.image.alt} sizes="(min-width: 1024px) 40vw, 100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" aria-hidden="true" />
        <div className="absolute right-5 bottom-4 left-5 text-white">
          <p className="text-label-sm uppercase tracking-[0.2em] text-gold">Your package</p>
          <h2 className="mt-1 flex items-center gap-2 font-serif text-headline-sm">
            <TourIcon icon={tour.icon} className="size-5 shrink-0 text-gold" />
            {tour.name}
          </h2>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-6 p-6 md:p-7">
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-sea-soft px-3 py-1 text-label-sm text-deep">
            <Clock className="size-3.5" aria-hidden="true" />
            {tour.scheduleLine}
          </span>
          <p className="text-body-md text-ink-muted">{tour.summary}</p>
        </div>

        {/* Prices */}
        <div>
          <h3 className="mb-2.5 font-sans text-label-md uppercase tracking-wider text-ink-muted">Price</h3>
          <dl className="flex flex-col divide-y divide-surface-high rounded-lg border border-surface-high">
            {tour.packages.flatMap((pkg) =>
              pkg.tiers.map((tier) => (
                <div key={`${pkg.id}-${tier.label}`} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <dt className="flex min-w-0 flex-col text-body-sm text-ink">
                    {pkg.id === tour.name ? (
                      tier.label
                    ) : (
                      <>
                        <span className="font-semibold">{pkg.name}</span>
                        <span className="text-ink-muted">{tier.label}</span>
                      </>
                    )}
                  </dt>
                  <dd className="text-right whitespace-nowrap">
                    {tier.price ? (
                      <>
                        <span className="font-serif text-title-lg text-deep tabular-nums">{tier.price}</span>
                        <span className="ml-1 text-body-sm text-ink-muted">{tier.unit}</span>
                      </>
                    ) : (
                      <span className="text-label-md text-deep">{tier.unit}</span>
                    )}
                  </dd>
                </div>
              )),
            )}
          </dl>
          {tour.pricingFootnote && <p className="mt-2 text-body-sm text-lagoon">{tour.pricingFootnote}</p>}
        </div>

        {/* Inclusions */}
        <div>
          <h3 className="mb-2.5 font-sans text-label-md uppercase tracking-wider text-ink-muted">What&apos;s included</h3>
          <CheckList items={tour.included} className="text-body-sm text-ink-muted" />
        </div>

        {tour.notice && (
          <p className="flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-body-sm text-ink-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-lagoon" aria-hidden="true" />
            <span>
              <strong className="text-ink">{tour.notice.title}.</strong> {tour.notice.body[0]}
            </span>
          </p>
        )}

        {/* How booking works */}
        <div className="mt-auto rounded-lg bg-deep p-5 text-white">
          <h3 className="mb-3 font-sans text-label-md uppercase tracking-wider text-gold">How booking works</h3>
          <ol className="flex flex-col gap-3">
            {steps.map(({ Icon, text }, i) => (
              <li key={text} className="flex items-start gap-3 text-body-sm text-white/85">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gold text-on-gold">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <span className="pt-1">
                  {i + 1}. {text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
