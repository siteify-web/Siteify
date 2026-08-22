"use client";

import { useEffect, useRef } from "react";
import { t } from "@/content/copy";

/**
 * Circle cursor: lerps after pointer, morphs to ring / labelled ring,
 * and to hand / fist on draggable gallery rail.
 * mix-blend-mode: difference inverts it over light sections.
 * Fine pointers only; hidden for touch/reduced-motion.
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
    const label = el.querySelector<HTMLElement>("[data-cursor-label]");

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

    const clear = () => el.classList.remove("-case", "-ring", "-hand", "-fist");

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (el.contains(target)) return;
      // gallery card has priority — only when exactly over image, not rail padding
      const card = target.closest<HTMLElement>("[data-gallery-card]");
      const dragging = target.closest<HTMLElement>("[data-gallery-root].-dragging");
      if (dragging) {
        clear();
        el.classList.add("-fist");
        return;
      }
      if (card) {
        clear();
        el.classList.add("-hand");
        return;
      }
      const big = target.closest<HTMLElement>("[data-cursor]");
      const ring = target.closest<HTMLElement>("a,button,[data-cursor-ring]");
      if (big) {
        clear();
        el.classList.add("-case");
        if (label) label.textContent = big.dataset.cursor || "";
      } else if (ring) {
        clear();
        el.classList.add("-ring");
        if (label) label.textContent = "";
      } else {
        clear();
        if (label) label.textContent = "";
      }
    };
    document.addEventListener("mouseover", onOver, { passive: true });

    const onDown = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-gallery-card]");
      if (!card) return;
      clear();
      el.classList.add("-fist");
    };
    const onUp = () => {
      const hovered = document.querySelector<HTMLElement>("[data-gallery-card]:hover");
      if (hovered) {
        clear();
        el.classList.add("-hand");
      }
    };
    document.addEventListener("mousedown", onDown, { passive: true });
    document.addEventListener("mouseup", onUp, { passive: true });

    return () => {
      removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor" aria-hidden="true">
      <span data-cursor-label>{t.cursor.readCase}</span>
      {/* hand (open) — from public/images/icons/openhand.svg */}
      <svg className="cursor__hand" viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M12.6,16.6c-.1-.4-.2-.8-.4-1.6-.2-.6-.3-.9-.5-1.2-.2-.5-.3-.7-.5-1.2-.1-.3-.4-1-.5-1.4-.1-.5,0-.9.2-1.2.3-.3,1-.5,1.4-.4s.7.5.9.8c.3.5.4.6.7,1.5.4,1,.6,1.9.6,2.2l.1.5v-1.2c0-1-.1-1.8,0-2.9,0-.1.1-.6.1-.7.1-.5.3-.8.7-1s.9-.2,1.4,0c.4.2.6.5.7,1,0,.1.1,1,.1,1.1v2.2c0,.2,0,1.6,0,1.5.1-.7.1-3.2.3-3.9.1-.4.4-.7.8-.9s1.1-.1,1.4.2.4.7.5,1.2v3.3s0,.3,0,.2c.1-.3.2-.5.3-.7,0-.1.2-.6.4-.9.1-.2.2-.4.4-.7.2-.3.4-.4.7-.6.5-.2,1.1.1,1.3.6.1.2,0,.7,0,1.1-.1.6-.3,1.3-.4,1.6-.1.4-.3,1.2-.3,1.6-.1.4-.2,1.4-.4,1.8-.1.3-.4,1-.7,1.4,0,0-1.1,1.2-1.2,1.8q-.1.6-.1,1c0,.4.1.9.1.9,0,0-.8.1-1.2,0-.4-.1-.9-.8-1-1.1-.2-.3-.5-.3-.7,0-.2.4-.7,1.1-1.1,1.1-.7.1-2.1,0-3.1,0,0,0,.2-1-.2-1.4-.3-.3-.8-.8-1.1-1.1l-.8-.9c-.3-.4-.6-1.1-1.2-2-.3-.5-1-1.1-1.3-1.6-.2-.4-.3-1-.2-1.3.2-.6.7-.9,1.4-.8.5,0,.8.2,1.2.5.2.2.6.5.8.7s.2.3.4.5c0,.6,0,.7,0,.4"
          fill="none"
          stroke="#fff"
          strokeWidth="0.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* fist (closed) — from public/images/icons/closedhand.svg */}
      <svg className="cursor__fist" viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M12.6,13c.5-.2,1.4-.1,1.7.5.2.5.4,1.2.4,1.1,0-.4,0-1.2.1-1.6.1-.3.3-.6.7-.7.3-.1.6-.1.9-.1.3.1.6.3.8.5.4.6.4,1.9.4,1.8.1-.3.1-1.2.3-1.6.1-.2.5-.4.7-.5.3-.1.7-.1,1,0,.2,0,.6.3.7.5.2.3.3,1.3.4,1.7,0,.1.1-.4.3-.7.4-.6,1.8-.8,1.9.6v2.3c0,.4-.1,1.3-.2,1.7-.1.3-.4,1-.7,1.4,0,0-1.1,1.2-1.2,1.8q-.1.6-.1,1c0,.4.1.9.1.9,0,0-.8.1-1.2,0-.4-.1-.9-.8-1-1.1-.2-.3-.5-.3-.7,0-.2.4-.7,1.1-1,1.1-.7.1-2.1,0-3.1,0,0,0,.2-1-.2-1.4-.3-.3-.8-.8-1.1-1.1l-.8-.9c-.3-.4-1-.9-1.2-2-.2-.9-.2-1.4,0-1.8s.7-.6.9-.6.7,0,.9.1.3.2.5.4c.2.3.3.5.2.1-.1-.3-.3-.6-.4-1-.1-.4-.4-.9-.4-1.5-.5,0-.4-.6.4-.9Z"
          fill="none"
          stroke="#fff"
          strokeWidth="0.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
