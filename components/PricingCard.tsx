import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { PricingPackage, TourSlug } from "@/data/tours";
import WhatsAppButton from "./WhatsAppButton";
import { btn } from "./ui";

interface PricingCardProps {
  pkg: PricingPackage;
  tourSlug: TourSlug;
  tourName: string;
  whatsappMessage: string;
}

export default function PricingCard({ pkg, tourSlug, tourName, whatsappMessage }: PricingCardProps) {
  const priced = pkg.tiers.some((t) => t.price);
  const bookHref = `/booking?tour=${tourSlug}${pkg.id === "Join Group" || pkg.id === "Private Boat" ? `&package=${encodeURIComponent(pkg.id)}` : ""}`;

  return (
    <article
      className={`card-lift relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border p-6 md:p-8 ${
        pkg.featured
          ? "border-deep bg-gradient-to-br from-deep via-deep to-lagoon text-white shadow-xl shadow-deep/25"
          : "border-surface-high bg-white text-ink shadow-lg shadow-deep/10"
      }`}
    >
      {pkg.featured && (
        <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-sea/20 blur-2xl" aria-hidden="true" />
      )}
      <header className="relative flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-headline-md">{pkg.name}</h3>
          {pkg.featured && pkg.id === "Private Boat" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-label-sm text-on-gold">
              <Sparkles className="size-3.5" aria-hidden="true" /> Private
            </span>
          )}
        </div>
        <p className={`text-body-md ${pkg.featured ? "text-sea-soft" : "text-ink-muted"}`}>{pkg.description}</p>
      </header>

      <dl className="relative grid gap-3">
        {pkg.tiers.map((tier) => (
          <div
            key={tier.label}
            className={`flex items-end justify-between gap-3 rounded-xl px-4 py-3 ${
              pkg.featured ? "border border-white/15 bg-white/10" : "border border-surface-high bg-surface-low"
            }`}
          >
            <dt className={`text-label-md ${pkg.featured ? "text-sea-soft" : "text-ink-muted"}`}>{tier.label}</dt>
            <dd className="text-right">
              {tier.price ? (
                <>
                  <span className={`block text-headline-lg tabular-nums ${pkg.featured ? "text-gold" : "text-lagoon"}`}>
                    {tier.price}
                  </span>
                  <span className={`text-body-sm ${pkg.featured ? "text-sea-soft/90" : "text-ink-muted"}`}>{tier.unit}</span>
                </>
              ) : (
                <span className={`text-headline-sm ${pkg.featured ? "text-gold" : "text-lagoon"}`}>{tier.unit}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {pkg.note && <p className={`relative text-body-sm ${pkg.featured ? "text-sea-soft" : "text-lagoon"}`}>{pkg.note}</p>}

      <div className="relative mt-auto grid gap-2.5 sm:grid-cols-2">
        <Link href={bookHref} className={`${btn.primary} ${btn.sizeMd}`}>
          {priced ? "Book Now" : "Send Inquiry"}
          <span className="sr-only">: {tourName}{pkg.id !== tourName ? ` (${pkg.name})` : ""}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        <WhatsAppButton message={whatsappMessage} label={priced ? "Book on WhatsApp" : "Ask for Price"} />
      </div>
    </article>
  );
}
