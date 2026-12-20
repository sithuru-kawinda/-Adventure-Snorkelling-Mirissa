import Link from "next/link";
import { GiDolphin } from "react-icons/gi";
import { ArrowRight, Camera, Clock, Eye, Images, ShieldCheck, Tag, Users, Video, WavesHorizontal } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SafeImage from "@/components/SafeImage";
import SectionHeading from "@/components/SectionHeading";
import TypedText from "@/components/TypedText";
import TourCard from "@/components/TourCard";
import TourGallery from "@/components/TourGallery";
import { btn, Eyebrow, featureIcons } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { galleryItems, homeGallery, whyChooseUs } from "@/data/content";
import { tours } from "@/data/tours";
import { cdn } from "@/lib/videos";

// Photos for the slow-scrolling strip: stills only (no video posters), first eight
const marqueePhotos = galleryItems.filter((item) => !item.video).slice(0, 8);

const tourHighlights = [
  { icon: Clock, value: "6:30 AM", label: "Whale & dolphin departures" },
  { icon: Users, value: "Max 4", label: "People per whale-watching boat" },
  { icon: Eye, value: "90%", label: "Current whale sighting chance" },
  { icon: Tag, value: "$10", label: "Turtle snorkeling per person" },
  { icon: Video, value: "GoPro", label: "Recording on snorkel & dive tours" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection
        image="/images/home-hero.jpg"
        video={cdn("/videos/home-hero.mp4")}
        imageAlt="Green sea turtle swimming over a sandy reef in clear blue water"
        badge="Mirissa, Sri Lanka"
        overline={siteConfig.name}
        title={
          <>
            <span className="block">Explore the</span>
            <span className="text-gold">
              <TypedText texts={["Magic of the Ocean", "Deep Blue", "Underwater Wonders"]} />
            </span>
          </>
        }
        subtitle="Discover unforgettable ocean adventures in Mirissa, Sri Lanka. Experience snorkeling, whale watching, scuba diving and deep-sea fishing with us."
        align="center"
        size="lg"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Link href="/tours" className={`${btn.primaryHero} ${btn.sizeLg} border-2 border-white`}>
            Explore Our Tours
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link href="/tours#packages" className={`${btn.glassGreen} ${btn.sizeLg} border-2 border-white`}>
            Book Your Adventure
          </Link>
        </div>
        <dl className="mt-8 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/20 bg-white/15 shadow-xl shadow-black/20 backdrop-blur-md sm:grid-cols-4">
          {[
            ["6:30 AM", "Whale & dolphin trips"],
            ["Max 4", "Guests per whale boat"],
            ["$10", "Turtle snorkeling"],
            ["GoPro", "Included on snorkel & dive"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col items-center justify-center gap-1 bg-deep/55 px-3 py-4 text-center sm:py-5">
              <dd className="order-1 font-serif text-headline-sm leading-none text-gold lining-nums tabular-nums sm:text-headline-md">{value}</dd>
              <dt className="order-2 text-label-sm uppercase tracking-wider text-white/75">{label}</dt>
            </div>
          ))}
        </dl>
      </HeroSection>

      {/* 1. Welcome / About */}
      <section className="overflow-hidden bg-white py-10 md:py-14" aria-labelledby="welcome-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 md:px-6 lg:grid-cols-12 lg:gap-12 lg:px-[21px]">
          {/* Photo with an offset frame and a floating info card */}
          <div className="reveal relative flex flex-col lg:order-2 lg:col-span-6">
            <div className="absolute -top-4 -right-4 hidden h-full w-full rounded-xl border border-gold/70 sm:block" aria-hidden="true" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-deep shadow-xl lg:aspect-auto lg:min-h-0 lg:flex-1">
              <SafeImage
                src="/images/whale-snorkel.jpg"
                alt="A snorkeler swimming above two huge whales in deep blue water"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="relative flex items-center justify-between gap-4 rounded-b-xl bg-deep px-5 py-3.5 text-white shadow-xl">
              <div>
                <p className="font-serif text-headline-sm">Whale &amp; Dolphin Snorkeling</p>
                <p className="mt-1 text-body-sm text-white/70">Daily departures at 6:30 AM</p>
              </div>
              <GiDolphin className="size-8 shrink-0 text-gold" aria-hidden="true" />
            </div>
          </div>

          <div className="reveal flex flex-col justify-center gap-4 lg:order-1 lg:col-span-6">
            <SectionHeading
              eyebrow="Welcome"
              title="Your Ultimate Ocean Adventure in Mirissa"
              align="left"
              id="welcome-heading"
            />
            <p className="max-w-prose text-pretty text-body-md text-ink-muted">
              {siteConfig.name} takes travelers out into the warm waters off southern Sri Lanka. Look for whales and
              dolphins at sunrise, snorkel with sea turtles, try scuba diving with your own instructor, or head
              offshore for a morning of deep-sea fishing.
            </p>
            <ul className="grid gap-2">
              {[
                { Icon: WavesHorizontal, title: "Wildlife Experiences", text: "Whales, dolphins and sea turtles in their natural environment." },
                { Icon: ShieldCheck, title: "Guided & Equipped", text: "Guides, instructors and the gear you need are included." },
                { Icon: Camera, title: "GoPro Memories", text: "GoPro recording on our snorkeling and diving tours." },
              ].map(({ Icon, title, text }) => (
                <li key={title} className="group flex cursor-default items-center gap-3 rounded-lg border border-surface-high bg-surface-low px-3 py-2.5 transition-colors duration-300 hover:border-deep hover:bg-deep">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-deep text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-on-gold">
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-title-md text-ink transition-colors duration-300 group-hover:text-gold">{title}</h3>
                    <p className="text-body-sm text-ink-muted transition-colors duration-300 group-hover:text-white/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href="/about" className={`${btn.dark} ${btn.sizeMd}`}>
                More About Us
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href="/tours#packages" className={`${btn.outlineGold} ${btn.sizeMd}`}>
                Book a Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Tour Packages */}
      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="packages-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading
            eyebrow="Our Packages"
            title="Choose Your Ocean Adventure"
            description="Transparent prices, equipment included, and Join Group or Private Boat options for whale & dolphin snorkeling."
            id="packages-heading"
          />
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((tour) => (
              <div key={tour.slug} className="reveal">
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-body-sm text-ink-muted">
            Private boat: special discounts available for more people. Contact us for a quote. Deep sea fishing
            prices are available on request.
          </p>
        </div>
      </section>

      {/* 3. Our Ocean Adventures */}
      <section className="bg-deep py-section-sm text-white md:py-section-lg" aria-labelledby="adventures-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading
            eyebrow="Our Ocean Adventures"
            title="Four Ways to Experience Mirissa's Ocean"
            description="From a one-hour turtle snorkel to a morning at sea looking for whales: pick the adventure that suits you."
            light
            id="adventures-heading"
          />
        </div>
        {/* Slow right-to-left marquee: the list is rendered twice and slides by exactly half its width, so it loops seamlessly */}
        <div className="scrollbar-none mx-auto mt-14 max-w-7xl overflow-hidden px-4 motion-reduce:snap-x motion-reduce:snap-mandatory motion-reduce:overflow-x-auto md:px-6 lg:px-[21px]">
          <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[0, 1].flatMap((copy) =>
              marqueePhotos.map((photo) => (
                <li key={`${copy}-${photo.src}`} className="mr-5 w-[17rem] shrink-0 snap-start sm:w-[18rem] lg:w-[18.25rem]" aria-hidden={copy === 1 ? true : undefined}>
                  <figure className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-navy">
                    <SafeImage
                      src={photo.src}
                      alt={copy === 1 ? "" : photo.alt}
                      sizes="300px"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" aria-hidden="true" />
                    <figcaption className="absolute inset-x-0 bottom-0 border-l-2 border-gold p-5 pl-4 text-title-md text-white">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </li>
              )),
            )}
          </ul>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeading eyebrow="Why Choose Us" title="Small Boats, Honest Advice, Real Ocean Memories" id="why-heading" />
            <Link href="/tours#packages" className={`${btn.dark} ${btn.sizeLg}`}>
              Book Your Tour
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, i) => {
              const Icon = featureIcons[item.icon];
              return (
                <li
                  key={item.title}
                  className="reveal group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-surface-high bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-deep hover:bg-deep hover:shadow-xl"
                >
                  <span className="absolute top-5 right-5 font-serif text-headline-md text-surface-high transition-colors duration-300 group-hover:text-white/15" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex size-12 items-center justify-center rounded-lg bg-deep text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-on-gold">
                    <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="text-headline-sm text-ink transition-colors duration-300 group-hover:text-gold">{item.title}</h3>
                  <p className="text-body-md text-ink-muted transition-colors duration-300 group-hover:text-white/80">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. Tour Highlights */}
      <section className="bg-deep py-section-sm text-white md:py-section-lg" aria-labelledby="highlights-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <SectionHeading eyebrow="Tour Highlights" title="At a Glance" light id="highlights-heading" />
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-12 lg:grid-cols-5">
            {tourHighlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-3 py-5 text-center last:col-span-2 sm:gap-5 sm:p-6 lg:last:col-span-1 transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.07]"
                >
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-gold/70" aria-hidden="true" />
                  <span className="flex size-9 items-center justify-center rounded-lg bg-gold/10 text-gold ring-1 ring-gold/25 sm:size-10">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col-reverse gap-1.5">
                    <dt className="text-body-sm leading-snug text-white/70">{h.label}</dt>
                    <dd className="font-serif text-headline-md leading-none text-white lining-nums tabular-nums sm:text-headline-lg">{h.value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 6. Gallery */}
      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <Eyebrow>Our Gallery</Eyebrow>
              <h2 id="gallery-heading" className="text-headline-mobile text-ink md:text-headline-lg">
                Dive into the Beauty
              </h2>
            </div>
            <Link href="/gallery" className={`${btn.outline} ${btn.sizeMd} self-start sm:self-auto`}>
              View Full Gallery
              <Images className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <TourGallery images={homeGallery} layout="strip" />
        </div>
      </section>
    </>
  );
}
