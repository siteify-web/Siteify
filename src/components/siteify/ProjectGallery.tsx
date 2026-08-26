"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { getLenis } from "@/lib/lenis";

type Props = {
  images: string[];
  alt: string;
};

export function ProjectGallery({ images, alt }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const slides = images.length ? images : [];
  const display = slides.length <= 2 ? [...slides, ...slides, ...slides] : slides;
  const total = display.length;

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    if (!root || !rail) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let isDown = false;
    let startX = 0;
    let baseX = 0;
    let curX = 0;
    let vel = 0;
    let lastX = 0;
    let lastT = 0;

    const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
    const bounds = () => {
      const max = 0;
      const min = Math.min(0, root.clientWidth - rail.scrollWidth);
      return { min, max };
    };
    const apply = (x: number, progress = true) => {
      curX = x;
      gsap.set(rail, { x });
      // update index
      const figures = Array.from(rail.children) as HTMLElement[];
      let bestIdx = 0;
      let best = Infinity;
      for (let i = 0; i < figures.length; i++) {
        const fig = figures[i];
        const cand = clamp(root.clientWidth / 2 - (fig.offsetLeft + fig.offsetWidth / 2), bounds().min, bounds().max);
        const d = Math.abs(cand - x);
        if (d < best) {
          best = d;
          bestIdx = i;
        }
      }
      setIndex(bestIdx);
    };

    // parallax on images — respect reduced-motion
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const imgs = rail.querySelectorAll("img");
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              end: "bottom 15%",
              scrub: true,
            },
          }
        );
      });
    }

    const onDown = (e: PointerEvent) => {
      isDown = true;
      startX = e.clientX;
      baseX = curX;
      vel = 0;
      lastX = e.clientX;
      lastT = performance.now();
      (e.target as Element).setPointerCapture(e.pointerId);
      rail.classList.add("-dragging");
      root.classList.add("-dragging");
      getLenis()?.stop();
      gsap.killTweensOf(rail);
    };

    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      const now = performance.now();
      const dx = e.clientX - startX;
      const { min, max } = bounds();
      let next = baseX + dx;
      if (next > max) next = max + (next - max) * 0.35;
      if (next < min) next = min + (next - min) * 0.35;
      apply(next);
      const dt = now - lastT;
      if (dt > 0) vel = (e.clientX - lastX) / dt;
      lastX = e.clientX;
      lastT = now;
      e.preventDefault();
    };

    const onUp = (e: PointerEvent) => {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove("-dragging");
      root.classList.remove("-dragging");
      getLenis()?.start();
      const { min, max } = bounds();
      const dragDist = e.clientX - startX;
      const absDist = Math.abs(dragDist);
      const figures = Array.from(rail.children) as HTMLElement[];
      let curIdx = 0;
      let bestCur = Infinity;
      for (let i = 0; i < figures.length; i++) {
        const fig = figures[i];
        const cand = clamp(root.clientWidth / 2 - (fig.offsetLeft + fig.offsetWidth / 2), min, max);
        const d = Math.abs(cand - curX);
        if (d < bestCur) {
          bestCur = d;
          curIdx = i;
        }
      }
      let targetIdx = curIdx;
      const velAbs = Math.abs(vel);
      if (velAbs > 0.22) targetIdx = vel < 0 ? curIdx + 1 : curIdx - 1;
      else if (absDist > 28) targetIdx = dragDist < 0 ? curIdx + 1 : curIdx - 1;
      else if (velAbs > 0.08 && absDist > 8) targetIdx = dragDist < 0 ? curIdx + 1 : curIdx - 1;
      targetIdx = clamp(targetIdx, 0, figures.length - 1);
      let target: number;
      if (absDist < 6 && velAbs < 0.08) {
        target = curX;
      } else {
        const fig = figures[targetIdx];
        target = clamp(root.clientWidth / 2 - (fig.offsetLeft + fig.offsetWidth / 2), min, max);
        const inertiaBoost = clamp(vel * 80, -120, 120);
        target = clamp(target + inertiaBoost * 0.12, min, max);
        let best = target;
        let bestDist2 = Infinity;
        for (const f of figures) {
          const cand = clamp(root.clientWidth / 2 - (f.offsetLeft + f.offsetWidth / 2), min, max);
          const d = Math.abs(cand - target);
          if (d < bestDist2) {
            bestDist2 = d;
            best = cand;
          }
        }
        target = best;
      }
      const dist = Math.abs(target - curX);
      const dur = clamp(dist / 1100, 0.55, 1.05);
      gsap.to(rail, {
        x: target,
        duration: dur,
        ease: "expo.out",
        onUpdate() {
          curX = gsap.getProperty(rail, "x") as number;
          // update index live
          let bIdx = 0;
          let bBest = Infinity;
          for (let i = 0; i < figures.length; i++) {
            const cand = clamp(root.clientWidth / 2 - (figures[i].offsetLeft + figures[i].offsetWidth / 2), min, max);
            if (Math.abs(cand - curX) < bBest) {
              bBest = Math.abs(cand - curX);
              bIdx = i;
            }
          }
          setIndex(bIdx);
        },
      });
    };

    rail.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const ro = new ResizeObserver(() => {
      const { min, max } = bounds();
      apply(clamp(curX, min, max));
    });
    ro.observe(root);
    ro.observe(rail);
    // keyboard navigation
    root.tabIndex = 0;
    root.setAttribute("role", "region");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const figures = Array.from(rail.children) as HTMLElement[];
      let curIdx = 0;
      let best = Infinity;
      for (let i = 0; i < figures.length; i++) {
        const cand = clamp(root.clientWidth / 2 - (figures[i].offsetLeft + figures[i].offsetWidth / 2), bounds().min, bounds().max);
        if (Math.abs(cand - curX) < best) {
          best = Math.abs(cand - curX);
          curIdx = i;
        }
      }
      const dir = e.key === "ArrowLeft" ? 1 : -1; // RTL visual: ArrowLeft = next
      const nextIdx = clamp(curIdx + dir, 0, figures.length - 1);
      const fig = figures[nextIdx];
      const target = clamp(root.clientWidth / 2 - (fig.offsetLeft + fig.offsetWidth / 2), bounds().min, bounds().max);
      gsap.to(rail, {
        x: target,
        duration: 0.7,
        ease: "power3.out",
        onUpdate() {
          curX = gsap.getProperty(rail, "x") as number;
          let bIdx = 0;
          let bBest = Infinity;
          for (let i = 0; i < figures.length; i++) {
            const cand2 = clamp(root.clientWidth / 2 - (figures[i].offsetLeft + figures[i].offsetWidth / 2), bounds().min, bounds().max);
            if (Math.abs(cand2 - curX) < bBest) {
              bBest = Math.abs(cand2 - curX);
              bIdx = i;
            }
          }
          setIndex(bIdx);
        },
      });
    };
    root.addEventListener("keydown", onKey);

    const onResize = () => {
      const { min, max } = bounds();
      apply(clamp(curX, min, max));
    };
    window.addEventListener("resize", onResize);
    const preventDrag = (e: DragEvent) => e.preventDefault();
    rail.addEventListener("dragstart", preventDrag);
    return () => {
      rail.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      root.removeEventListener("keydown", onKey);
      ro.disconnect();
      rail.removeEventListener("dragstart", preventDrag);
    };
  }, []);

  const fa = (n: number) => n.toLocaleString("fa-IR");

  return (
    <section className="case__gallery-wrap">
      <div className="case__gallery-head">
        <span className="lbl">گالری پروژه</span>
        <span className="case__gallery-count num">
          {fa(index + 1)} / {fa(total)}
        </span>
      </div>
      <div ref={rootRef} className="case__gallery" data-gallery-root dir="ltr" aria-label="گالری پروژه">
        <div ref={railRef} className="case__gallery-rail" dir="ltr">
        {display.map((src, i) => (
          <figure key={i} className="case__gallery-card" data-gallery-card>
            <Image src={src} alt={i === 0 ? alt : ""} fill sizes="(max-width: 640px) 86vw, 58vw" style={{ objectFit: "cover" }} draggable={false} />
          </figure>
        ))}
        </div>
      </div>
    </section>
  );
}
