"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import { getLenis } from "@/lib/lenis";
import { buildPixelGrid } from "@/lib/pixels";
import { WipeContext } from "@/lib/wipe";

/**
 * Pixel-wipe page transitions. Provider + overlay: a viewport grid of cells
 * lights up (random stagger), the swap runs underneath, then the cells
 * dissolve. When invoked from the orange menu, a black underlay snaps in
 * first so the orange cells read against black exactly like they do on
 * the dark pages.
 */
export function PixelWipe({ children }: { children: React.ReactNode }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pxRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const px = pxRef.current;
    if (!px) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cells: HTMLElement[] = [];
    const build = () => {
      cells = buildPixelGrid(px, { gap: 110 });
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
    const bg = overlay.querySelector<HTMLElement>(".wipe__bg");
    const cells = Array.from(overlay.querySelectorAll<HTMLElement>("i"));
    if (!cells.length || !bg) {
      swap();
      busyRef.current = false;
      return;
    }
    const toTop = () => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    // from the orange menu: black underlay so the orange cells read
    if (document.body.classList.contains("-menu")) {
      gsap.set(bg, { opacity: 1 });
    }
    gsap
      .timeline({ onComplete: () => (busyRef.current = false) })
      .to(cells, {
        opacity: 1,
        duration: 0.02,
        stagger: { amount: 0.45, from: "random" },
      })
      .add(() => {
        swap();
        toTop();
      }, "+=.05")
      .to(cells, {
        opacity: 0,
        duration: 0.02,
        stagger: { amount: 0.45, from: "random" },
      }, "+=.3")
      .to(bg, { opacity: 0, duration: 0.3 }, "<");
  }, []);

  return (
    <WipeContext.Provider value={wipe}>
      {children}
      <div ref={overlayRef} className="wipe" aria-hidden="true">
        <div className="wipe__bg" />
        <div ref={pxRef} className="wipe__px" />
      </div>
    </WipeContext.Provider>
  );
}
