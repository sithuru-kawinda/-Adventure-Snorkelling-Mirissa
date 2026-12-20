import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUp, Info, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { addressMapsUrl, displayOwnerEmail, displayWhatsAppNumber, navLinks, siteConfig } from "@/config/site";
import { tours } from "@/data/tours";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import SafeImage from "./SafeImage";
import { btn } from "./ui";

const schedule = [
  { time: "6:00 AM", label: "Deep Sea Fishing", detail: "≈ 4.5 hours" },
  { time: "6:30 AM", label: "Whale & Dolphin", detail: "≈ 4.5 hours" },
  { time: "1 hour", label: "Turtle Snorkeling", detail: "Guided" },
  { time: "30 min + 1 hr", label: "Scuba Diving", detail: "Lesson + tank time" },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="mb-5 font-sans text-label-md uppercase tracking-[0.2em] text-gold">{children}</h2>;
}

export default function Footer() {
  const phone = displayWhatsAppNumber();
  const email = displayOwnerEmail();

  return (
    <footer className="text-white">
      {/* Closing call to action, on a light band above the navy footer */}
      <div className="border-t border-surface-high bg-surface-low">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16 lg:px-[21px]">
          <div className="relative isolate overflow-hidden rounded-2xl border border-gold/50 shadow-2xl shadow-deep/20">
            <SafeImage src="/images/ocean-sunset.jpg" alt="" sizes="(min-width: 1280px) 1240px, 100vw" className="-z-10 object-[50%_58%]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/90 to-deep/80 md:bg-gradient-to-r md:from-deep/95 md:via-deep/75 md:to-deep/30" aria-hidden="true" />
            <div className="flex flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center md:px-12 md:py-14">
              <div className="flex max-w-xl flex-col gap-2">
                <p className="font-serif text-headline-mobile md:text-headline-lg">Ready to set sail from Mirissa?</p>
                <p className="text-body-md text-white/80">
                  Tell us your date and we&apos;ll confirm availability. Wildlife sightings are never guaranteed, but we&apos;ll always be honest about the odds.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/tours#packages" className={`${btn.primary} ${btn.sizeLg}`}>
                  Book Your Tour
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link href="/contact" className={`${btn.glass} ${btn.sizeLg} bg-deep/30 backdrop-blur-sm`}>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative isolate overflow-hidden bg-deep">
        {/* Thin gold rule along the top and a soft glow for depth */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 -right-24 -z-10 size-[32rem] rounded-full bg-lagoon/25 blur-3xl" aria-hidden="true" />

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-x-10 lg:px-[21px]">
          {/* Brand + contact */}
          <div className="col-span-2 flex flex-col gap-6 lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 self-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
              <Image src={siteConfig.logo} alt="" width={96} height={96} className="size-16 object-contain md:size-20" />
              <span className="flex flex-col gap-1">
                <span className="font-serif text-headline-sm text-gold">{siteConfig.name}</span>
                <span className="text-label-sm uppercase tracking-[0.22em] text-white/55">{siteConfig.tagline}</span>
              </span>
            </Link>
            <p className="max-w-sm text-body-md text-white/65">
              Local ocean adventures on Sri Lanka&apos;s south coast: whale &amp; dolphin snorkeling, turtle snorkeling,
              scuba diving and deep-sea fishing.
            </p>
            <ul className="flex flex-col gap-4">
              <ContactItem
                href={buildWhatsAppUrl()}
                external
                icon={<FaWhatsapp className="size-4 text-whatsapp-bright" aria-hidden="true" />}
                label="WhatsApp"
                value={<span className="tabular-nums">{phone ?? "Message us on WhatsApp"}</span>}
                srNote="(opens WhatsApp in a new tab)"
              />
              {email && (
                <ContactItem
                  href={`mailto:${email}`}
                  icon={<Mail className="size-4 text-gold" aria-hidden="true" />}
                  label="Email"
                  value={<span className="break-all">{email}</span>}
                />
              )}
              <ContactItem
                href={addressMapsUrl}
                external
                icon={<MapPin className="size-4 text-gold" aria-hidden="true" />}
                label="Visit us"
                value={siteConfig.address}
                srNote="(opens Google Maps in a new tab)"
              />
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-body-md text-white/70 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
                  >
                    {/* Gold dash slides in on hover */}
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:mr-2 group-hover:w-3 group-focus-visible:mr-2 group-focus-visible:w-3" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Tours */}
          <nav aria-label="Footer tours" className="lg:col-span-3">
            <FooterHeading>Our Tours</FooterHeading>
            <ul className="flex flex-col divide-y divide-white/10">
              {tours.map((tour) => (
                <li key={tour.slug} className="py-2.5 first:pt-0">
                  <Link
                    href={tour.href}
                    className="group flex flex-col gap-0.5 focus-visible:outline-none sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                  >
                    <span className="text-body-md text-white/80 transition-colors group-hover:text-white group-focus-visible:text-white">
                      {tour.name}
                    </span>
                    <span className="text-body-sm whitespace-nowrap text-gold/80 tabular-nums">{tour.priceSummary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Tour times */}
          <div className="col-span-2 lg:col-span-3">
            <FooterHeading>Tour Times</FooterHeading>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <ul className="divide-y divide-white/10">
                {schedule.map((s) => (
                  <li key={s.label} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="flex flex-col">
                      <span className="text-label-lg text-white/90">{s.label}</span>
                      <span className="text-body-sm text-white/45">{s.detail}</span>
                    </span>
                    <span className="rounded-full bg-gold/10 px-2.5 py-1 text-label-sm whitespace-nowrap text-gold tabular-nums ring-1 ring-gold/25">
                      {s.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 flex items-start gap-2 text-body-sm text-white/50">
              <Info className="mt-0.5 size-3.5 shrink-0 text-gold/70" aria-hidden="true" />
              Whale sighting chance is currently ≈90%; sightings are not guaranteed.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 pb-24 text-center text-body-sm text-white/50 sm:flex-row sm:pb-6 sm:text-left md:px-6 lg:px-[21px]">
            <p>© {siteConfig.name}. All rights reserved.</p>
            <a
              href="#top"
              className="group inline-flex items-center gap-3 text-label-md uppercase text-white/70 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mr-20"
            >
              Back to top
              <span className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold">
                <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Contact row: round icon badge, small label, value. */
function ContactItem({
  href,
  icon,
  label,
  value,
  external = false,
  srNote,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  external?: boolean;
  srNote?: string;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-start gap-3 focus-visible:outline-none"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors group-hover:border-gold/50 group-focus-visible:border-gold">
          {icon}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-label-sm uppercase tracking-wider text-white/45">{label}</span>
          <span className="text-body-md text-white/85 transition-colors group-hover:text-white">{value}</span>
        </span>
        {srNote && <span className="sr-only">{srNote}</span>}
      </a>
    </li>
  );
}
