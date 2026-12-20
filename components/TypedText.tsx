"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Types each phrase out, holds it, erases it, then types the next, forever.
 * Every phrase is laid out invisibly in the same grid cell, so the heading
 * keeps the size of the longest one and never reflows. Screen readers get the
 * first phrase once. Shows the first phrase, still, under prefers-reduced-motion.
 */
export default function TypedText({ texts }: { texts: string[] }) {
  const still = useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(texts[0].length);
  const [erasing, setErasing] = useState(true);
  const text = texts[index];

  useEffect(() => {
    if (still) return;
    let delay: number;
    if (erasing) delay = count === text.length ? 2600 : 45;
    else delay = count === 0 ? 350 : 85;
    const timer = setTimeout(() => {
      if (erasing) {
        if (count > 0) setCount(count - 1);
        else {
          setIndex((index + 1) % texts.length);
          setErasing(false);
        }
      } else if (count === text.length) setErasing(true);
      else setCount(count + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [count, erasing, index, still, text, texts.length]);

  const shown = still ? texts[0] : text.slice(0, count);
  return (
    <span className="relative inline-grid">
      <span className="sr-only">{texts[0]}</span>
      {texts.map((t) => (
        <span key={t} className="invisible col-start-1 row-start-1" aria-hidden="true">
          {t}
        </span>
      ))}
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {shown}
        {!still && <span className="ml-0.5 inline-block w-[0.06em] animate-[caret_1s_steps(1)_infinite] bg-current align-baseline">&#8203;</span>}
      </span>
    </span>
  );
}
