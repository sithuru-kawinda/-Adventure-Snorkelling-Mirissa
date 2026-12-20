import type { Metadata } from "next";
import { Camera } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import TourGallery from "@/components/TourGallery";
import { galleryCategories, galleryItems } from "@/data/content";
import { cdn } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Ocean Gallery",
  description:
    "Photos of whales, dolphins, sea turtles, coral reefs, scuba diving and deep sea fishing from the waters around Mirissa, Sri Lanka.",
};

export default function GalleryPage() {
  return (
    <>
      <HeroSection
        image="/images/coral-reef.jpg"
        video={cdn("/videos/gallery-coral.mp4")}
        imageAlt="Coral reef with schools of orange fish"
        badge="Marine Photography • Mirissa"
        BadgeIcon={Camera}
        title="Explore Our Underwater World"
        subtitle="Every moment is a new ocean adventure."
      />

      <section className="bg-white py-section-sm md:py-section-lg" aria-label="Photo gallery">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <TourGallery images={galleryItems} categories={galleryCategories} layout="masonry" />
        </div>
      </section>
    </>
  );
}
