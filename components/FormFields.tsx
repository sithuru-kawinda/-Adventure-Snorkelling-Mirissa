import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

/* Shared form building blocks for BookingForm and ContactForm. */

const inputBase =
  "w-full rounded-[14px] border bg-surface-low py-3 text-body-md text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 disabled:opacity-60";

export function inputClass(hasError: boolean, withIcon: boolean) {
  return `${inputBase} ${withIcon ? "pl-11 pr-4" : "px-4"} ${
    hasError ? "border-danger focus:border-danger focus:ring-danger-soft" : "border-outline-soft focus:border-lagoon focus:ring-sea-soft"
  }`;
}

export function Field({
  label,
  required,
  htmlFor,
  error,
  errorId,
  hint,
  hintId,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  htmlFor: string;
  error?: string;
  errorId: string;
  hint?: string;
  hintId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-label-md text-ink">
        {label}
        {required && (
          <>
            <span className="text-danger" aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={hintId} className="text-body-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

export function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1 flex items-center gap-1.5 text-body-sm text-danger">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

export function IconInput({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="relative flex items-center">
      <span className="pointer-events-none absolute left-3.5 text-ink-muted" aria-hidden="true">
        {icon}
      </span>
      {children}
    </div>
  );
}
