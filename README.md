# Adventure Snorkelling Mirissa website

A Next.js site for an ocean adventure business in Mirissa, Sri Lanka. Pages are prerendered static content; the only server code is one API route (`app/api/booking/route.ts`) that e-mails booking requests to the owner through Gmail. Every page has WhatsApp links.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
```

You need a stable Node.js LTS release. Pre-release builds (for example v27 alpha) break Next.js request handling.

## Booking setup

Business contact details live in **`config/booking.ts`**:

```ts
export const bookingConfig = {
  whatsappNumber: "94715278310",
  ownerEmail: "adventuresnorkellingmirissa@gmail.com",
};
```

### 1. WhatsApp

Set `whatsappNumber` to the business number in international format, **digits only**: no `+`, spaces or leading zero. For example, `+94 77 123 4567` becomes `"94771234567"`.

That number is used by the floating WhatsApp button, every "WhatsApp Us" or "Book on WhatsApp" button, and the post-booking "Send Details on WhatsApp" button. Messages open pre-filled in WhatsApp, and the visitor has to press **Send** themselves.

### 2. Booking e-mails (Gmail)

The booking form posts to `/api/booking`, which validates the request again and sends it with Gmail to `ownerEmail`. The customer's address is set as **Reply-To**, so you can answer by pressing Reply.

1. Turn on 2-Step Verification for the Gmail account that will send the e-mails.
2. Create an **App password**: Google Account → Security → App passwords.
3. Copy `.env.example` to `.env.local` and fill in `GMAIL_USER` and `GMAIL_APP_PASSWORD`. `.env.local` is git-ignored; **never** commit it or put the password in `config/` (that code is sent to the browser).
4. On your host (e.g. Vercel), add the same two variables under the project's environment variables.

If the variables are missing, the form shows an honest "not set up yet" error instead of pretending to send, and it only shows the success screen after Gmail has accepted the message.

### 3. Deploying

The site needs a host that runs Next.js server code for `/api/booking` (e.g. Vercel); a purely static export will not send bookings. When you deploy, also set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) so social-share previews use the right domain.

## Where things live

| What | Where |
| --- | --- |
| Tour copy, prices, inclusions, images | `data/tours.ts` |
| Gallery, FAQ, "why choose us" | `data/content.ts` |
| Business name, address, navigation | `config/site.ts` |
| Booking form, validation, sending, WhatsApp | `components/BookingForm.tsx`, `lib/booking.ts`, `lib/bookingRequest.ts`, `app/api/booking/route.ts`, `lib/whatsapp.ts` |
| Theme colors, type scale, animations | `app/globals.css` |
| Photos | `public/images/` (Unsplash photos, free to use under the Unsplash License) |
