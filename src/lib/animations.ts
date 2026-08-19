"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Wipe-reveal for section headings.
 * Targets any element with [data-title-reveal] inside the returned ref.
 * Runs only when prefers-reduced-motion is no-preference.
 */
export function useTitleReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const titles = gsap.utils.toArray<HTMLElement>("[data-title-reveal]", el);
      titles.forEach((t, i) => {
        gsap.fromTo(
          t,
          { y: 40, clipPath: "inset(0 0 100% 0)", opacity: 0 },
          {
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 1.1,
            ease: "power4.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: t, start: "top 88%", once: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return ref;
}