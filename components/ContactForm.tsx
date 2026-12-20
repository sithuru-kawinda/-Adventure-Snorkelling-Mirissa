"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MailCheck, Phone, RotateCcw, Send, UserRound } from "lucide-react";
import {
  contactTopics,
  emptyContact,
  MAX_CONTACT_MESSAGE,
  validateContact,
  type ContactData,
  type ContactErrors,
} from "@/lib/contact";
import { Field, IconInput, inputClass } from "./FormFields";
import SelectMenu from "./SelectMenu";
import WhatsAppButton from "./WhatsAppButton";

type Status = "idle" | "sending" | "success" | "error";

const topicOptions = contactTopics.map((t) => ({ value: t, label: t }));

/** General contact form (Contact page). Posts to /api/contact, which e-mails the owner via Gmail. */
export default function ContactForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [data, setData] = useState<ContactData>({ ...emptyContact });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copySent, setCopySent] = useState(false);
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const sending = status === "sending";

  function update<K extends keyof ContactData>(key: K, value: ContactData[K]) {
    const next = { ...data, [key]: value };
    setData(next);
    if (attempted) setErrors(validateContact(next));
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;

    setAttempted(true);
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json().catch(() => null)) as { error?: string; customerEmailSent?: boolean } | null;
      if (response.status !== 200) {
        throw new Error(body?.error ?? `We couldn't send your message (error ${response.status}). Please try again or contact us on WhatsApp.`);
      }
      setCopySent(body?.customerEmailSent === true);
      setStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof TypeError
          ? "We couldn't reach our server. Please check your internet connection and try again, or contact us on WhatsApp."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again or contact us on WhatsApp.",
      );
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  function reset() {
    setData({ ...emptyContact });
    setErrors({});
    setAttempted(false);
    setStatus("idle");
  }

  if (status === "success") {
    return <ContactSuccess name={data.name.trim()} email={data.email.trim()} copySent={copySent} onReset={reset} />;
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={sending} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <p className="text-body-sm text-ink-muted sm:col-span-2">
        Fields marked <span className="text-danger">*</span> are required.
      </p>

      <Field label="Your Name" required htmlFor={id("name")} error={errors.name} errorId={id("name-error")} className="sm:col-span-2">
        <IconInput icon={<UserRound className="size-[18px]" />}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id("name-error") : undefined}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.name, true)}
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
            aria-describedby={errors.email ? id("email-error") : undefined}
            aria-required="true"
            disabled={sending}
            className={inputClass(!!errors.email, true)}
          />
        </IconInput>
      </Field>

      <Field
        label="Phone / WhatsApp (optional)"
        htmlFor={id("phone")}
        error={errors.phone}
        errorId={id("phone-error")}
        hint="Include your country code if you'd like us to reply on WhatsApp."
        hintId={id("phone-hint")}
      >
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
            aria-describedby={errors.phone ? id("phone-error") : id("phone-hint")}
            disabled={sending}
            className={inputClass(!!errors.phone, true)}
          />
        </IconInput>
      </Field>

      <Field label="Topic" required htmlFor={id("topic")} error={errors.topic} errorId={id("topic-error")} className="sm:col-span-2">
        <SelectMenu
          id={id("topic")}
          name="topic"
          value={data.topic}
          options={topicOptions}
          placeholder="Choose a topic"
          onChange={(v) => update("topic", v)}
          invalid={!!errors.topic}
          describedBy={errors.topic ? id("topic-error") : undefined}
          disabled={sending}
        />
      </Field>

      <Field
        label="Message"
        required
        htmlFor={id("message")}
        error={errors.message}
        errorId={id("message-error")}
        className="sm:col-span-2"
        hint={`${data.message.length}/${MAX_CONTACT_MESSAGE}`}
        hintId={id("message-hint")}
      >
        <textarea
          id={id("message")}
          name="message"
          rows={6}
          maxLength={MAX_CONTACT_MESSAGE}
          placeholder="How can we help?"
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? id("message-error") : id("message-hint")}
          aria-required="true"
          disabled={sending}
          className={`${inputClass(!!errors.message, false)} resize-y`}
        />
      </Field>

      {status === "error" && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-danger/40 bg-danger-soft p-4 text-[#93000a] sm:col-span-2">
          <p className="flex items-start gap-2 text-body-md">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Your message was not sent.</strong> {errorMessage}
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

      <div className="pt-2 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-8 py-4 text-label-lg text-on-gold uppercase transition-colors hover:bg-[#e0b45a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              Sending your message…
            </>
          ) : (
            <>
              {status === "error" ? "Try Again" : "Send Message"}
              <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function ContactSuccess({
  name,
  email,
  copySent,
  onReset,
}: {
  name: string;
  email: string;
  copySent: boolean;
  onReset: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-5">
      <div className="flex items-start gap-3 rounded-xl border border-sea/40 bg-sea-soft p-4 text-deep">
        <CircleCheck className="mt-0.5 size-7 shrink-0 text-lagoon" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h3 ref={headingRef} tabIndex={-1} className="text-headline-sm focus:outline-none">
            Thank you, {name}! Your message has been sent.
          </h3>
          <p className="text-body-md">Our local team will get back to you soon, usually by email or WhatsApp.</p>
        </div>
      </div>

      <p className="flex items-start gap-3 rounded-xl border border-surface-high bg-white px-4 py-3 text-body-md text-ink">
        <MailCheck className={`mt-0.5 size-5 shrink-0 ${copySent ? "text-lagoon" : "text-ink-muted"}`} aria-hidden="true" />
        {copySent ? (
          <span>
            We&apos;ve emailed a copy to <span className="break-all font-semibold">{email}</span>. If you can&apos;t see it,
            please check your spam folder.
          </span>
        ) : (
          <span className="text-ink-muted">
            We received your message, but couldn&apos;t send a copy to {email}. Please check the address, or message us on
            WhatsApp.
          </span>
        )}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton label="Chat on WhatsApp" size="lg" />
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-outline-soft px-6 py-3.5 text-label-lg text-ink uppercase transition-colors hover:bg-sea-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Send Another Message
        </button>
      </div>
    </div>
  );
}
