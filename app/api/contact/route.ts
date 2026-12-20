import { bookingConfig } from "@/config/booking";
import { siteConfig } from "@/config/site";
import { emptyContact, validateContact, type ContactData } from "@/lib/contact";
import { contactLines, customerFooterHtml, emailLayout, escapeHtml, getMailer, isRateLimited, sriLankaNow } from "@/lib/mailer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Receives a general message from the Contact page form and, through Gmail:
 *   1. e-mails it to the owner (bookingConfig.ownerEmail), with Reply-To = visitor;
 *   2. e-mails the visitor a short "message received" note, with Reply-To = owner (best-effort).
 * Responds 200 only after Gmail has accepted the owner e-mail.
 */
export async function POST(request: Request) {
  const mailer = getMailer();
  if (!mailer) {
    return Response.json(
      { error: "Our contact form is not set up yet, so your message could not be sent. Please contact us on WhatsApp instead." },
      { status: 503 },
    );
  }

  if (isRateLimited(request, "contact")) {
    return Response.json(
      { error: "Too many messages in a short time. Please wait a few minutes, or contact us on WhatsApp." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid message." }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const data = Object.fromEntries(
    Object.keys(emptyContact).map((key) => [key, typeof raw[key] === "string" ? (raw[key] as string).trim() : ""]),
  ) as unknown as ContactData;

  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please check the highlighted fields and try again.", fields: errors }, { status: 400 });
  }

  const sentAt = sriLankaNow();
  const phone = data.phone || "Not provided";
  const { transporter, user } = mailer;

  // 1. Owner notification (required).
  try {
    await transporter.sendMail({
      from: { name: `${siteConfig.name} Website`, address: user },
      to: bookingConfig.ownerEmail,
      replyTo: { name: data.name, address: data.email },
      subject: `New message: ${data.topic} (${data.name})`,
      text: [
        `New message from the ${siteConfig.name} contact form.`,
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${phone}`,
        `Topic: ${data.topic}`,
        `Sent: ${sentAt}`,
        "",
        data.message,
        "",
        "Reply to this email to answer directly.",
      ].join("\n"),
      html: emailLayout({
        eyebrow: "New website message",
        title: data.topic,
        rows: [
          ["Name", data.name],
          ["Email", data.email],
          ["Phone / WhatsApp", phone],
          ["Topic", data.topic],
          ["Message", data.message],
          ["Sent", sentAt],
        ],
        footer: `<p style="margin:0">Reply to this email to answer ${escapeHtml(data.name)} directly.</p>`,
      }),
    });
  } catch (err) {
    console.error("[contact] owner e-mail failed:", err);
    return Response.json(
      { error: "We couldn't send your message right now. Please try again or contact us on WhatsApp." },
      { status: 502 },
    );
  }

  // 2. Visitor auto-reply (best-effort).
  let customerEmailSent = true;
  try {
    const whatsapp = buildWhatsAppUrl(`Hello ${siteConfig.name}, I just sent you a message through your website (name: ${data.name}).`);
    await transporter.sendMail({
      from: { name: siteConfig.name, address: user },
      to: { name: data.name, address: data.email },
      replyTo: bookingConfig.ownerEmail,
      subject: `We've received your message: ${siteConfig.name}`,
      text: [
        `Hi ${data.name},`,
        "",
        `Thank you for contacting ${siteConfig.name}. We've received your message and our local team will get back to you soon.`,
        "",
        `Topic: ${data.topic}`,
        `Your message: ${data.message}`,
        "",
        "Need a faster answer? Message us on WhatsApp, or simply reply to this email:",
        ...contactLines(),
        "",
        siteConfig.name,
      ].join("\n"),
      html: emailLayout({
        eyebrow: "Message received",
        title: `Thank you, ${data.name}!`,
        intro: "We've received your message and our local team will get back to you soon. Here's a copy for your records.",
        rows: [
          ["Topic", data.topic],
          ["Your message", data.message],
        ],
        footer: customerFooterHtml(whatsapp),
      }),
    });
  } catch (err) {
    customerEmailSent = false;
    console.error("[contact] visitor auto-reply failed:", err);
  }

  return Response.json({ ok: true, customerEmailSent });
}
