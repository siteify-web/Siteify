"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "@/lib/animations";
import { t } from "@/content/copy";
import { useWipe } from "@/lib/wipe";
import { PixelStrip } from "@/components/siteify/PixelStrip";

const toWebp = (src: string) => src.replace(/\.jpg$/, ".webp");
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[+d]);

/**
 * فهرست کارها — the reference work index: oversized rows with an index,
 * name, a clip-revealed thumbnail on hover, category and year, then the
 * talk CTA.
 */
export function WorkIndex() {
  const root = useRef<HTMLElement | null>(null);
  const wipe = useWipe();
  const router = useRouter();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".windex__head h1", {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          delay: 0.1,
        });
        gsap.from(".wirow", {
          y: 44,
          opacity: 0,
          stagger: 0.08,
          duration: 0.85,
          ease: "power3.out",
          delay: 0.2,
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const onNav = (e: React.MouseEvent<HTMLElement>) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(
      'a[href^="/"]'
    );
    if (!a || a.target === "_blank") return;
    e.preventDefault();
    const href = a.getAttribute("href")!;
    wipe?.(t.cursor.readCase, () => router.push(href));
  };

  return (
    <section ref={root} className="windex" onClick={onNav} aria-label={t.work.label}>
      <div className="windex__head">
        <span className="windex__head-top">
          <span className="lbl">{t.work.label}</span>
          <span className="windex__count num">
            {toFa(t.work.projects.length).padStart(2, "۰")} پروژه
          </span>
        </span>
        <h1>{t.work.title}</h1>
      </div>
      <div>
        {t.work.projects.map((p) => (
          <a key={p.slug} className="wirow" href={`/work/${p.slug}/`} data-cursor={t.cursor.readCase}>
            <span className="wirow__idx num">{p.no}</span>
            <span className="wirow__name">
              <span className="wirow__name-t">
                {p.titleFa}
                <span className="wirow__name-ghost" aria-hidden="true">
                  {p.titleFa}
                </span>
              </span>
              <small className="wirow__sub" dir="ltr">
                {p.title}
              </small>
            </span>
            <span className="wirow__thumb">
              <span className="win">
                <span className="win__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <Image
                  src={toWebp(p.image)}
                  alt={`${p.title} — پیش‌نمایش`}
                  fill
                  sizes="(max-width: 820px) 86vw, 280px"
                  style={{ objectFit: "cover" }}
                />
              </span>
            </span>
            <span className="wirow__cat">{p.category}</span>
            <span className="wirow__year num">{p.year}</span>
            <span className="wirow__cta" aria-hidden="true">
              ←
            </span>
          </a>
        ))}
      </div>

      <PixelStrip tone="toBlack" dir="up" />

      <div className="windex__cta">
        <a className="btnAll" href="/contact/" data-cursor-ring>
          {t.work.ctaLabel} <b>{t.work.cta}</b>
        </a>
      </div>
    </section>
  );
}