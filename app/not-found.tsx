import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-gradient-to-br from-deep via-lagoon to-deep px-4 py-section-lg text-white">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-gold text-on-gold">
          <Compass className="size-8" aria-hidden="true" />
        </span>
        <p className="text-label-lg uppercase tracking-widest text-sea-soft">Error 404</p>
        <h1 className="text-display-sm md:text-display-lg">Lost at Sea</h1>
        <p className="text-body-lg text-white/90">The page you&apos;re looking for has drifted away. Let&apos;s get you back to shore.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className={`${btn.primary} ${btn.sizeLg}`}>
            Back to Home
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/tours" className={`${btn.glass} ${btn.sizeLg}`}>
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
