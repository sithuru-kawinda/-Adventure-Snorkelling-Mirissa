"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  ArrowLeftRight,
  Calendar,
  CircleAlert,
  LoaderCircle,
  Lock,
  Mail,
  Phone,
  Send,
  UserRound,
  Users,
} from "lucide-react";
import { tours, type TourSlug } from "@/data/tours";
import {
  emptyBooking,
  MAX_GUESTS,
  MAX_MESSAGE,
  packagesFor,
  summarizeBooking,
  todayISO,
  validateBooking,
  type BookingData,
  type BookingErrors,
  type BookingSummary,
} from "@/lib/booking";
import { BookingEmailError, sendBookingRequest } from "@/lib/bookingRequest";
import BookingSuccess from "./BookingSuccess";
import { TourIcon } from "./ui";
import { ErrorText, Field, IconInput, inputClass } from "./FormFields";
import WhatsAppButton from "./WhatsAppButton";

type Status = "idle" | "sending" | "success" | "error";

interface BookingFormProps {
  defaultTour?: TourSlug;
  defaultPackage?: string;
}

const noopSubscribe = () => () => {};

export default function BookingForm({ defaultTour, defaultPackage }: BookingFormProps) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [data, setData] = useState<BookingData>(() => {
    const tour = defaultTour ?? "";
    const pkgs = packagesFor(tour);
    return {
      ...emptyBooking,
      tour,
      package: defaultPackage && pkgs.includes(defaultPackage) ? defaultPackage : "",
    };
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [summary, setSummary] = useState<BookingSummary | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Today's date only exists in the browser; the server renders no minimum.
  const minDate = useSyncExternalStore(noopSubscribe, todayISO, () => undefined);

  const packages = packagesFor(data.tour);
  const lockedTour = defaultTour ? tours.find((t) => t.slug === defaultTour) : undefined;
  const sending = status === "sending";

  function update<K extends keyof BookingData>(key: K, value: BookingData[K]) {
    const next = { ...data, [key]: value };
    if (key === "tour") next.package = "";
    setData(next);
    if (attempted) setErrors(validateBooking(next));
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return; // prevent duplicate submissions

    setAttempted(true);
    const found = validateBooking(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setErrorMessage("");
    const bookingSummary = summarizeBooking(data, new Date());

    try {
      const { customerEmailSent } = await sendBookingRequest(data);
      setConfirmationSent(customerEmailSent);
      setSummary(bookingSummary);
      setStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof BookingEmailError
          ? err.message
          : "Something went wrong while sending your request. Please try again or contact us on WhatsApp.",
      );
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  function reset() {
    // Keep the package the visitor came from (it is locked in that case).
    setData({ ...emptyBooking, tour: defaultTour ?? "" });
    setErrors({});
    setAttempted(false);
    setSummary(null);
    setStatus("idle");
  }

  if (status === "success" && summary) {
    return <BookingSuccess summary={summary} confirmationSent={confirmationSent} onReset={reset} />;
  }

  const describedBy = (name: keyof BookingData, hint?: boolean) =>
    [errors[name] ? id(`${name}-error`) : null, hint ? id(`${name}-hint`) : null].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={sending} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <p className="text-body-sm text-ink-muted sm:col-span-2">
        Fields marked <span className="text-danger">*</span> are required.
      </p>

      <Field label="Full Name" required htmlFor={id("fullName")} error={errors.fullName} errorId={id("fullName-error")} className="sm:col-span-2">
        <IconInput icon={<UserRound className="size-[18px]" />}>
          <input
            id={id("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={data.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={describedBy("fullName")}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.fullName, true)}
          />
        </IconInput>
      </Field>

      <Field label="Email Address" required htmlFor={id("email")} error={errors.email} errorId={id("email-error")}>
        <IconInput icon={<Mail className="size-[18px]" />}>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.email, true)}
          />
        </IconInput>
      </Field>

      <Field label="Phone Number" required htmlFor={id("phone")} error={errors.phone} errorId={id("phone-error")} hint="Include your country code, e.g. +44 7700 900123" hintId={id("phone-hint")}>
        <IconInput icon={<Phone className="size-[18px]" />}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+94 77 123 4567"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone", true)}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.phone, true)}
          />
        </IconInput>
      </Field>

      {lockedTour ? (
        // Arrived from a package's "Book Now": the tour is fixed and can't be changed or typed here.
        <Field
          label="Selected Tour"
          required
          htmlFor={id("tour")}
          error={errors.tour}
          errorId={id("tour-error")}
          className="sm:col-span-2"
        >
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-lagoon">
              <TourIcon icon={lockedTour.icon} className="size-[18px]" />
            </span>
            <input
              id={id("tour")}
              name="tour"
              type="text"
              readOnly
              aria-readonly="true"
              tabIndex={-1}
              value={lockedTour.name}
              aria-describedby={id("tour-hint")}
              className="w-full cursor-not-allowed truncate rounded-[14px] border border-lagoon/40 bg-sea-soft/60 py-3 pr-11 pl-11 text-body-md font-semibold text-deep focus:outline-none"
            />
            <Lock className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-lagoon" aria-label="Locked" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p id={id("tour-hint")} className="text-body-sm text-ink-muted">
              This booking is for the package you chose.
            </p>
            <Link href="/tours#packages" className="inline-flex items-center gap-1.5 text-label-md text-lagoon hover:underline">
              <ArrowLeftRight className="size-3.5" aria-hidden="true" />
              Choose a different package
            </Link>
          </div>
        </Field>
      ) : (
      <Field label="Select Tour" required htmlFor={id("tour")} error={errors.tour} errorId={id("tour-error")} className="sm:col-span-2">
        <select
          id={id("tour")}
          name="tour"
          value={data.tour}
          onChange={(e) => update("tour", e.target.value as BookingData["tour"])}
          aria-invalid={!!errors.tour}
          aria-describedby={describedBy("tour")}
          aria-required="true"
          disabled={sending}
          className={inputClass(!!errors.tour, false)}
        >
          <option value="">Choose an ocean adventure…</option>
          {tours.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name} ({t.slug === "whale-dolphin" ? "$125 group / $250–$300 private" : t.priceSummary})
            </option>
          ))}
        </select>
      </Field>
      )}

      {packages.length > 0 && (
        <fieldset
          className="sm:col-span-2"
          aria-invalid={!!errors.package}
          aria-describedby={errors.package ? id("package-error") : undefined}
        >
          <legend className="mb-1.5 text-label-md text-ink">
            Package <span className="text-danger" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {packages.map((pkg) => {
              const checked = data.package === pkg;
              return (
                <label
                  key={pkg}
                  className={`flex cursor-pointer items-start gap-3 rounded-[14px] border p-4 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-lagoon ${
                    checked ? "border-lagoon bg-sea-soft" : errors.package ? "border-danger bg-surface-low" : "border-outline-soft bg-surface-low hover:bg-sea-soft/60"
                  }`}
                >
                  <input
                    type="radio"
                    name="package"
                    value={pkg}
                    checked={checked}
                    onChange={() => update("package", pkg)}
                    disabled={sending}
                    className="mt-1 size-4 accent-lagoon"
                  />
                  <span className="flex flex-col">
                    <span className="text-title-md text-ink">{pkg}</span>
                    <span className="text-body-sm text-ink-muted">
                      {pkg === "Join Group" ? "$125 per person" : "$250 for 1 person • $300 for 2 people • discounts for more"}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.package && <ErrorText id={id("package-error")}>{errors.package}</ErrorText>}
        </fieldset>
      )}

      <Field
        label="Number of Guests"
        required
        htmlFor={id("guests")}
        error={errors.guests}
        errorId={id("guests-error")}
        hint={data.tour === "whale-dolphin" ? "Maximum 4 people per boat." : undefined}
        hintId={id("guests-hint")}
      >
        <IconInput icon={<Users className="size-[18px]" />}>
          <input
            id={id("guests")}
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_GUESTS}
            step={1}
            placeholder="e.g. 2"
            value={data.guests}
            onChange={(e) => update("guests", e.target.value)}
            aria-invalid={!!errors.guests}
            aria-describedby={describedBy("guests", data.tour === "whale-dolphin")}
            aria-required="true"
            disabled={sending}
            className={`${inputClass(!!errors.guests, true)} tabular-nums`}
          />
        </IconInput>
      </Field>

      <Field label="Preferred Date" required htmlFor={id("date")} error={errors.date} errorId={id("date-error")}>
        <IconInput icon={<Calendar className="size-[18px]" />}>
          <input
            id={id("date")}
            name="date"
            type="date"
            min={minDate}
            value={data.date}
            onChange={(e) => update("date", e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={describedBy("date")}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.date, true)}
          />
        </IconInput>
      </Field>

      <Field
        label="Additional Message"
        htmlFor={id("message")}
        error={errors.message}
        errorId={id("message-error")}
        className="sm:col-span-2"
        hint={`Optional: hotel for pickup, questions, special requests. ${data.message.length}/${MAX_MESSAGE}`}
        hintId={id("message-hint")}
      >
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          maxLength={MAX_MESSAGE}
          placeholder="Tell us anything we should know…"
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", true)}
          disabled={sending}
          className={`${inputClass(!!errors.message, false)} resize-y`}
        />
      </Field>

      {status === "error" && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-danger/40 bg-danger-soft p-4 text-[#93000a] sm:col-span-2">
          <p className="flex items-start gap-2 text-body-md">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Your booking request was not sent.</strong> {errorMessage}
            </span>
          </p>
          <WhatsAppButton label="Contact Us on WhatsApp" className="self-start" />
        </div>
      )}

      {attempted && Object.keys(errors).length > 0 && status !== "error" && (
        <p role="alert" className="flex items-center gap-2 text-body-sm text-danger sm:col-span-2">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          Please correct the highlighted fields.
        </p>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-8 py-4 text-label-lg text-on-gold uppercase transition-colors hover:bg-[#e0b45a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              Sending your request…
            </>
          ) : (
            <>
              {status === "error" ? "Try Again" : "Send Booking Request"}
              <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-center text-body-sm text-ink-muted">
          This sends a booking <em>request</em>. We&apos;ll contact you to confirm availability.
        </p>
      </div>
    </form>
  );
}
