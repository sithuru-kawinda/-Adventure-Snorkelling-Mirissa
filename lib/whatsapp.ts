import { bookingConfig, isPlaceholder } from "@/config/booking";
import { siteConfig } from "@/config/site";
import type { BookingSummary } from "./booking";

export const DEFAULT_WHATSAPP_MESSAGE = `Hello ${siteConfig.name}! I am interested in your ocean adventure tours. Could you please provide more information?`;

export function isWhatsAppConfigured(): boolean {
  return !isPlaceholder(bookingConfig.whatsappNumber);
}

/**
 * Builds a https://wa.me link with a pre-filled message. WhatsApp opens with
 * the text ready; the visitor must press Send themselves.
 */
export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const number = isWhatsAppConfigured()
    ? bookingConfig.whatsappNumber.replace(/\D/g, "")
    : "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function tourEnquiryMessage(tourName: string): string {
  return `Hello ${siteConfig.name}! I would like to book the ${tourName} tour. Could you please share availability and details?`;
}

/** WhatsApp message containing exactly the booking details that were e-mailed. */
export function bookingWhatsAppMessage(s: BookingSummary): string {
  return [
    `Hello ${siteConfig.name}! I have just sent a booking request through your website:`,
    "",
    `Name: ${s.name}`,
    `Email: ${s.email}`,
    `Phone: ${s.phone}`,
    `Tour: ${s.tour}`,
    `Package: ${s.package}`,
    `Number of guests: ${s.guests}`,
    `Preferred date: ${s.date}`,
    `Message: ${s.message}`,
    `Submitted: ${s.submittedAt}`,
    "",
    "Could you please confirm availability? Thank you!",
  ].join("\n");
}
