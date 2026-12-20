import { Clock, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { addressMapsUrl, displayOwnerEmail, displayWhatsAppNumber, siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppButton from "./WhatsAppButton";

/** Contact information card + WhatsApp booking card (Contact page left column, home page). */
export default function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const phone = displayWhatsAppNumber();
  const email = displayOwnerEmail();

  const items = [
    { icon: MapPin, label: "Address", value: siteConfig.address, href: addressMapsUrl as string | undefined },
    {
      icon: FaWhatsapp,
      label: "WhatsApp",
      value: phone ?? "Chat with us on WhatsApp",
      href: buildWhatsAppUrl(),
    },
    ...(email ? [{ icon: Mail, label: "Email", value: email, href: `mailto:${email}` }] : []),
    { icon: Clock, label: "Morning departures", value: "6:00 AM (fishing) • 6:30 AM (whale & dolphin)", href: undefined },
  ];

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-1 flex-col gap-6 rounded-2xl border border-outline-soft/40 bg-white p-6 shadow-lg shadow-deep/10 md:p-8">
        <div className="flex flex-col gap-2">
          <span className="text-label-md uppercase tracking-wider text-lagoon">Reach Us Directly</span>
          <Heading className="text-headline-md text-ink">Contact Information</Heading>
          <p className="text-pretty text-body-md text-ink-muted">
            Questions about tours, private boats or pickup in Mirissa? Our local team is happy to help.
          </p>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-3">
          {items.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sea-soft text-deep">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-label-sm uppercase tracking-wider text-ink-muted">{label}</span>
                  <span className="break-words text-title-md text-ink">{value}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 rounded-xl bg-surface-low p-4 transition-colors hover:bg-sea-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-xl bg-surface-low p-4">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-sea/30 bg-gradient-to-br from-surface-low to-sea-soft/70 p-6 shadow-lg shadow-deep/10 md:p-8">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
            <FaWhatsapp className="size-6" aria-hidden="true" />
          </div>
          <div>
            <Heading className="text-headline-sm text-ink">Chat on WhatsApp</Heading>
            <p className="text-body-sm text-ink-muted">The quickest way to reach us</p>
          </div>
        </div>
        <p className="text-pretty text-body-md text-ink-muted">
          Prefer to chat? Message our local team on WhatsApp for a quick reply. We&apos;ll open WhatsApp with a
          message ready; just press Send.
        </p>
        <WhatsAppButton label="Chat on WhatsApp Now" size="lg" />
      </div>
    </div>
  );
}
