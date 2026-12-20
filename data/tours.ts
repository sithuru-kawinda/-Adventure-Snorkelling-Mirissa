import { cdn } from "@/lib/videos";
/**
 * Single source of truth for every tour: copy, inclusions, prices, images.
 * Prices and claims here come straight from the business brief. Do not add
 * prices, discounts or guarantees the business has not provided.
 */

export type TourSlug =
  | "whale-dolphin"
  | "turtle-snorkeling"
  | "scuba-diving"
  | "deep-sea-fishing";

export type TourIcon = "whale" | "turtle" | "scuba" | "fishing";

export interface PriceTier {
  label: string;
  /** Display price, e.g. "$125". Omit when the price must be requested. */
  price?: string;
  unit: string;
  featured?: boolean;
}

export interface PricingPackage {
  /** Value sent with bookings (e.g. "Join Group"). */
  id: string;
  name: string;
  description: string;
  tiers: PriceTier[];
  note?: string;
  featured?: boolean;
}

export interface TourImage {
  src: string;
  alt: string;
  caption: string;
}

export interface TourNotice {
  tone: "info" | "promise" | "safety";
  title: string;
  body: string[];
}

export interface Tour {
  slug: TourSlug;
  name: string;
  shortName: string;
  href: string;
  icon: TourIcon;
  heroTagline: string;
  summary: string;
  description: string[];
  facts: { label: string; value: string }[];
  /** Short schedule line for cards, e.g. "6:30 AM • 4.5 hours". */
  scheduleLine: string;
  highlights: string[];
  included: string[];
  /** Two short inclusions for compact cards. */
  cardInclusions: string[];
  /** Short price label for cards and selects. */
  priceSummary: string;
  packages: PricingPackage[];
  pricingFootnote?: string;
  notice?: TourNotice;
  image: TourImage;
  /** Muted background video for the tour page hero (public/videos). */
  heroVideo: string;
  gallery: TourImage[];
  /** Booking-form package options (empty when the tour has none). */
  bookingPackages: string[];
}

