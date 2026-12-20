import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, Car, Headset, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import HeroVideo from "@/components/HeroVideo";
import SafeImage from "@/components/SafeImage";
import SectionHeading from "@/components/SectionHeading";
import { addressMapsUrl, siteConfig } from "@/config/site";
import { cdn } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} in Mirissa, Sri Lanka. Send us a message, email us or chat on WhatsApp with any questions about our ocean tours.`,
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        image="/images/palm-beach.jpg"
        video={cdn("/videos/contact-beach.mp4")}
        imageAlt="Palm trees leaning over a tropical beach and turquoise sea"
        badge="Get in Touch • Mirissa, Sri Lanka"
        BadgeIcon={Headset}
        title="Get in Touch With Us"
        subtitle="Questions, private boat enquiries or anything else: our local team is happy to help."
      />

      <section id="contact-form" className="scroll-mt-24 bg-white py-section-sm md:py-section-lg">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 md:px-6 lg:px-[21px] lg:grid-cols-12">
          <div className="flex lg:col-span-5">
            <ContactSection />
          </div>
          <div className="rounded-2xl border border-outline-soft/40 bg-white p-6 shadow-lg shadow-deep/10 md:p-10 lg:col-span-7">
            <div className="mb-6">
              <SectionHeading
                eyebrow="Send Us a Message"
                title="How Can We Help?"
                description={
                  <>
                    Ask us anything and we&apos;ll reply by email or WhatsApp. To book a tour, choose a package on our{" "}
                    <Link href="/tours#packages" className="font-semibold text-lagoon underline-offset-2 hover:underline">
                      Packages page
                    </Link>
                    .
                  </>
                }
                align="left"
              />
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="location-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Find Us in Southern Sri Lanka"
              title="Mirissa, Sri Lanka"
              description="Transport around Mirissa is included with Whale & Dolphin Snorkeling, and free pickup and drop-off within Mirissa is included with Deep Sea Fishing."
              align="left"
              id="location-heading"
            />
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-outline-soft/40 bg-deep shadow-xl shadow-deep/15">
            <div className="relative h-80 md:h-[440px]">
              <SafeImage src="/images/coastline.jpg" alt="Turquoise waves meeting a white sandy beach seen from above" sizes="100vw" />
              <HeroVideo src={cdn("/videos/location-rocks.mp4")} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute top-1/4 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 md:top-1/2">
              <div className="flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-label-md whitespace-nowrap text-on-gold shadow-xl">
                <MapPin className="size-4" aria-hidden="true" />
                {siteConfig.name}
              </div>
              <div className="size-4 rounded-full bg-gold shadow-lg ring-4 ring-white" />
            </div>
            <div className="absolute right-4 bottom-4 left-4 flex flex-col justify-between gap-3 rounded-xl border border-white/15 bg-deep/90 p-4 text-white backdrop-blur-md sm:flex-row sm:items-center md:right-6 md:bottom-6 md:left-6 md:px-6">
              <div className="flex items-center gap-3">
                <Anchor className="size-6 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-title-md">{siteConfig.address}</p>
                  <a
                    href={addressMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-sm text-sea-soft underline-offset-2 hover:underline"
                  >
                    Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-sea/25 px-3.5 py-1.5 text-label-sm text-sea-soft sm:self-center">
                <Car className="size-4" aria-hidden="true" />
                Free Mirissa pickup (selected tours)
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
