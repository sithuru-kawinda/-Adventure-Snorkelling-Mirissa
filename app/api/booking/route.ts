import { bookingConfig } from "@/config/booking";
import { siteConfig } from "@/config/site";
import { tours } from "@/data/tours";
import { emptyBooking, summarizeBooking, validateBooking, type BookingData, type BookingSummary } from "@/lib/booking";
import { contactLines, customerFooterHtml, emailLayout, escapeHtml, getMailer, isRateLimited, sriLankaNow } from "@/lib/mailer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Receives a booking request from the booking form and, through Gmail:
 *   1. e-mails it to the owner (bookingConfig.ownerEmail), with Reply-To = customer;
 *   2. e-mails the customer a "booking request received" confirmation, with Reply-To = owner.
 *
 * Responds 200 only after Gmail has accepted the owner e-mail. The customer e-mail is best-effort:
 * if it fails the booking still counts, and `customerEmailSent: false` tells the form.
 */
export async function POST(request: Request) {
  const mailer = getMailer();
  if (!mailer) {
    return Response.json(
      { error: "Online booking is not set up yet, so your request could not be sent. Please contact us on WhatsApp instead." },
      { status: 503 },
    );
  }

  // The route e-mails whatever address is typed in, so limit how often one client can use it.
  if (isRateLimited(request, "booking")) {
    return Response.json(
      { error: "Too many booking requests in a short time. Please wait a few minutes, or contact us on WhatsApp." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid booking request." }, { status: 400 });
  }

  // Accept only the known fields, as strings.
  const raw = (body ?? {}) as Record<string, unknown>;
  const data = Object.fromEntries(
    Object.keys(emptyBooking).map((key) => [key, typeof raw[key] === "string" ? raw[key] : ""]),
  ) as unknown as BookingData;

  const errors = validateBooking(data);
  // The server clock may be a day ahead of the visitor's, so accept "yesterday" here;
  // the form itself already blocks past dates in the visitor's own time zone.
  if (errors.date && data.date && data.date >= isoDaysAgo(1)) delete errors.date;
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please check the highlighted fields and try again.", fields: errors }, { status: 400 });
  }

  const summary = summarizeBooking(data, new Date());
  summary.submittedAt = sriLankaNow();
  const notice = tours.find((t) => t.slug === data.tour)?.notice;
  const { transporter, user } = mailer;

  // 1. Owner notification (required).
  try {
    await transporter.sendMail({
      from: { name: `${siteConfig.name} Bookings`, address: user },
      to: bookingConfig.ownerEmail,
      replyTo: { name: summary.name, address: summary.email },
      subject: `New booking request: ${summary.tour} on ${summary.date} (${summary.name})`,
      text: ownerText(summary),
      html: ownerHtml(summary),
    });
  } catch (err) {
    console.error("[booking] owner e-mail failed:", err);
    return Response.json(
      { error: "We couldn't send your booking request right now. Please try again or contact us on WhatsApp." },
      { status: 502 },
    );
  }

  // 2. Customer confirmation (best-effort).
  let customerEmailSent = true;
  try {
    await transporter.sendMail({
      from: { name: siteConfig.name, address: user },
      to: { name: summary.name, address: summary.email },
      replyTo: bookingConfig.ownerEmail,
      subject: `We've received your booking request: ${summary.tour} on ${summary.date}`,
      text: customerText(summary, notice),
      html: customerHtml(summary, notice),
    });
  } catch (err) {
    customerEmailSent = false;
    console.error("[booking] customer confirmation e-mail failed:", err);
  }

  return Response.json({ ok: true, customerEmailSent });
}

function isoDaysAgo(days: number): string {
  return new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
}

type Notice = (typeof tours)[number]["notice"];

function ownerRows(s: BookingSummary): [string, string][] {
  return [
    ["Name", s.name],
    ["Email", s.email],
    ["Phone / WhatsApp", s.phone],
    ["Tour", s.tour],
    ["Package", s.package],
    ["Guests", s.guests],
    ["Preferred date", s.date],
    ["Message", s.message],
    ["Submitted", s.submittedAt],
  ];
}

function customerRows(s: BookingSummary): [string, string][] {
  return [
    ["Tour", s.tour],
    ["Package", s.package],
    ["Guests", s.guests],
    ["Preferred date", s.date],
    ["Name", s.name],
    ["Phone", s.phone],
    ["Your message", s.message],
  ];
}

function ownerText(s: BookingSummary): string {
  return [
    `New booking request from the ${siteConfig.name} website.`,
    "",
    ...ownerRows(s).map(([label, value]) => `${label}: ${value}`),
    "",
    "Reply to this email to answer the customer directly. Please confirm availability with them.",
    "(The customer has been sent an automatic 'request received' email.)",
  ].join("\n");
}

function ownerHtml(s: BookingSummary): string {
  return emailLayout({
    eyebrow: "New booking request",
    title: `${s.tour} · ${s.date}`,
    rows: ownerRows(s),
    footer: `<p style="margin:0">Reply to this email to answer ${escapeHtml(s.name)} directly. Please confirm availability with the customer.</p>
      <p style="margin:8px 0 0;color:#8a9598">The customer has been sent an automatic “request received” email.</p>`,
  });
}

function customerText(s: BookingSummary, notice: Notice): string {
  return [
    `Hi ${s.name},`,
    "",
    `Thank you for choosing ${siteConfig.name}! We've received your booking request.`,
    "",
    "YOUR REQUEST",
    ...customerRows(s).map(([label, value]) => `${label}: ${value}`),
    "",
    "WHAT HAPPENS NEXT",
    "Your booking is not confirmed yet. Our local team will check availability for your date and contact you by email or WhatsApp to confirm.",
    ...(notice ? ["", `${notice.title}: ${notice.body[0]}`] : []),
    "",
    "Questions? Just reply to this email, or contact us:",
    ...contactLines(),
    "",
    "See you on the water,",
    siteConfig.name,
  ].join("\n");
}

function customerHtml(s: BookingSummary, notice: Notice): string {
  const whatsapp = buildWhatsAppUrl(`Hello ${siteConfig.name}, I just sent a booking request for ${s.tour} on ${s.date} (name: ${s.name}).`);
  return emailLayout({
    eyebrow: "Booking request received",
    title: `Thank you, ${s.name}!`,
    intro: `We've received your booking request for <strong>${escapeHtml(s.tour)}</strong>. Here are the details you sent us.`,
    rows: customerRows(s),
    footer: `
      <div style="background:#f8f6f1;border-left:3px solid #d4a64a;padding:12px 14px;margin:0 0 16px;color:#0b2a33">
        <strong>What happens next:</strong> your booking is <strong>not confirmed yet</strong>. Our local team will check
        availability for your date and contact you by email or WhatsApp to confirm.
      </div>
      ${
        notice
          ? `<p style="margin:0 0 16px"><strong style="color:#0b2a33">${escapeHtml(notice.title)}.</strong> ${escapeHtml(notice.body[0])}</p>`
          : ""
      }
      ${customerFooterHtml(whatsapp)}`,
  });
}
