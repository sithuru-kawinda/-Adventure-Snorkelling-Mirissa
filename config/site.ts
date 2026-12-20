import { bookingConfig, isPlaceholder } from "./booking";

export const siteConfig = {
  name: "Adventure Snorkelling Mirissa",
  tagline: "Mirissa • Sri Lanka",
  location: "Mirissa, Sri Lanka",
  /** Full postal address, shown on the contact page and in the footer. */
  address: "538/C/4, Magalakoratuwa, Thalaramba, Kamburugamuwa, Sri Lanka",
  description:
    "Discover unforgettable ocean adventures in Mirissa, Sri Lanka. Whale & dolphin snorkeling, turtle snorkeling, scuba diving and deep-sea fishing tours.",
  logo: "/images/brand-logo-white.png",
  /** Public URL of the deployed site (used for social-share links). Set NEXT_PUBLIC_SITE_URL when deploying. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/tours", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Google Maps search link for the business address. */
export const addressMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

/** WhatsApp number formatted for display, e.g. "+94 71 527 8310". */
export function displayWhatsAppNumber(): string | null {
  const n = bookingConfig.whatsappNumber;
  if (isPlaceholder(n)) return null;
  const digits = n.replace(/\D/g, "");
  // Sri Lankan mobile numbers: +94 7X XXX XXXX
  const lk = digits.match(/^94(\d{2})(\d{3})(\d{4})$/);
  return lk ? `+94 ${lk[1]} ${lk[2]} ${lk[3]}` : `+${digits}`;
}

/** Owner e-mail for display, or null while it is still a placeholder. */
export function displayOwnerEmail(): string | null {
  const e = bookingConfig.ownerEmail;
  return isPlaceholder(e) ? null : e;
}
