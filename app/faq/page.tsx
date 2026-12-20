import type { Metadata } from "next";
import { MessageCircleQuestion } from "lucide-react";
import FaqList from "@/components/FaqList";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers about ${siteConfig.name} tours in Mirissa, Sri Lanka: start times and durations, whale sighting chances, boat sizes and prices, equipment, pickup and bookings.`,
};

export default function FaqPage() {
  return (
    <>
      <HeroSection
        image="/images/dolphins.jpg"
        imageAlt="Dolphins swimming together underwater in sunlit blue water"
        badge="Help & Information"
        BadgeIcon={MessageCircleQuestion}
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before your ocean adventure in Mirissa."
      />

      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading
            eyebrow="Common Questions"
            title="Find Your Answer"
            description="Quick answers to the questions guests ask most."
            id="faq-heading"
          />
          <div className="mt-12">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
