"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

/**
 * BrowserSwap — a macOS Safari frame showing the manifesto's point in motion:
 * a lifeless template skeleton crumbles block by block on scroll, and a
 * siteify-built page (orange, tailored) takes its place.
 */
export function BrowserSwap() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const skel = gsap.utils.toArray<HTMLElement>("[data-skel]");
        gsap.set(skel, { willChange: "transform" });

        const tl = gsap.timeline({
          defaults: { ease: "power2.in" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "bottom 45%",
            scrub: true,
          },
        });
        // skeleton collapses: short fall, slight tilt, fade — no cartoon spin
        tl.to(skel, {
          rotation: (i) => (i % 2 ? -5 : 5),
          y: 34,
          opacity: 0,
          duration: 0.6,
          stagger: 0.11,
        });
        // crossfade the frame contents instead of a hard visibility cut
        tl.fromTo(
          ".brow__site",
          { opacity: 0 },
          { opacity: 1, duration: 0.18, ease: "none" },
          "-=0.25"
        );
        // the built page assembles: nav, kicker, title unmasks, then copy + actions
        tl.fromTo(
          ".brow__site-nav",
          { y: 12 },
          { y: 0, duration: 0.35, ease: "power3.out" },
          "<0.05"
        );
        tl.fromTo(
          ".brow__site-kicker",
          { y: 10 },
          { y: 0, duration: 0.35, ease: "power3.out" },
          "<0.1"
        );
        tl.fromTo(
          ".brow__site-title .line > span",
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power4.out",
          },
          "<0.05"
        );
        tl.fromTo(
          ".brow__site-visual",
          { y: 16, opacity: 0, rotation: -5 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "<0.1"
        );
        tl.fromTo(
          ".brow__site-actions",
          { y: 12 },
          { y: 0, duration: 0.4, ease: "power3.out" },
          "<0.15"
        );
        tl.fromTo(
          ".brow__site-stats",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
          "<0.12"
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="brow" aria-hidden="true">
      <div className="brow__bar">
        <span className="brow__dot brow__dot--r" />
        <span className="brow__dot brow__dot--y" />
        <span className="brow__dot brow__dot--g" />
      </div>
      <div className="brow__body">
        {/* template skeleton — the lifeless boilerplate */}
        <div className="brow__skel">
          <div className="sk sk--nav" data-skel>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="sk sk--hero" data-skel />
          <div className="sk sk--line" data-skel />
          <div className="sk sk--cols" data-skel>
            <i />
            <i />
            <i />
          </div>
          <div className="sk sk--dots" data-skel>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>

        {/* the siteify-built page */}
        <div className="brow__site">
          <div className="brow__site-nav">
            <span className="brow__site-logo">
              <i aria-hidden="true" />
              سایتیفای
            </span>
            <span className="brow__site-links">
              <b>کارها</b>
              <b>دربارهٔ ما</b>
              <b>تماس</b>
            </span>
          </div>
          <div className="brow__site-hero">
            <div className="brow__site-row">
              <div className="brow__site-copy">
                <span className="brow__site-kicker">لندینگ‌پیج اختصاصی</span>
                <h3 className="brow__site-title">
                  <span className="line">
                    <span>
                      فرمِ <em className="o">مخصوصِ</em>
                    </span>
                  </span>
                  <span className="line">
                    <span>برندِ تو</span>
                  </span>
                </h3>
              </div>
              <div className="brow__site-visual">
                <svg viewBox="0 0 116 92" fill="none" aria-hidden="true">
                  <path
                    d="M8 80 C44 80 36 14 66 14 C96 14 84 70 108 70"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 14 L44 30"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  <path
                    d="M66 14 L90 3"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  <circle cx="44" cy="30" r="4" fill="currentColor" opacity="0.5" />
                  <circle cx="90" cy="3" r="4" fill="currentColor" opacity="0.5" />
                  <rect x="3.5" y="75.5" width="9" height="9" fill="currentColor" />
                  <rect
                    x="61.5"
                    y="9.5"
                    width="9"
                    height="9"
                    style={{ fill: "var(--black-2)" }}
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <rect x="103.5" y="65.5" width="9" height="9" fill="currentColor" />
                </svg>
              </div>
            </div>
            <div className="brow__site-actions">
              <span className="brow__site-cta">
                <span />
                شروع
              </span>
              <span className="brow__site-more">
                نمونه‌کار
                <span className="arr" aria-hidden="true">
                  ←
                </span>
              </span>
            </div>
          </div>
          <div className="brow__site-stats">
            <div>
              <b>۱۵+</b>
              <small>پروژه</small>
            </div>
            <div>
              <b>۳۱۲٪+</b>
              <small>رشد تبدیل</small>
            </div>
            <div>
              <b>۱۴</b>
              <small>روز تا لانچ</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
