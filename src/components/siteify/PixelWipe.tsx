"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import { getLenis } from "@/lib/lenis";
import { buildPixelGrid } from "@/lib/pixels";
import { WipeContext } from "@/lib/wipe";

/**
 * Pixel-wipe page transitions. Provider + overlay: a viewport grid of cells
 * lights up (random stagger), a label flashes, the swap runs underneath,
 * then the cells dissolve. Mirrors the reference `transitionTo`.
 */
export function PixelWipe({ children }: { children: React.ReactNode }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cells: HTMLElement[] = [];
    const build = () => {
      cells = buildPixelGrid(overlay, { gap: 110 });
    };
    build();
    addEventListener("resize", build);
    return () => removeEventListener("resize", build);
  }, []);

  const wipe = useCallback((label: string, swap: () => void) => {
    const overlay = overlayRef.current;
    if (!overlay || busyRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      swap();
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      return;
    }
    busyRef.current = true;
    const cells = Array.from(overlay.querySelectorAll<HTMLElement>("i"));
    const labelEl = labelRef.current;
    if (!cells.length) {
      swap();
      busyRef.current = false;
      return;
    }
    if (labelEl) labelEl.textContent = label;
    const toTop = () => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    gsap
      .timeline({ onComplete: () => (busyRef.current = false) })
      .to(cells, {
        opacity: 1,
        duration: 0.02,
        stagger: { amount: 0.45, from: "random" },
      })
      .to(labelEl, { opacity: 1, duration: 0.18 }, "-=.2")
      .add(() => {
        swap();
        toTop();
      }, "+=.05")
      .to(labelEl, { opacity: 0, duration: 0.15 }, "+=.15")
      .to(cells, {
        opacity: 0,
        duration: 0.02,
        stagger: { amount: 0.45, from: "random" },
      });
  }, []);

  return (
    <WipeContext.Provider value={wipe}>
      {children}
      <div ref={overlayRef} className="wipe" aria-hidden="true">
        <span ref={labelRef} className="wipe__label" />
      </div>
    </WipeContext.Provider>
  );
}