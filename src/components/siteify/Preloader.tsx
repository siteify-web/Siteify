"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations";
import { buildPixelGrid } from "@/lib/pixels";
import { t } from "@/content/copy";
import { LogoMark } from "./LogoMark";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[+d]);

/**
 * Loader — the reference intro: the logo fills orange from the bottom while
 * a percentage counter runs, then a pixel burst dissolves the screen and
 * the hero animates in. Skipped for reduced motion and repeat visits.
 */
export function Preloader({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      sessionStorage.getItem("siteify-loaded") === "1";
    const hero = () =>
      window.dispatchEvent(new CustomEvent("siteify:hero-in"));
    if (skip) {
      hero();
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    const grid = gridRef.current;
    const cells = grid ? buildPixelGrid(grid, { cols: 100, rows: 100 }) : [];
    const o = { n: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("siteify-loaded", "1");
        setDone(true);
      },
    });
    tl.to(o, {
      n: 100,
      duration: 2.4,
      ease: "power3.inOut",
      onUpdate() {
        const n = Math.round(o.n);
        if (pctRef.current) pctRef.current.textContent = toFa(n);
        if (fillRef.current)
          fillRef.current.style.clipPath = `inset(${100 - n}% 0 0 0)`;
      },
    })
      .to(
        {},
        { duration: 0.4 }
      )
      .to(".preloader__logo", {
        scale: 1.05,
        duration: 0.4,
        ease: "power2.out",
      })
      .set(cells, { opacity: 1 })
      .set(root.current, { background: "transparent" })
      .set(".preloader__logo,.preloader__pct,.preloader__tag", { opacity: 0 })
      .add(hero)
      .to(
        cells,
        {
          opacity: 0,
          duration: 0.02,
          stagger: { amount: 0.9, from: "random" },
        },
        "<.05"
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
      {children}
      {!done && (
        <div ref={root} className="preloader" aria-hidden="true">
<div className="preloader__logo">
          <div className="base">
            <LogoMark />
          </div>
          <div ref={fillRef} className="fillwrap">
            <LogoMark />
          </div>
        </div>
          <span ref={pctRef} className="preloader__pct num">
            ۰<sup>%</sup>
          </span>
          <span className="preloader__tag label">{t.preloader.label}</span>
          <div ref={gridRef} className="preloader__grid" />
        </div>
      )}
    </>
  );
}