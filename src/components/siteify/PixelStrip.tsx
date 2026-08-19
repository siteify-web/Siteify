"use client";

import { useEffect, useRef } from "react";

type Tone = "toGrey" | "toBlack";
type Dir = "up" | "down";

/**
 * Self-driven scroll pixel strip. A grid of cells flips on as the strip
 * passes the viewport; every cell has a random threshold so it feels like
 * static filling in. Runs off its own rAF reading live rects (no
 * ScrollTrigger dependency), exactly like the reference `.pxt`.
 */
export function PixelStrip({ tone = "toGrey", dir = "up" }: { tone?: Tone; dir?: Dir }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.innerHTML = "";
    const cols = Math.max(10, Math.round(innerWidth / 80));
    const rows = 6;
    el.style.gridTemplateColumns = `repeat(${cols},1fr)`;
    el.style.gridTemplateRows = `repeat(${rows},1fr)`;

    const cells: { el: HTMLElement; t: number; on: boolean }[] = [];
    const up = dir !== "down";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = document.createElement("i");
        const bias = up ? (rows - 1 - r) / rows : r / rows;
        el.appendChild(i);
        cells.push({
          el: i,
          t: Math.min(0.98, bias * 0.68 + Math.random() * 0.44),
          on: false,
        });
      }
    }
    if (reduced) {
      cells.forEach((c) => (c.el.style.opacity = "1"));
      return;
    }

    let last = -1;
    let raf = 0;
    const loop = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom >= -100 && r.top <= innerHeight + 100) {
        let p = (innerHeight * 0.96 - r.top) / (innerHeight * 0.66 + r.height);
        p = Math.max(0, Math.min(1, p));
        if (Math.abs(p - last) >= 0.008) {
          last = p;
          for (const c of cells) {
            const on = p > c.t;
            if (on !== c.on) {
              c.on = on;
              c.el.style.opacity = on ? "1" : "0";
            }
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir]);

  return <div ref={ref} aria-hidden="true" className={`pxt -${tone}`} />;
}