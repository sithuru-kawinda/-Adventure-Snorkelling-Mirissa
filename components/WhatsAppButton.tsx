import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { btn } from "./ui";

interface WhatsAppButtonProps {
  /** Pre-filled text. The visitor still presses Send in WhatsApp themselves. */
  message?: string;
  label?: string;
  size?: "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

export default function WhatsAppButton({
  message,
  label = "WhatsApp Us",
  size = "md",
  className = "",
  fullWidth = false,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btn.whatsapp} ${size === "lg" ? btn.sizeLg : btn.sizeMd} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <FaWhatsapp className="size-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <span className="sr-only">(opens WhatsApp in a new tab)</span>
    </a>
  );
}
