import type { TourImage } from "./tours";
import { cdn } from "@/lib/videos";

export type GalleryCategory =
  | "Whale Watching"
  | "Dolphin Encounters"
  | "Turtle Snorkeling"
  | "Scuba Diving"
  | "Coral Reefs & Marine Life"
  | "Deep Sea Fishing"
  | "Boat Adventures";

export interface GalleryItem extends TourImage {
  category: GalleryCategory;
  /** Optional video clip (public/videos/gallery); `src` is then its poster image. */
  video?: string;
}

export const galleryCategories: GalleryCategory[] = [
  "Whale Watching",
  "Dolphin Encounters",
  "Turtle Snorkeling",
  "Scuba Diving",
  "Coral Reefs & Marine Life",
  "Deep Sea Fishing",
  "Boat Adventures",
];

export const galleryItems: GalleryItem[] = [
  { src: "/images/whale-breach.jpg", alt: "Whale breaching out of the blue ocean", caption: "Breaching Whale", category: "Whale Watching" },
  { src: "/images/turtle.jpg", alt: "Sea turtle gliding through clear blue water", caption: "Sea Turtle Encounter", category: "Turtle Snorkeling" },
  { src: "/videos/gallery/snorkel-group.jpg", video: cdn("/videos/gallery/snorkel-group.mp4"), alt: "Group of people snorkeling together in clear turquoise water", caption: "Snorkeling Together", category: "Turtle Snorkeling" },
  { src: "/images/dolphins.jpg", alt: "Dolphins swimming just below the surface", caption: "Dolphins Gliding", category: "Dolphin Encounters" },
  { src: "/images/scuba-diver.jpg", alt: "Scuba diver exploring a reef beside schooling fish", caption: "Reef Exploration Dive", category: "Scuba Diving" },
  { src: "/videos/gallery/scuba-instructor.jpg", video: cdn("/videos/gallery/scuba-instructor.mp4"), alt: "Scuba diver guided by an instructor underwater", caption: "Guided Dive with an Instructor", category: "Scuba Diving" },
  { src: "/images/turtle-reef.jpg", alt: "Sea turtle swimming near the sunlit surface", caption: "Turtle at the Surface", category: "Turtle Snorkeling" },
  { src: "/images/coral-reef.jpg", alt: "Coral reef with schools of orange fish", caption: "Vibrant Coral Gardens", category: "Coral Reefs & Marine Life" },
  { src: "/videos/gallery/boat-couple.jpg", video: cdn("/videos/gallery/boat-couple.mp4"), alt: "Couple enjoying the view on a boat trip at sea", caption: "Couple Boat Trip", category: "Boat Adventures" },
  { src: "/images/whale-breach-2.jpg", alt: "Whale leaping from the open sea", caption: "Open-Ocean Breach", category: "Whale Watching" },
  { src: "/images/boat-aerial.jpg", alt: "Aerial view of a boat on deep blue water", caption: "Morning Boat Trip", category: "Boat Adventures" },
  { src: "/videos/gallery/dolphins-boat.jpg", video: cdn("/videos/gallery/dolphins-boat.mp4"), alt: "Dolphins swimming just below the surface beside a boat", caption: "Dolphins Beside the Boat", category: "Dolphin Encounters" },
  { src: "/images/fishing-boat.jpg", alt: "Fishing rods on the back of a boat at sea", caption: "Offshore Deep Sea Fishing", category: "Deep Sea Fishing" },
  { src: "/images/clownfish.jpg", alt: "Clownfish among sea anemones", caption: "Tropical Fish", category: "Coral Reefs & Marine Life" },
  { src: "/videos/gallery/snorkel-kids.jpg", video: cdn("/videos/gallery/snorkel-kids.mp4"), alt: "Children snorkeling side by side in shallow tropical water", caption: "Family Snorkeling Fun", category: "Turtle Snorkeling" },
  { src: "/images/ocean-sunset.jpg", alt: "Calm ocean under a pink sunrise sky", caption: "Golden Hour at Sea", category: "Boat Adventures" },
  { src: "/images/fishing-rod.jpg", alt: "Fishing rod and reel over the ocean", caption: "Waiting for Tuna", category: "Deep Sea Fishing" },
  { src: "/videos/gallery/scuba-reef.jpg", video: cdn("/videos/gallery/scuba-reef.mp4"), alt: "Woman scuba diving over a coral reef", caption: "Exploring the Reef", category: "Scuba Diving" },
  { src: "/images/reef-fish.jpg", alt: "Busy reef with many tropical fish", caption: "Reef Life", category: "Coral Reefs & Marine Life" },
  { src: "/images/underwater-rocks.jpg", alt: "Sunbeams over an underwater rock formation", caption: "Beneath the Surface", category: "Scuba Diving" },
  { src: "/videos/gallery/boat-bow.jpg", video: cdn("/videos/gallery/boat-bow.mp4"), alt: "Man relaxing on the bow of a boat on turquoise water", caption: "Riding the Bow", category: "Boat Adventures" },
];

