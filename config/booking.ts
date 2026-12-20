/**
 * Booking configuration.
 *
 * - whatsappNumber: international format, digits only, no "+" or spaces
 *   (e.g. "94771234567" for +94 77 123 4567).
 * - ownerEmail: the inbox that receives booking requests.
 *
 * Booking e-mails are sent by the server route app/api/booking/route.ts through Gmail,
 * using GMAIL_USER and GMAIL_APP_PASSWORD from .env.local (see .env.example).
 * Never put the Gmail app password in this file: everything here is sent to the browser.
 */
export const bookingConfig = {
  whatsappNumber: "94715278310",
  ownerEmail: "adventuresnorkellingmirissa@gmail.com",
};

/** True while a value still holds its "YOUR_..." placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.trim() === "" || value.startsWith("YOUR_");
}
