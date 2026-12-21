"use client";

import { useEffect } from "react";

/**
 * Page-wide behaviour that works on server-rendered markup:
 * - `.rv` and `.survey` get `in` when they scroll into view (then `done`, which drops the stagger)
 * - `.live-scope` sections get `live` only while on screen, so their ambient animations rest off screen
 * - the body gets `paused` while the tab is hidden
 *
 * Render it last inside each page, not in the layout: the layout hydrates first, and classes added
 * before the page itself has hydrated would not match the server markup.
 */
export default function PageEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const rvIO = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          rvIO.unobserve(e.target);
          timers.push(setTimeout(() => e.target.classList.add("done"), 1500));
        }),
      { threshold: 0.12 }
    );
    const liveIO = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)));

    document.querySelectorAll(".rv:not(.in), .survey:not(.in)").forEach((el) => {
      if (reduced) el.classList.add("in", "done");
      else rvIO.observe(el);
    });
    document.querySelectorAll(".live-scope").forEach((el) => liveIO.observe(el));

    const onVis = () => document.body.classList.toggle("paused", document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      rvIO.disconnect();
      liveIO.disconnect();
      timers.forEach(clearTimeout);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return null;
}
