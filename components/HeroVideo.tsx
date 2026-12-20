"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Muted, looping background video for hero sections.
 *
 * The hero's photo stays underneath as the poster: the video only fades in once
 * it is actually playing, and it is never loaded for visitors who prefer
 * reduced motion or have Data Saver on. It also waits until the page has loaded,
 * so the video never competes with the photo (the LCP element) or the page's JS.
 * It renders nothing on the server, so prerendered pages show the photo first.
 */

function subscribe(onChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", onChange);
  return () => motion.removeEventListener("change", onChange);
}

function videoAllowed() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !motion && !connection?.saveData;
}

/** True once the page has loaded and the browser has a spare moment. */
function useAfterLoad(enabled: boolean) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let timer = 0;
    const start = () => {
      const go = () => !cancelled && setReady(true);
      timer = setTimeout(go, 300) as unknown as number;
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [enabled]);
  return ready;
}

export default function HeroVideo({ src }: { src: string }) {
  const allowed = useSyncExternalStore(subscribe, videoAllowed, () => false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const ready = useAfterLoad(allowed);

  if (!allowed || !ready || failed) return null;

  return (
    <video
      key={src}
      ref={(el) => {
        // Set the muted property explicitly: browsers only autoplay muted video.
        if (el) {
          el.muted = true;
          el.play().catch(() => {});
        }
      }}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      onError={() => setFailed(true)}
    />
  );
}
