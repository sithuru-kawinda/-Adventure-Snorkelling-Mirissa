# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Marketing and booking website for **Sri Lanka Whale Tour Mirissa**, an ocean-tour business in Mirissa, Sri Lanka. The visual design comes from five HTML mockups the owner supplied (homepage, about, tour packages, gallery, contact): sticky navbar and section structure. The look has since been redesigned (see Styling).

**Mostly static.** Pages prerender as static content. The only server code is two owner-approved route handlers that e-mail via Gmail (nodemailer): `POST /api/booking` (booking form) and `POST /api/contact` (general Contact-page form). Both share `lib/mailer.ts` (`getMailer`, per-IP `isRateLimited`, branded `emailLayout`), send the owner e-mail first (required for a 200) and then a best-effort copy to the visitor (`customerEmailSent`). Don't add other API routes, server actions, a database or a custom server without asking. WhatsApp is reached with `wa.me` links.

## Commands

- `npm run dev`: dev server on http://localhost:3000 (Turbopack)
- `npm run build` / `npm start`: production build / serve (every page prerenders as static; `/api/booking` and `/api/contact` are dynamic)
- `npm run lint`: ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)
- Type-check: `npx tsc --noEmit`

No test framework is set up. Requires a stable Node LTS: Node pre-releases (v27 alpha) break Next's request handling with `rawHeaders.hasOwnProperty is not a function`.

## Architecture

- **Content is data-driven.** `data/tours.ts` is the single source of truth for each tour (copy, facts, inclusions, `packages`/price tiers, notices, images, `bookingPackages`). `data/content.ts` holds gallery items, FAQs (with `faqTopics`) and "why choose us". Pages render from these. The four `app/tours/*/page.tsx` files are thin wrappers around `components/TourDetail.tsx`.
- **Business accuracy rules.** Prices, guarantees and claims must match the owner's brief. Never invent prices or discounts. Deep sea fishing has no price ("Contact for pricing"). Whale sightings must be labelled *not guaranteed* (≈90%). The turtle "100% guarantee" is presented as the business's own promise. Scuba must say participation is subject to a safety assessment.
- **Config.** `config/booking.ts` holds the WhatsApp number and owner (recipient) email; it is bundled into the browser, so no secrets there. `isPlaceholder()` detects unset `YOUR_...` values. `config/site.ts` holds the business name, address (`addressMapsUrl`), nav and display formatters. Gmail credentials (`GMAIL_USER`, `GMAIL_APP_PASSWORD`) live only in `.env.local` (git-ignored; template in `.env.example`).
- **Booking flow.** `components/BookingForm.tsx` (client) → `lib/booking.ts` (types, `validateBooking`, `summarizeBooking`) → `lib/bookingRequest.ts` (`sendBookingRequest` POSTs the raw `BookingData` and throws `BookingEmailError` unless the server returns 200) → `app/api/booking/route.ts` (re-validates with `validateBooking`, sends via Gmail with Reply-To = customer, returns 503 if env vars are missing, 502 if Gmail fails). `BookingSuccess` appears only after a confirmed send and offers a WhatsApp message built by `lib/whatsapp.ts` from the client-side `BookingSummary`. Never show success without a 200 from the route.
- **Contact form.** `components/ContactForm.tsx` → `lib/contact.ts` (`validateContact`, `contactTopics`) → `app/api/contact/route.ts`. It is a general enquiry form with no tour/package fields; bookings go through Packages → `/booking`. Both forms build fields from `components/FormFields.tsx`.
- **Booking pre-selection.** Links use `/booking?tour=<slug>&package=<name>`. `components/BookingFormFromQuery.tsx` reads them with `useSearchParams`, so it must stay inside `<Suspense>` (Cache Components; its `BookingLayout` export is the fallback). With a tour it renders the form (tour locked, not editable) beside `PackageDetailsPanel`; without one, the page's general sidebar. Site-wide "Book" CTAs point to `/tours#packages`, not `/booking`.

## Next.js 16 / Cache Components gotchas

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Don't call `new Date()`/`Date.now()` during render in components that prerender (it fails the build). `BookingForm` gets "today" through `useSyncExternalStore` with an `undefined` server snapshot, and the footer deliberately omits a year.
- `next/image`: `priority` is deprecated, so use `preload`. All photos are local in `public/images/` and rendered through `components/SafeImage.tsx` (fill mode + gradient fallback on error); its parent must be positioned and sized.
- Typed route helpers such as `LayoutProps<"/">` are global (no import).
- Videos (Mixkit Stock Video Free License, 720p) are hosted on Cloudinary, not in the repo: `data/videoUrls.json` maps the original path (e.g. `/videos/home-hero.mp4`) to its URL, and code always wraps paths with `cdn()` from `lib/videos.ts`. Add new ones with `node --env-file=.env.local scripts/upload-videos.mjs` (needs `CLOUDINARY_*` in `.env.local`). Hero videos are passed to `HeroSection` as `video` (tour pages: `heroVideo` in `data/tours.ts`). `components/HeroVideo.tsx` renders client-only, keeps the photo as poster/fallback, and skips loading under reduced motion or Data Saver.
- Gallery items may carry `video` (clips via `cdn()`, poster images in `public/videos/gallery/`, `src` = poster). `TourGallery` plays tile previews muted only while on screen and plays the clip with controls in the lightbox. `homeGallery` picks items by caption, so reordering `galleryItems` is safe.

## Styling

Tailwind CSS v4 via the `@tailwindcss/turbopack` loader rule in `next.config.ts` (no postcss/tailwind config files). The design is "Deep Lagoon": clean and premium, with warm ivory surfaces, Fraunces (serif, applied to all `h1`–`h4`) plus Manrope, small radii, quiet shadows, and no waves or bubbles. All design tokens are in the `@theme` block of `app/globals.css`: colors (`deep`, `lagoon`, `sea`, `sea-soft`, `gold`/`on-gold` for the CTA, `ink`, `surface-*`), the type scale (`text-display-lg`, `text-headline-*`, `text-title-*`, `text-body-*`, `text-label-*`), radii, shadows, `py-section-sm/lg`, and the animations. Shared button class strings (`btn`), icons, checklists and `Eyebrow` are in `components/ui.tsx`. Only Fraunces and Manrope are loaded. Because every `h1`–`h4` is Fraunces, a heading styled as a small uppercase label (`text-label-*`) must add `font-sans`. Serif text uses lining figures (`"lnum"` in `globals.css`). The site-wide closing CTA lives in the footer, so pages don't add their own end-of-page booking banner. `scrollbar-none` hides scrollbars on swipeable strips. Scroll fade-ins use the CSS-only `.reveal` class (scroll-driven animations, disabled under `prefers-reduced-motion`). Icons come from `lucide-react` v1 (some names differ from older versions, e.g. `CircleCheck`, `LoaderCircle`, `WavesHorizontal`). Brand icons come from `react-icons/fa`. The homepage hero headline cycles through phrases with the client component `components/TypedText.tsx`. Imports use the `@/` alias (repo root), e.g. `@/components/TypedText`.
