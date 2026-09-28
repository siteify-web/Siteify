"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/animations";

/** Bind reference-style magnets to every [data-magnet] element in the scope. */
export function useMagnets<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T | null>
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cleanups: (() => void)[] = [];
      // no magnet jumps mid-scroll: ignore moves while scrolling and use a
      // calm reset instead of the elastic bounce when leaving during scroll
      let scrollUntil = 0;
      const onScroll = () => {
        scrollUntil = performance.now() + 150;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
      const scrolling = () => performance.now() < scrollUntil;
      root.querySelectorAll<HTMLElement>("[data-magnet]").forEach((el) => {
        const k = Number(el.dataset.magnet) || 0.25;
        const onMove = (e: MouseEvent) => {
          if (scrolling()) return;
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - (r.left + r.width / 2)) * k,
            y: (e.clientY - (r.top + r.height / 2)) * k,
            duration: 0.5,
            ease: "power3.out",
          });
        };
        const onLeave = () => {
          const s = scrolling();
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: s ? 0.35 : 0.7,
            ease: s ? "power2.out" : "elastic.out(1,.4)",
          });
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
      return () => cleanups.forEach((c) => c());
    });
    return () => mm.revert();
  }, [ref]);
}