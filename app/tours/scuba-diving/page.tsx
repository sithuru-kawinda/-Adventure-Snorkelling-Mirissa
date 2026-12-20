import type { Metadata } from "next";
import TourDetail from "@/components/TourDetail";
import { getTour } from "@/data/tours";

const tour = getTour("scuba-diving");

export const metadata: Metadata = {
  title: "Scuba Diving in Mirissa",
  description: "Scuba diving in Mirissa, Sri Lanka for $40 per person: 30-minute introductory lesson, 1 hour tank time, one instructor per person, equipment and GoPro recording included.",
  openGraph: { title: "Scuba Diving in Mirissa", description: "Scuba diving in Mirissa, Sri Lanka for $40 per person: 30-minute introductory lesson, 1 hour tank time, one instructor per person, equipment and GoPro recording included.", images: [tour.image.src] },
};

export default function ScubaDivingPage() {
  return <TourDetail tour={tour} />;
}
