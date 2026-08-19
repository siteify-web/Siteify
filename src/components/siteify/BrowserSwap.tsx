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
        const site = gsap.utils.toArray<HTMLElement>("[data-site]");
        gsap.set(skel, { willChange: "transform" });

        const tl = gsap.timeline({
          defaults: { ease: "power3.in" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "bottom 35%",
            scrub: 1,
          },
        });
        tl.to(skel, {
          rotation: (i) => (i % 2 ? -8 : 8),
          y: 34,
          opacity: 0,
          duration: 0.6,
          stagger: 0.14,
        });
        tl.set(".brow__skel", { visibility: "hidden" }, "-=.1");
        tl.set(".brow__site", { visibility: "visible", opacity: 1 }, "<");
        tl.fromTo(
          site,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.09, ease: "power3.out" },
          "<"
        );

        return () => {
          gsap.killTweensOf("[data-skel], [data-site]");
        };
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
          <div className="brow__site-nav" data-site>
            <span className="brow__site-logo">سایتیفای</span>
            <span className="brow__site-links">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="brow__site-hero">
            <h3 className="brow__site-title" data-site>
              فرمِ <em className="o">مخصوصِ</em>
              <br />
              برندِ تو
            </h3>
            <span className="brow__site-cta" data-site>
              <span />
              شروع
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