const galleryItem = (caption: string) => galleryItems.find((item) => item.caption === caption)!;

export const homeGallery: GalleryItem[] = [
  galleryItem("Sea Turtle Encounter"),
  galleryItem("Vibrant Coral Gardens"),
  galleryItem("Reef Exploration Dive"),
  galleryItem("Dolphins Gliding"),
  galleryItem("Breaching Whale"),
];

export const faqTopics = ["Tours & Times", "Wildlife", "Prices & Groups", "Equipment & Safety", "Booking & Pickup"] as const;
export type FaqTopic = (typeof faqTopics)[number];

export interface Faq {
  question: string;
  answer: string;
  topic: FaqTopic;
}

export const faqs: Faq[] = [
  {
    topic: "Tours & Times",
    question: "What are the tour durations and start times?",
    answer:
      "Whale & Dolphin Snorkeling starts at 6:30 AM and lasts approximately 4.5 hours. Deep Sea Fishing starts at 6:00 AM and also lasts approximately 4.5 hours. Turtle Snorkeling lasts 1 hour, and Scuba Diving includes a 30-minute introductory lesson followed by 1 hour of tank time.",
  },
  {
    topic: "Wildlife",
    question: "Are whale sightings guaranteed?",
    answer:
      "No. Whale watching is a wildlife experience and every day is different. We aim to spot whales on every trip; the current estimated chance of sightings is approximately 90%. Due to environmental changes, whales and their food sources can move to different areas.",
  },
  {
    topic: "Prices & Groups",
    question: "How many people are on each whale & dolphin boat?",
    answer:
      "A maximum of 4 people per boat. You can join a group ($125 per person) or book a private boat ($250 for one person, $300 for two people). Special discounts are available for more people. Contact us for a quote.",
  },
  {
    topic: "Equipment & Safety",
    question: "Is equipment included?",
    answer:
      "Yes. Snorkeling tours include snorkeling equipment (the turtle tour includes a life jacket, mask and fins), scuba diving includes diving equipment and an instructor, and the fishing tour includes fishing equipment. GoPro recording is included on the snorkeling and diving tours.",
  },
  {
    topic: "Booking & Pickup",
    question: "Do you offer pickup in Mirissa?",
    answer:
      "Transport around Mirissa is included with Whale & Dolphin Snorkeling, and free pickup and drop-off within Mirissa is included with Deep Sea Fishing. Add your hotel or guesthouse name in the booking message.",
  },
  {
    topic: "Equipment & Safety",
    question: "Can anyone go scuba diving?",
    answer:
      "Scuba diving is not suitable for everyone. Participation is subject to a safety assessment by our diving team and applicable requirements. Please mention any medical conditions when you book.",
  },
  {
    topic: "Booking & Pickup",
    question: "Is my booking confirmed when I submit the form?",
    answer:
      "Submitting the form sends us a booking request. Our team will contact you by email or WhatsApp to confirm availability before your booking is confirmed.",
  },
];

export const whyChooseUs = [
  {
    icon: "boat",
    title: "Small Boats",
    text: "Whale & dolphin trips run with a maximum of 4 people per boat for a relaxed, uncrowded experience.",
  },
  {
    icon: "private",
    title: "Private Boat Option",
    text: "Book the whole boat: $250 for one person, $300 for two, with special discounts for more people.",
  },
  {
    icon: "guide",
    title: "Guides in the Water",
    text: "A snorkeling guide on turtle tours and one instructor per person for scuba diving.",
  },
  {
    icon: "gear",
    title: "Equipment Included",
    text: "Snorkeling, diving and fishing equipment are included with the matching tour.",
  },
  {
    icon: "camera",
    title: "GoPro Memories",
    text: "GoPro recording is included on our snorkeling and scuba diving tours.",
  },
  {
    icon: "honest",
    title: "Honest About Wildlife",
    text: "We tell you the real odds: whale sightings are not guaranteed (currently around 90%).",
  },
] as const;
