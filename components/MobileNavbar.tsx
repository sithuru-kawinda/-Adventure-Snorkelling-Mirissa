"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/config/site";
import WhatsAppButton from "./WhatsAppButton";

function active(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Mobile menu (below lg). The parent remounts it on navigation (key={pathname}),
 * which closes the drawer after a link is followed.
 */
export default function MobileNavbar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  // While open: close on Escape, and stop the page behind from scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (href: string) =>
    `block rounded-sm px-4 py-3.5 text-label-lg uppercase transition-colors ${
      active(pathname, href) ? "bg-white/10 text-gold" : "text-white/85 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-10 items-center justify-center rounded-sm border min-[400px]:size-11 border-white/25 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {/* Dimmed backdrop below the header; tapping it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-full h-dvh bg-navy/60 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`absolute inset-x-0 top-full origin-top border-t border-white/10 bg-deep px-4 shadow-2xl transition-all duration-300 ease-out ${
          open ? "visible max-h-[calc(100dvh-72px)] translate-y-0 overflow-y-auto pt-3 pb-5 opacity-100" : "invisible max-h-0 -translate-y-2 overflow-hidden py-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={linkClass(link.href)} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
          <Link
            href="/tours#packages"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-sm bg-gold px-5 py-3 text-label-lg text-on-gold uppercase"
          >
            Book Your Adventure
          </Link>
          <WhatsAppButton fullWidth />
        </div>
      </nav>
    </div>
  );
}
