import { FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { bookingConfig } from "@/config/booking";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

/** Fixed bottom-right WhatsApp chat button, rendered on every page from the root layout. */
export default function FloatingWhatsApp() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 md:right-6 md:bottom-6">
      <div className="relative size-[51px] md:size-[59px]">
        {/* Soft, translucent red rings that pop out around the button */}
        <span className="pointer-events-none absolute inset-0 animate-wa-ring rounded-full bg-[#FF6B5E]/40" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-0 animate-wa-ring rounded-full bg-[#FF6B5E]/30 [animation-delay:1.2s]" aria-hidden="true" />
        <a
          href={`mailto:${bookingConfig.ownerEmail}`}
          aria-label="Send us an email"
          className="group relative flex size-full items-center justify-center rounded-full border-[3px] border-[#FF6B5E] bg-[#EA4335] text-white shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF6B5E]/50"
        >
          <SiGmail className="size-7 md:size-8" aria-hidden="true" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-deep px-3 py-1.5 text-label-md text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
            Email us
          </span>
        </a>
      </div>
      <div className="relative size-[51px] md:size-[59px]">
      {/* Soft, translucent light-green rings that pop out around the button */}
      <span className="pointer-events-none absolute inset-0 animate-wa-ring rounded-full bg-whatsapp-bright/40" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-0 animate-wa-ring rounded-full bg-whatsapp-bright/30 [animation-delay:1.2s]" aria-hidden="true" />
      <a
        href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="group relative flex size-full items-center justify-center rounded-full border-[3px] border-whatsapp-bright bg-whatsapp text-white shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp-bright/50"
      >
        <FaWhatsapp className="size-8 md:size-9" aria-hidden="true" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-deep px-3 py-1.5 text-label-md text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
          Chat with us
        </span>
      </a>
      </div>
    </div>
  );
}
