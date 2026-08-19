"use client";

import { useEffect, useRef } from "react";
import { t } from "@/content/copy";

/**
 * Reference circle cursor: a 14px dot that lerps after the pointer,
 * grows to a hollow ring over links/buttons and to a labelled ring over
 * [data-cursor] targets. `mix-blend-mode: difference` inverts it over the
 * grey light sections. Fine pointers only; hidden for touch/reduced-motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let cx = mx;
    let cy = my;
    const label = el.querySelector("span");

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    addEventListener("mousemove", onMove, { passive: true });

    let raf = 0;
    const loop = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      el.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (el.contains(target)) return;
      const big = target.closest<HTMLElement>("[data-cursor]");
      const ring = target.closest<HTMLElement>("a,button,[data-cursor-ring]");
      if (big) {
        el.classList.remove("-ring");
        el.classList.add("-case");
        if (label) label.textContent = big.dataset.cursor || "";
      } else if (ring) {
        el.classList.remove("-case");
        el.classList.add("-ring");
      } else {
        el.classList.remove("-case", "-ring");
      }
    };
    document.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor" aria-hidden="true">
      <span>{t.cursor.readCase}</span>
    </div>
  );
}