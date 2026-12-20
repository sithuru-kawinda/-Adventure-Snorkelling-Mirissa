import type { Metadata } from "next";
import { Camera, Clock, HeartHandshake, LifeBuoy, Sailboat, ShieldCheck, Users, WavesHorizontal } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import HeroVideo from "@/components/HeroVideo";
import SafeImage from "@/components/SafeImage";
import SectionHeading from "@/components/SectionHeading";
import { featureIcons } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { whyChooseUs } from "@/data/content";
import { cdn } from "@/lib/videos";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${siteConfig.name}: local ocean adventures in Mirissa, Sri Lanka, including whale & dolphin snorkeling, turtle snorkeling, scuba diving and deep sea fishing.`,
};

const storyStats = [
  { icon: Clock, value: "6:30 AM", label: "Whale & dolphin start" },
  { icon: Users, value: "Max 4", label: "People per boat" },
  { icon: Camera, value: "GoPro", label: "Memories included" },
];

const safetyPoints = [
  { Icon: LifeBuoy, title: "Equipment Provided", text: "Life jackets, masks, fins or diving gear, depending on your tour." },
  { Icon: ShieldCheck, title: "Diving Assessment", text: "Scuba participation is subject to a safety assessment." },
  { Icon: HeartHandshake, title: "Honest Advice", text: "Clear information about sightings before you book." },
];

export default function AboutPage() {
  return (
    <>
      <HeroSection
        image="/images/about-hero.jpg"
        video={cdn("/videos/about-hero.mp4")}
        imageAlt="Three scuba divers swimming above a coral reef in sunlit blue water"
        badge="Mirissa, Southern Sri Lanka"
        BadgeIcon={WavesHorizontal}
        title="About Our Ocean Adventures"
        subtitle="Local ocean guides, honest wildlife advice and unforgettable days on the water in Mirissa."
      />

      {/* Our story */}
      <section className="bg-white py-section-sm md:py-section-lg" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 md:px-6 lg:grid-cols-12 lg:gap-16 lg:px-[21px]">
          <div className="reveal relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Offset gold frame behind the photo */}
            <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl md:translate-x-4 md:translate-y-4 border border-gold/60" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-deep shadow-2xl shadow-deep/25">
              <SafeImage
                src="/images/about-story-palms.jpg"
                alt="Palm trees silhouetted against a sunset over the ocean on Sri Lanka's southern coast"
                sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 100vw"
              />
            </div>
            <div className="absolute -bottom-7 left-6 flex items-center gap-3 rounded-xl bg-deep px-5 py-4 text-white shadow-xl ring-1 ring-white/10">
              <span className="flex size-11 items-center justify-center rounded-lg bg-gold/15 ring-1 ring-gold/30">
                <Sailboat className="size-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-title-md">Based in Mirissa</p>
                <p className="text-body-sm text-sea-soft">Southern Sri Lanka</p>
              </div>
            </div>
          </div>

          <div className="reveal flex flex-col gap-6 pt-4 lg:col-span-7 lg:pt-0">
            <SectionHeading
              eyebrow="Our Story"
              title="Rooted in Mirissa's Waters, Built Around Personal Care"
              align="left"
              id="story-heading"
            />
            <p className="text-pretty text-title-lg leading-relaxed text-ink">
              {siteConfig.name} is a local ocean adventure and water activity business in Mirissa, on the southern
              coast of Sri Lanka. We share the ocean we know: early-morning trips in search of whales and dolphins,
              shallow-water turtle snorkeling, introductory scuba dives and deep-sea fishing.
            </p>
            <p className="text-pretty border-l-2 border-gold pl-5 text-body-lg text-ink-muted">
              We keep our whale & dolphin boats small (a maximum of 4 people) so every guest gets a good view and
              personal attention. We are also upfront about nature: wildlife is wild, and we always tell you honestly
              what to expect.
            </p>
            <dl className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {storyStats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="group flex items-center gap-4 rounded-xl border border-surface-high bg-surface-low p-4 transition-colors duration-300 hover:border-deep hover:bg-deep sm:flex-col sm:items-start sm:gap-3 sm:p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-deep text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-on-gold">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col-reverse gap-1">
                    <dt className="text-label-sm uppercase tracking-wider text-ink-muted transition-colors duration-300 group-hover:text-white/70">
                      {label}
                    </dt>
                    <dd className="font-serif text-headline-sm leading-none text-deep tabular-nums transition-colors duration-300 group-hover:text-white">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-surface-low py-section-sm md:py-section-lg" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-[21px]">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <SectionHeading eyebrow="Why Choose Us" title="Crafted for Comfort, Safety & Real Ocean Memories" id="why-heading" />
            <p className="text-pretty text-body-lg text-ink-muted">
              Small boats, guides in the water and honest advice: everything we do is built around a relaxed, personal
              day on the ocean.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, i) => {
              const Icon = featureIcons[item.icon];
              return (
                <li
                  key={item.title}
                  className="reveal group relative flex gap-4 overflow-hidden rounded-xl border border-surface-high bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-deep hover:bg-deep hover:shadow-xl hover:shadow-deep/25"
                >
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-deep text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-on-gold">
                    <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-label-sm uppercase tracking-widest text-ink-muted/70 transition-colors duration-300 group-hover:text-gold" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-title-lg text-ink transition-colors duration-300 group-hover:text-white">{item.title}</h3>
                    <p className="text-body-md text-ink-muted transition-colors duration-300 group-hover:text-white/80">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Safety & wildlife */}
      <section className="bg-deep py-section-sm text-white md:py-section-lg" aria-labelledby="safety-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-12 lg:px-[21px]">
          <div className="reveal flex flex-col gap-6 lg:col-span-7">
            <SectionHeading eyebrow="Safety & Wildlife" title="Respectful, Honest Ocean Exploration" align="left" light id="safety-heading" />
            <p className="text-pretty text-body-lg text-white/80">
              Whales, dolphins and sea turtles are wild animals living in the open ocean. We aim to find them for you,
              but we never promise what nature cannot. Whale sightings are not guaranteed: the current estimated
              chance is approximately 90%, and environmental changes can move whales and their food to other areas.
            </p>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {safetyPoints.map(({ Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4 py-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold ring-1 ring-gold/25">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-title-md text-white">{title}</h3>
                    <p className="text-body-sm text-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal relative lg:col-span-5">
            <div className="relative h-80 overflow-hidden rounded-2xl bg-lagoon shadow-2xl shadow-black/30 lg:h-[30rem]">
              <SafeImage
                src="/videos/gallery/scuba-instructor.jpg"
                alt="Scuba diver giving the OK sign underwater with an instructor close behind"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <HeroVideo src={cdn("/videos/gallery/scuba-instructor.mp4")} />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" aria-hidden="true" />
              <p className="absolute right-4 bottom-4 left-4 flex items-center gap-2 text-label-md text-white">
                <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
                One instructor per person on every scuba dive
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
