import type { Metadata } from "next";
import TourDetail from "@/components/TourDetail";
import { getTour } from "@/data/tours";

const tour = getTour("turtle-snorkeling");

export const metadata: Metadata = {
  title: "Turtle Snorkeling in Mirissa",
  description: "One-hour guided turtle snorkeling in Mirissa, Sri Lanka for $10 per person. Life jacket, mask, fins, guide, GoPro recording and tea or coffee included.",
  openGraph: { title: "Turtle Snorkeling in Mirissa", description: "One-hour guided turtle snorkeling in Mirissa, Sri Lanka for $10 per person. Life jacket, mask, fins, guide, GoPro recording and tea or coffee included.", images: [tour.image.src] },
};

export default function TurtleSnorkelingPage() {
  return <TourDetail tour={tour} />;
}
