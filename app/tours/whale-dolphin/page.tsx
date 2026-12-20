import type { Metadata } from "next";
import TourDetail from "@/components/TourDetail";
import { getTour } from "@/data/tours";

const tour = getTour("whale-dolphin");

export const metadata: Metadata = {
  title: "Whale & Dolphin Snorkeling in Mirissa",
  description: "Whale and dolphin snorkeling tours in Mirissa, Sri Lanka. 6:30 AM start, approx. 4.5 hours, max 4 people per boat. Join Group $125 per person; Private Boat $250 (1 person) or $300 (2 people). Sightings not guaranteed.",
  openGraph: { title: "Whale & Dolphin Snorkeling in Mirissa", description: "Whale and dolphin snorkeling tours in Mirissa, Sri Lanka. 6:30 AM start, approx. 4.5 hours, max 4 people per boat. Join Group $125 per person; Private Boat $250 (1 person) or $300 (2 people). Sightings not guaranteed.", images: [tour.image.src] },
};

export default function WhaleDolphinPage() {
  return <TourDetail tour={tour} />;
}
