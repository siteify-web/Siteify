"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

/**
 * بریف — the brief page hero: label marker, Morabba display title on one
 * masked line (tail in the site's fire orange), muted subtitle.
 */
export function BriefHero({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".brief__title .line > span", {
          yPercent: 115,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.12,
          delay: 0.15,
        });
        gsap.from(".brief-hero .lbl, .brief__sub", {
          opacity: 0,
          y: 24,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.4,
          stagger: 0.08,
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = title.split(/\s+/).filter(Boolean);
  const mid = Math.ceil(words.length / 2);
  const lineA = words.slice(0, mid).join(" ");
  const lineB = words.slice(mid).join(" ");

  return (
    <section ref={root} className="brief-hero px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[880px]">
        <span className="lbl">{label}</span>
        <h1 className="brief__title">
          <span className="line">
            <span>
              {lineA}
              {lineB && (
                <>
                  {" "}
                  <b className="accent">{lineB}</b>
                </>
              )}
            </span>
          </span>
        </h1>
        <p className="brief__sub">{subtitle}</p>
      </div>
    </section>
  );
}