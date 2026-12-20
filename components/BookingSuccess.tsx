"use client";

import { useEffect, useRef } from "react";
import { CircleCheck, MailCheck, RotateCcw } from "lucide-react";
import type { BookingSummary } from "@/lib/booking";
import { bookingWhatsAppMessage } from "@/lib/whatsapp";
import WhatsAppButton from "./WhatsAppButton";

interface BookingSuccessProps {
  summary: BookingSummary;
  /** Whether the "request received" e-mail reached Gmail for the customer's address. */
  confirmationSent: boolean;
  onReset: () => void;
}

/** Shown only after /api/booking has confirmed the request was e-mailed. */
export default function BookingSuccess({ summary, confirmationSent, onReset }: BookingSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const rows: [string, string][] = [
    ["Tour", summary.tour],
    ["Package", summary.package],
    ["Guests", summary.guests],
    ["Preferred date", summary.date],
    ["Name", summary.name],
    ["Email", summary.email],
    ["Phone", summary.phone],
  ];

  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-5">
      <div className="flex items-start gap-3 rounded-xl border border-sea/40 bg-sea-soft p-4 text-deep">
        <CircleCheck className="mt-0.5 size-7 shrink-0 text-lagoon" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h3 ref={headingRef} tabIndex={-1} className="text-headline-sm focus:outline-none">
            Booking request successfully submitted!
          </h3>
          <p className="text-body-md">
            Your booking request has been sent successfully! Contact us through WhatsApp if you need any assistance.
          </p>
        </div>
      </div>

      {confirmationSent ? (
        <p className="flex items-start gap-3 rounded-xl border border-surface-high bg-white px-4 py-3 text-body-md text-ink">
          <MailCheck className="mt-0.5 size-5 shrink-0 text-lagoon" aria-hidden="true" />
          <span>
            We&apos;ve emailed a copy of your request to <span className="break-all font-semibold">{summary.email}</span>.
            If you can&apos;t see it, please check your spam folder.
          </span>
        </p>
      ) : (
        <p className="flex items-start gap-3 rounded-xl border border-surface-high bg-white px-4 py-3 text-body-md text-ink-muted">
          <MailCheck className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden="true" />
          <span>
            We received your request, but couldn&apos;t send a copy to {summary.email}. Please check the address, or
            message us on WhatsApp.
          </span>
        </p>
      )}

      <p className="rounded-xl border border-gold/60 bg-gold/15 px-4 py-3 text-body-md text-ink">
        <strong>Please note:</strong> your booking is <strong>not confirmed yet</strong>. Our team will contact you at{" "}
        <span className="break-all font-semibold">{summary.email}</span> or {summary.phone} to confirm availability.
      </p>

      <dl className="grid gap-x-6 gap-y-2 rounded-xl border border-surface-high bg-surface-low p-4 text-body-md sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-col">
            <dt className="text-label-sm uppercase tracking-wider text-ink-muted">{label}</dt>
            <dd className="break-words text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton
          message={bookingWhatsAppMessage(summary)}
          label="Send Details on WhatsApp"
          size="lg"
        />
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-outline-soft uppercase px-6 py-3.5 text-label-lg text-ink transition-colors hover:bg-sea-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Make Another Request
        </button>
      </div>
      <p className="text-body-sm text-ink-muted">
        The WhatsApp button opens a message with your booking details already filled in. Nothing is sent until you
        press Send in WhatsApp.
      </p>
    </div>
  );
}
