import type { Metadata } from "next";
import TourDetail from "@/components/TourDetail";
import { getTour } from "@/data/tours";

const tour = getTour("deep-sea-fishing");

export const metadata: Metadata = {
  title: "Deep Sea Fishing in Mirissa",
  description: "Deep sea fishing tours from Mirissa, Sri Lanka. 6:00 AM start, approx. 4.5 hours, fishing equipment, breakfast and free pickup within Mirissa included. Contact us for pricing.",
  openGraph: { title: "Deep Sea Fishing in Mirissa", description: "Deep sea fishing tours from Mirissa, Sri Lanka. 6:00 AM start, approx. 4.5 hours, fishing equipment, breakfast and free pickup within Mirissa included. Contact us for pricing.", images: [tour.image.src] },
};

export default function DeepSeaFishingPage() {
  return <TourDetail tour={tour} />;
}
