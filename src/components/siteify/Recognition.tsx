"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import { t } from "@/content/copy";

/**
 * افتخارات — the reference recognition rows: name, detail, orange dot, with
 * an orange sweep filling the row on hover. Rows rise in on scroll.
 */
export function Recognition() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".rrow", {
          y: 34,
          opacity: 0,
          stagger: 0.07,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 88%" },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="recog px-[var(--pad)]" id="recog">
      <div className="recog__head">
        <span className="lbl">{t.recognition.label}</span>
        <span className="lbl -plain">{t.recognition.sub}</span>
      </div>
      <div>
        {t.recognition.awards.map((a) => (
          <div key={a.name} className="rrow">
            <span className="rrow__name">{a.name}</span>
            <span className="rrow__for">{a.detail}</span>
            <span className="rrow__dot" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}