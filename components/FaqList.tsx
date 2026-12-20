"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  LayoutGrid,
  LifeBuoy,
  MessageCircleQuestion,
  Plus,
  Tag,
  WavesHorizontal,
  type LucideIcon,
} from "lucide-react";
import { faqTopics, type Faq, type FaqTopic } from "@/data/content";
import WhatsAppButton from "./WhatsAppButton";

const ALL = "All Questions";
type Filter = FaqTopic | typeof ALL;

const topicIcons: Record<Filter, LucideIcon> = {
  [ALL]: LayoutGrid,
  "Tours & Times": Clock,
  Wildlife: WavesHorizontal,
  "Prices & Groups": Tag,
  "Equipment & Safety": LifeBuoy,
  "Booking & Pickup": CalendarCheck,
};

/** FAQ with a topic filter on the left and an accordion of answers on the right. */
export default function FaqList({ items }: { items: Faq[] }) {
  const [filter, setFilter] = useState<Filter>(ALL);
  // The single open question (by its text), or null when all are closed.
  const [open, setOpen] = useState<string | null>(items[0]?.question ?? null);

  // Only offer topics that actually have questions.
  const filters: Filter[] = [ALL, ...faqTopics.filter((t) => items.some((f) => f.topic === t))];
  const count = (f: Filter) => (f === ALL ? items.length : items.filter((q) => q.topic === f).length);
  const visible = filter === ALL ? items : items.filter((q) => q.topic === filter);

  // Choosing a topic shows its questions with the first one open.
  function selectTopic(f: Filter) {
    setFilter(f);
    setOpen((f === ALL ? items : items.filter((q) => q.topic === f))[0]?.question ?? null);
  }

  // Opening a question also selects its topic on the left; clicking the open one closes it.
  function toggleQuestion(faq: Faq) {
    if (open === faq.question) {
      setOpen(null);
      return;
    }
    setOpen(faq.question);
    // The topic list is only shown on large screens; on phones every question stays visible.
    if (window.matchMedia("(min-width: 1024px)").matches) setFilter(faq.topic);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Topics */}
      <aside className="lg:col-span-4">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32">
          <div role="group" aria-label="Filter questions by topic" className="hidden lg:block">
            <p className="mb-3 hidden text-label-sm uppercase tracking-[0.2em] text-ink-muted lg:block">Browse by topic</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-1">
              {filters.map((f) => {
                const Icon = topicIcons[f];
                const selected = f === filter;
                return (
                  <li key={f} className="lg:w-full">
                    <button
                      type="button"
                      onClick={() => selectTopic(f)}
                      aria-pressed={selected}
                      className={`group flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-label-md whitespace-nowrap lg:gap-3 lg:px-3.5 lg:text-label-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon lg:py-3 ${
                        selected
                          ? "border-deep bg-deep text-white shadow-md shadow-deep/20"
                          : "border-surface-high bg-white text-ink hover:border-deep/30 hover:bg-surface-low lg:border-transparent lg:bg-transparent"
                      }`}
                    >
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded-md transition-colors lg:size-8 ${
                          selected ? "bg-gold text-on-gold" : "bg-surface-low text-lagoon group-hover:bg-white"
                        }`}
                      >
                        <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="lg:flex-1">{f}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-label-sm tabular-nums ${
                          selected ? "bg-white/15 text-white" : "bg-surface-low text-ink-muted"
                        }`}
                      >
                        {count(f)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Help card */}
          <div className="hidden rounded-xl bg-deep p-6 text-white lg:block">
            <span className="flex size-10 items-center justify-center rounded-lg bg-gold/15 text-gold ring-1 ring-gold/30">
              <MessageCircleQuestion className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="mt-4 font-serif text-title-lg">Still have a question?</p>
            <p className="mt-1 text-body-sm text-white/70">Message our local team and we&apos;ll get back to you.</p>
            <div className="mt-5 flex flex-col gap-2">
              <WhatsAppButton fullWidth />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 py-2 text-label-md text-white/80 transition-colors hover:text-gold"
              >
                Contact us
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Questions */}
      <div className="lg:col-span-8">
        <p className="mb-4 hidden text-body-sm text-ink-muted lg:block" aria-live="polite">
          Showing <strong className="font-semibold text-ink">{visible.length}</strong>{" "}
          {visible.length === 1 ? "question" : "questions"}
          {filter !== ALL && (
            <>
              {" "}
              in <strong className="font-semibold text-ink">{filter}</strong>
            </>
          )}
        </p>
        <FaqAccordion items={visible} open={open} onToggle={toggleQuestion} showTopic={filter === ALL} />

        {/* Help card (mobile) */}
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl bg-deep p-5 text-white sm:flex-row sm:items-center sm:justify-between lg:hidden">
          <div>
            <p className="font-serif text-title-lg">Still have a question?</p>
            <p className="text-body-sm text-white/70">Message our local team and we&apos;ll get back to you.</p>
          </div>
          <WhatsAppButton />
        </div>
      </div>
    </div>
  );
}

/** Accordion where only one answer is open at a time; opening another closes the current one. */
function FaqAccordion({
  items,
  open,
  onToggle,
  showTopic,
}: {
  items: Faq[];
  open: string | null;
  onToggle: (faq: Faq) => void;
  showTopic: boolean;
}) {
  const uid = useId();

  return (
    <div className="divide-y divide-surface-high overflow-hidden rounded-xl border border-surface-high bg-white shadow-sm">
      {items.map((faq, i) => {
        const isOpen = open === faq.question;
        const buttonId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={faq.question} className={`transition-colors duration-300 ${isOpen ? "bg-surface-low/60" : ""}`}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onToggle(faq)}
                className="flex w-full cursor-pointer items-start gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lagoon md:px-6"
              >
                <span className="mt-0.5 w-6 shrink-0 font-serif text-title-md text-gold tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-1 flex-col gap-1">
                  <span className={`text-title-md transition-colors ${isOpen ? "text-deep" : "text-ink"}`}>{faq.question}</span>
                  {showTopic && <span className="font-sans text-label-sm uppercase tracking-wider text-ink-muted/80">{faq.topic}</span>}
                </span>
                <span
                  className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? "rotate-45 border-deep bg-deep text-white" : "border-surface-high text-lagoon"
                  }`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            {/* Height animates via the grid-rows 0fr → 1fr trick; closed panels are hidden from assistive tech. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="pr-5 pb-6 pl-[3.75rem] text-body-md text-ink-muted md:pr-16 md:pl-[3.75rem]">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
