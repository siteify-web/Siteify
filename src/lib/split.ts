"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations";

/** Split element text into per-word .w spans (recurse through inline tags). */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const build = (node: Node): Node[] => {
    const out: Node[] = [];
    node.childNodes.forEach((ch) => {
      if (ch.nodeType === 3) {
        (ch.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (part === "") return;
          if (/^\s+$/.test(part)) {
            out.push(document.createTextNode(" "));
            return;
          }
          const w = document.createElement("span");
          w.className = "w";
          w.textContent = part;
          out.push(w);
        });
      } else if (ch.nodeType === 1) {
        const clone = (ch as HTMLElement).cloneNode(false) as HTMLElement;
        build(ch).forEach((n) => clone.appendChild(n));
        out.push(clone);
      }
    });
    return out;
  };
  const kids = build(el);
  el.innerHTML = "";
  kids.forEach((n) => el.appendChild(n));
  return Array.from(el.querySelectorAll<HTMLElement>(".w"));
}

/**
 * Word-by-word scroll reveal on [data-words] elements inside the ref scope.
 * Words start dimmed and lighten as you scrub past (reference manifesto/about).
 */
export function useWordScrub<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T | null>,
  opts?: {
    selector?: string;
    start?: string;
    end?: string;
    dim?: number;
    duration?: number;
    stagger?: number;
  }
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sel = opts?.selector ?? "[data-words]";
    const start = opts?.start ?? "top 82%";
    const end = opts?.end ?? "bottom 45%";
    const dim = opts?.dim ?? 0.12;
    const duration = opts?.duration ?? 0.5;
    const stagger = opts?.stagger ?? 0.04;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>(sel).forEach((p) => {
          if (!p.querySelector(".w")) splitWords(p);
          gsap.fromTo(
            p.querySelectorAll(".w"),
            { opacity: dim },
            {
              opacity: 1,
              duration,
              ease: "none",
              stagger,
              scrollTrigger: { trigger: p, start, end, scrub: true },
            }
          );
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [
    ref,
    opts?.selector,
    opts?.start,
    opts?.end,
    opts?.dim,
    opts?.duration,
    opts?.stagger,
  ]);
}

/** Animated count-up for [data-count] elements in the ref scope. */
export function useCountUp<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T | null>
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count) || 0;
          const suf = el.dataset.suffix || "";
          const o = { n: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () =>
              gsap.to(o, {
                n: end,
                duration: 1.4,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = Math.round(o.n) + suf;
                },
              }),
          });
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [ref]);
}