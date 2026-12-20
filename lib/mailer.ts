import nodemailer, { type Transporter } from "nodemailer";
import { bookingConfig, isPlaceholder } from "@/config/booking";
import { displayWhatsAppNumber, siteConfig } from "@/config/site";

/**
 * Shared Gmail helpers for the /api/booking and /api/contact route handlers. Server-only:
 * never import this from a client component. Credentials come from GMAIL_USER and
 * GMAIL_APP_PASSWORD (.env.local) and never leave the server.
 */

/** Gmail transporter plus the sending address, or null while .env.local / ownerEmail are not set up. */
export function getMailer(): { transporter: Transporter; user: string } | null {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass || isPlaceholder(bookingConfig.ownerEmail)) return null;
  return { transporter: nodemailer.createTransport({ service: "gmail", auth: { user, pass } }), user };
}

/* ---------- rate limiting (per server instance; enough to stop casual abuse) ---------- */

const WINDOW_MS = 10 * 60_000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

/** True when this client has sent more than 5 requests to `scope` in the last 10 minutes. */
export function isRateLimited(request: Request, scope: string): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_REQUESTS;
}

/* ---------- e-mail content ---------- */

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Current time in Sri Lanka, e.g. "Sunday, 20 December 2026 at 09:15 (Sri Lanka time)". */
export function sriLankaNow(): string {
  return new Date().toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Colombo" }) + " (Sri Lanka time)";
}

/** Business contact lines for the bottom of customer e-mails. */
export function contactLines(): string[] {
  const phone = displayWhatsAppNumber();
  return [...(phone ? [`WhatsApp: ${phone}`] : []), `Email: ${bookingConfig.ownerEmail}`, `Address: ${siteConfig.address}`];
}

/** Branded HTML e-mail: navy header, a label/value table, then a free-form footer (already-escaped HTML). */
export function emailLayout({
  eyebrow,
  title,
  intro,
  rows,
  footer,
}: {
  eyebrow: string;
  title: string;
  /** Already-escaped HTML. */
  intro?: string;
  rows: [string, string][];
  /** Already-escaped HTML. */
  footer: string;
}): string {
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #ece7dc;color:#4f5e62;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td>` +
        `<td style="padding:10px 14px;border-bottom:1px solid #ece7dc;color:#0b2a33;font-size:15px;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f8f6f1;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
  <div style="background:#0b2a33;color:#ffffff;padding:20px 24px;border-radius:10px 10px 0 0">
    <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#d4a64a">${escapeHtml(eyebrow)}</div>
    <div style="font-size:20px;margin-top:6px">${escapeHtml(title)}</div>
    <div style="font-size:12px;margin-top:4px;color:#d4a64a">${escapeHtml(siteConfig.name)}</div>
  </div>
  ${intro ? `<div style="background:#ffffff;padding:18px 24px 6px;color:#4f5e62;font-size:15px">${intro}</div>` : ""}
  <table style="width:100%;border-collapse:collapse;background:#ffffff">${tableRows}</table>
  <div style="background:#ffffff;padding:18px 24px 22px;border-radius:0 0 10px 10px;color:#4f5e62;font-size:14px;line-height:1.55">
    ${footer}
  </div>
</div></body></html>`;
}

/** Green "Chat on WhatsApp" button + business contact lines, for customer e-mails. */
export function customerFooterHtml(whatsappUrl: string): string {
  return `<p style="margin:0 0 14px">Questions? Just reply to this email, or message us on WhatsApp:</p>
      <a href="${escapeHtml(whatsappUrl)}" style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 18px;border-radius:4px">Chat on WhatsApp</a>
      <p style="margin:18px 0 0;color:#8a9598;font-size:12px;line-height:1.6">${contactLines().map(escapeHtml).join("<br>")}</p>`;
}