export const tours: Tour[] = [
  {
    slug: "whale-dolphin",
    name: "Whale & Dolphin Snorkeling",
    shortName: "Whale & Dolphin",
    href: "/tours/whale-dolphin",
    icon: "whale",
    heroTagline:
      "Experience an unforgettable ocean wildlife adventure in Mirissa.",
    summary:
      "Head out at sunrise for a chance to spot whales and dolphins in their natural environment, with breakfast, snorkeling gear and GoPro video included.",
    description: [
      "Experience an unforgettable ocean wildlife adventure in Mirissa. Explore the ocean and enjoy the opportunity to spot whales and dolphins in their natural environment.",
      "This is a wildlife adventure where every day is unique. We aim to spot whales on every trip, and with a maximum of 4 people per boat you get an uncrowded, personal experience on the water.",
    ],
    facts: [
      { label: "Start time", value: "6:30 AM" },
      { label: "Duration", value: "Approx. 4.5 hours" },
      { label: "Boat capacity", value: "Max 4 people per boat" },
      { label: "Tour types", value: "Join Group or Private Boat" },
    ],
    scheduleLine: "6:30 AM • 4.5 hours",
    highlights: [
      "Opportunity to spot whales and dolphins in their natural environment",
      "Small boats with a maximum of 4 people",
      "Snorkel in the open ocean off Mirissa",
      "Your adventure recorded on GoPro video",
      "Breakfast on board with pancakes and a fruit plate",
    ],
    included: [
      "Breakfast (pancakes and fruit plate)",
      "Drinking water",
      "Snorkeling equipment",
      "GoPro video recording",
      "Transport around Mirissa",
      "Private boat experience (Private Boat package)",
    ],
    cardInclusions: ["Breakfast & drinking water", "Snorkeling gear & GoPro video"],
    priceSummary: "From $125 / person",
    packages: [
      {
        id: "Join Group",
        name: "Join Group",
        description: "Share the boat with other travelers.",
        tiers: [{ label: "1 person", price: "$125", unit: "per person" }],
        note: "Shared boat with a maximum of 4 people per boat.",
      },
      {
        id: "Private Boat",
        name: "Private Boat",
        description: "The whole boat for you and your group.",
        tiers: [
          { label: "1 person", price: "$250", unit: "for one person" },
          { label: "2 people", price: "$300", unit: "for two people", featured: true },
        ],
        note: "More people? Special discounts are available. Contact us for a quote.",
        featured: true,
      },
    ],
    pricingFootnote:
      "Traveling as a larger group? Contact us on WhatsApp or by email to ask about group discounts.",
    notice: {
      tone: "info",
      title: "Wildlife sightings are not guaranteed",
      body: [
        "We aim to spot whales, but sightings are not 100% guaranteed. The current estimated chance of sightings is approximately 90%.",
        "Due to environmental changes, whales and their usual food sources may move to different areas.",
      ],
    },
    heroVideo: cdn("/videos/whale-boat.mp4"),
    image: {
      src: "/images/whale-snorkel.jpg",
      alt: "Snorkeler swimming in deep blue water above whales off Mirissa",
      caption: "Whale Watching",
    },
    gallery: [
      { src: "/images/whale-breach.jpg", alt: "Whale breaching with its pectoral fin raised", caption: "Breaching Whale" },
      { src: "/images/dolphins.jpg", alt: "Dolphins swimming together just below the ocean surface", caption: "Dolphin Pod" },
      { src: "/images/whale-breach-2.jpg", alt: "Whale leaping out of the open sea", caption: "Open-Ocean Encounter" },
      { src: "/images/boat-aerial.jpg", alt: "Aerial view of a small boat on deep blue water", caption: "Out on the Boat" },
      { src: "/images/ocean-sunset.jpg", alt: "Calm ocean at sunrise with pink and blue sky", caption: "Sunrise Departure" },
      { src: "/images/ocean-waves.jpg", alt: "Rolling ocean wave under a dramatic sky", caption: "Indian Ocean Swells" },
    ],
    bookingPackages: ["Join Group", "Private Boat"],
  },
  {
    slug: "turtle-snorkeling",
    name: "Turtle Snorkeling",
    shortName: "Turtle Snorkeling",
    href: "/tours/turtle-snorkeling",
    icon: "turtle",
    heroTagline:
      "Discover the beautiful underwater world of Mirissa and swim with sea turtles.",
    summary:
      "A one-hour guided snorkel with sea turtles, tropical fish and beautiful coral. Gear, guide and GoPro recording included.",
    description: [
      "Discover the beautiful underwater world of Mirissa and enjoy an unforgettable turtle snorkeling experience.",
      "With a professional guide by your side, you will see sea turtles, tropical fish and beautiful coral. Afterwards, relax with a cup of tea or coffee.",
    ],
    facts: [
      { label: "Duration", value: "1 hour" },
      { label: "Guide", value: "Professional guide included" },
      { label: "Turtle sightings", value: "100% guaranteed (our promise)" },
      { label: "Price", value: "$10 per person" },
    ],
    scheduleLine: "1 hour guided snorkel",
    highlights: [
      "Swim with sea turtles",
      "See colorful tropical fish",
      "Explore beautiful coral",
      "Professional snorkeling guide with you in the water",
      "GoPro recording of your snorkel",
    ],
    included: [
      "Life jacket",
      "Snorkeling mask",
      "Fins",
      "One snorkeling guide",
      "GoPro camera recording",
      "Tea or coffee after the tour",
    ],
    cardInclusions: ["Life jacket, mask & fins", "Guide & GoPro recording"],
    priceSummary: "$10 / person",
    packages: [
      {
        id: "Turtle Snorkeling",
        name: "Turtle Snorkeling",
        description: "1-hour guided snorkel with sea turtles.",
        tiers: [{ label: "1 person", price: "$10", unit: "per person" }],
        featured: true,
      },
    ],
    notice: {
      tone: "promise",
      title: "Our turtle promise",
      body: [
        "Adventure Snorkelling Mirissa advertises turtle sightings on this tour as 100% guaranteed. This is our business's own promise to you.",
      ],
    },
    heroVideo: cdn("/videos/turtle-seabed.mp4"),
    image: {
      src: "/images/turtle.jpg",
      alt: "Sea turtle swimming in clear blue water",
      caption: "Turtle Snorkeling",
    },
    gallery: [
      { src: "/images/turtle.jpg", alt: "Sea turtle gliding through blue water", caption: "Sea Turtle" },
      { src: "/images/turtle-reef.jpg", alt: "Sea turtle swimming near the sunlit ocean surface", caption: "Turtle at the Surface" },
      { src: "/images/coral-reef.jpg", alt: "Coral reef with schools of small orange fish", caption: "Coral Gardens" },
      { src: "/images/clownfish.jpg", alt: "Clownfish swimming among sea anemones", caption: "Tropical Fish" },
      { src: "/images/reef-fish.jpg", alt: "Busy reef scene with many tropical fish", caption: "Reef Life" },
      { src: "/images/underwater-light.jpg", alt: "Sunlight streaming through clear blue water", caption: "Crystal-Clear Water" },
    ],
    bookingPackages: [],
  },
  {
    slug: "scuba-diving",
    name: "Scuba Diving",
    shortName: "Scuba Diving",
    href: "/tours/scuba-diving",
    icon: "scuba",
    heroTagline:
      "Explore the underwater world of Mirissa with your own instructor.",
    summary:
      "A 30-minute introductory lesson followed by 1 hour of tank time with one instructor per person. Discover turtles, tropical fish and coral reefs.",
    description: [
      "Explore the underwater world of Mirissa with our scuba diving experience. Discover sea turtles, tropical fish and beautiful coral reefs.",
      "Your experience starts with a 30-minute introductory lesson at the diving center, followed by 1 hour of tank time. You will have one instructor (dive master) per person, and suitable equipment is provided.",
    ],
    facts: [
      { label: "Lesson", value: "30 min at the diving center" },
      { label: "Tank time", value: "1 hour" },
      { label: "Instructor", value: "One instructor per person" },
      { label: "Price", value: "$40 per person" },
    ],
    scheduleLine: "30-min lesson + 1 hour tank time",
    highlights: [
      "Discover sea turtles, tropical fish and coral reefs",
      "One instructor / dive master per person",
      "30-minute introductory lesson before you dive",
      "1 full hour of tank time",
      "GoPro recording of your dive",
    ],
    included: [
      "Scuba diving equipment",
      "Diving instructor",
      "30-minute introductory lesson",
      "1 hour tank time",
      "GoPro camera recording",
      "Tea or coffee after the tour",
    ],
    cardInclusions: ["30-min lesson & 1 hr tank time", "Instructor & all equipment"],
    priceSummary: "$40 / person",
    packages: [
      {
        id: "Scuba Diving",
        name: "Scuba Diving",
        description: "Intro lesson plus 1 hour tank time.",
        tiers: [{ label: "1 person", price: "$40", unit: "per person" }],
        featured: true,
      },
    ],
    notice: {
      tone: "safety",
      title: "Safety first",
      body: [
        "Scuba diving is not suitable for everyone. Participation is subject to a safety assessment by our diving team and to applicable health and safety requirements.",
        "Please tell us about any medical conditions when you book so we can advise you before your dive.",
      ],
    },
    heroVideo: cdn("/videos/scuba-diver.mp4"),
    image: {
      src: "/images/scuba-diver.jpg",
      alt: "Scuba diver exploring a reef surrounded by a school of fish",
      caption: "Scuba Diving",
    },
    gallery: [
      { src: "/images/scuba-diver.jpg", alt: "Scuba diver beside a wall of schooling fish", caption: "Reef Dive" },
      { src: "/images/underwater-rocks.jpg", alt: "Sunlight over an underwater rock formation", caption: "Underwater Landscapes" },
      { src: "/images/coral-reef.jpg", alt: "Coral reef with orange fish", caption: "Coral Reef" },
      { src: "/images/reef-fish.jpg", alt: "Tropical fish swimming over a reef", caption: "Tropical Fish" },
      { src: "/images/turtle-reef.jpg", alt: "Sea turtle swimming in blue water", caption: "Sea Turtles" },
      { src: "/images/clownfish.jpg", alt: "Clownfish close up", caption: "Clownfish" },
    ],
    bookingPackages: [],
  },
  {
    slug: "deep-sea-fishing",
    name: "Deep Sea Fishing",
    shortName: "Deep Sea Fishing",
    href: "/tours/deep-sea-fishing",
    icon: "fishing",
    heroTagline:
      "Head offshore, try catching tuna and enjoy a memorable fishing trip.",
    summary:
      "A 4.5-hour morning fishing trip with all equipment, breakfast on board, a turtle snorkeling opportunity and free pickup within Mirissa.",
    description: [
      "Enjoy an exciting deep-sea fishing adventure in Mirissa. Experience the ocean, try catching tuna and enjoy a memorable fishing trip.",
      "We depart at 6:00 AM with all fishing equipment ready on board. Along the way, enjoy breakfast and a turtle snorkeling opportunity, with free pickup and drop-off within Mirissa.",
    ],
    facts: [
      { label: "Start time", value: "6:00 AM" },
      { label: "Duration", value: "Approx. 4.5 hours" },
      { label: "Pickup", value: "Free within Mirissa" },
      { label: "Price", value: "Contact us for pricing" },
    ],
    scheduleLine: "6:00 AM • 4.5 hours",
    highlights: [
      "Deep-sea fishing off the Mirissa coast",
      "An opportunity to catch tuna",
      "Turtle snorkeling opportunity during the trip",
      "Breakfast on board",
      "Free pickup and drop-off within Mirissa",
    ],
    included: [
      "Fishing equipment",
      "Breakfast",
      "Pancakes",
      "Biscuits",
      "Watermelon",
      "Drinking water",
      "Turtle snorkeling opportunity",
      "Free pickup and drop-off within Mirissa",
    ],
    cardInclusions: ["All fishing equipment", "Breakfast & free Mirissa pickup"],
    priceSummary: "Contact us for pricing",
    packages: [
      {
        id: "Deep Sea Fishing",
        name: "Deep Sea Fishing",
        description: "4.5-hour morning fishing trip.",
        tiers: [{ label: "Price", unit: "Contact us for pricing" }],
        note: "Message us on WhatsApp for current prices and availability.",
        featured: true,
      },
    ],
    heroVideo: cdn("/videos/fishing-rod.mp4"),
    image: {
      src: "/images/deep-sea-fishing-catch.jpg",
      alt: "Two smiling anglers on a boat holding a freshly caught fish over the open sea",
      caption: "Deep Sea Fishing",
    },
    gallery: [
      { src: "/images/fishing-boat.jpg", alt: "Fishing rods lined up on a boat at sea", caption: "Rods Ready" },
      { src: "/images/fishing-rod.jpg", alt: "Fishing rod and reel held over the open ocean", caption: "Offshore Fishing" },
      { src: "/images/ocean-sunset.jpg", alt: "Calm ocean at sunrise", caption: "6:00 AM Departure" },
      { src: "/images/boat-aerial.jpg", alt: "Small boat on deep blue water seen from above", caption: "Open Water" },
      { src: "/images/turtle.jpg", alt: "Sea turtle swimming in blue water", caption: "Turtle Snorkeling Stop" },
      { src: "/images/ocean-waves.jpg", alt: "Ocean wave rolling under clouds", caption: "Indian Ocean" },
    ],
    bookingPackages: [],
  },
];

export function getTour(slug: TourSlug): Tour {
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) throw new Error(`Unknown tour: ${slug}`);
  return tour;
}

export function isTourSlug(value: string | null | undefined): value is TourSlug {
  return tours.some((t) => t.slug === value);
}
