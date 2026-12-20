import { tours, type TourSlug } from "@/data/tours";

export interface BookingData {
  fullName: string;
  email: string;
  phone: string;
  tour: TourSlug | "";
  guests: string;
  date: string;
  package: string;
  message: string;
}

export type BookingErrors = Partial<Record<keyof BookingData, string>>;

export const emptyBooking: BookingData = {
  fullName: "",
  email: "",
  phone: "",
  tour: "",
  guests: "",
  date: "",
  package: "",
  message: "",
};

export const MAX_GUESTS = 50;
export const MAX_MESSAGE = 1000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function todayISO(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function packagesFor(tour: BookingData["tour"]): string[] {
  if (!tour) return [];
  return tours.find((t) => t.slug === tour)?.bookingPackages ?? [];
}

export function tourName(tour: BookingData["tour"]): string {
  return tours.find((t) => t.slug === tour)?.name ?? "";
}

export function validateBooking(data: BookingData): BookingErrors {
  const errors: BookingErrors = {};
  const name = data.fullName.trim();
  if (name.length < 2) errors.fullName = "Please enter your full name.";
  else if (name.length > 100) errors.fullName = "Name must be under 100 characters.";

  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email.trim()))
    errors.email = "Please enter a valid email address (e.g. you@example.com).";

  if (!data.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(data.phone.trim()) || data.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number, including country code.";

  if (!data.tour) errors.tour = "Please select a tour.";

  const guests = Number(data.guests);
  if (!data.guests.trim()) errors.guests = "Please enter the number of guests.";
  else if (!Number.isInteger(guests) || guests < 1)
    errors.guests = "Number of guests must be a whole number of at least 1.";
  else if (guests > MAX_GUESTS)
    errors.guests = `For groups larger than ${MAX_GUESTS}, please contact us directly.`;

  if (!data.date) errors.date = "Please choose your preferred date.";
  else if (data.date < todayISO()) errors.date = "Please choose today or a future date.";

  if (packagesFor(data.tour).length > 0 && !data.package)
    errors.package = "Please choose Join Group or Private Boat.";

  if (data.message.length > MAX_MESSAGE)
    errors.message = `Message must be under ${MAX_MESSAGE} characters.`;

  return errors;
}

/** Formats a YYYY-MM-DD date as e.g. "Monday, 15 December 2026". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Human-readable summary shared by the e-mail and the WhatsApp message. */
export interface BookingSummary {
  name: string;
  email: string;
  phone: string;
  tour: string;
  guests: string;
  date: string;
  package: string;
  message: string;
  submittedAt: string;
}

export function summarizeBooking(data: BookingData, submittedAt: Date): BookingSummary {
  return {
    name: data.fullName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    tour: tourName(data.tour),
    guests: data.guests.trim(),
    date: formatDate(data.date),
    package: packagesFor(data.tour).length > 0 ? data.package : "Not applicable",
    message: data.message.trim() || "None",
    submittedAt: submittedAt.toLocaleString("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
    }),
  };
}
