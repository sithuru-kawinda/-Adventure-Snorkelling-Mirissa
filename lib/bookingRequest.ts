import type { BookingData } from "./booking";

export class BookingEmailError extends Error {}

/**
 * Sends the booking request to /api/booking, which e-mails it to the owner via Gmail and
 * sends the customer a "request received" e-mail. Resolves only when the server answers 200
 * (Gmail accepted the owner e-mail); otherwise throws a BookingEmailError with a message
 * that is safe to show to the visitor.
 */
export async function sendBookingRequest(data: BookingData): Promise<{ customerEmailSent: boolean }> {
  let response: Response;
  try {
    response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    throw new BookingEmailError(
      "We couldn't reach our booking service. Please check your internet connection and try again, or contact us on WhatsApp.",
    );
  }

  if (response.status !== 200) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new BookingEmailError(
      body?.error ?? `We couldn't send your booking request (error ${response.status}). Please try again or contact us on WhatsApp.`,
    );
  }

  const body = (await response.json().catch(() => null)) as { customerEmailSent?: boolean } | null;
  return { customerEmailSent: body?.customerEmailSent === true };
}
