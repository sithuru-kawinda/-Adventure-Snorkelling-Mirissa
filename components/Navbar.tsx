"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { navLinks, siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import MobileNavbar from "./MobileNavbar";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Navbar() {
  const pathname = usePathname();
  // True once the page is scrolled; false on the server and at the top of the page.
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 24, () => false);

  // Every page change starts at the top (instantly, not animated), unless the link targets a #section.
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 border-b bg-deep/95 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled ? "border-white/10 shadow-lg shadow-black/20" : "border-white/5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 transition-[padding] sm:gap-4 duration-300 md:px-6 lg:px-[21px] ${
          scrolled ? "py-1.5" : "py-2.5"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 max-lg:flex-1 sm:gap-3 lg:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="relative shrink-0">
            <Image
              src={siteConfig.logo}
              alt={`${siteConfig.name} logo`}
              width={96}
              height={96}
              className={`relative object-contain transition-all duration-300 ${
                scrolled ? "size-10 min-[400px]:size-11 md:size-16" : "size-10 min-[400px]:size-11 sm:size-16 md:size-20"
              }`}
            />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            {/* Fills the space left by the buttons: up to two lines on phones, one line from sm up */}
            <span className="line-clamp-2 font-serif text-[1.0625rem] leading-tight font-medium tracking-tight text-gold min-[400px]:text-[1.1875rem] sm:line-clamp-none sm:text-headline-sm sm:leading-none sm:whitespace-nowrap lg:text-title-lg xl:text-headline-sm">
              {siteConfig.name}
            </span>
            <span className="hidden text-[0.625rem] leading-none font-semibold uppercase tracking-[0.28em] text-white/70 sm:block">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-7">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              // Text link with a thin underline that slides in on hover and stays on the current page.
              const pill = `relative flex items-center gap-1 rounded-sm py-2 text-label-lg whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                active
                  ? "text-white after:scale-x-100"
                  : "text-white/70 after:scale-x-0 hover:text-white hover:after:scale-x-100"
              }`;

              return (
                <li key={link.href}>
                  <Link href={link.href} aria-current={active ? "page" : undefined} className={pill}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden h-6 w-px bg-white/15 xl:block" aria-hidden="true" />
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp (opens in a new tab)"
            className="hidden size-10 items-center justify-center rounded-sm border border-white/25 text-whatsapp-bright transition-colors hover:border-whatsapp-bright hover:bg-whatsapp-bright hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:flex lg:hidden xl:flex"
          >
            <FaWhatsapp className="size-5" aria-hidden="true" />
          </a>
          <Link
            href="/tours#packages"
            className="group hidden items-center gap-1.5 rounded-sm bg-gold px-3 py-2 text-label-md whitespace-nowrap text-on-gold uppercase transition-colors hover:bg-[#e0b45a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep focus-visible:ring-offset-2 lg:inline-flex sm:px-4"
          >
            Book Now
            <ArrowRight className="hidden size-4 transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden="true" />
          </Link>
          <MobileNavbar key={pathname} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
