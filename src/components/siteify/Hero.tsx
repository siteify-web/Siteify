"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import { t } from "@/content/copy";

/**
 * Hero — a rogidsgn-style opening: three giant stacked lines that rise in
 * from below after the preloader, an eye that tracks the cursor inside line 2
 * and a beating heart in line 3, brand + scroll cue at the bottom.
 */
export function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // beating heart
        const heart = root.current?.querySelector(".idx-heart svg");
        if (heart) {
          gsap.fromTo(
            heart,
            { scale: 1 },
            {
              scale: 1.18,
              duration: 0.28,
              yoyo: true,
              repeat: -1,
              ease: "power2.inOut",
              transformOrigin: "center",
            }
          );
        }

        // eye follows the cursor (reference: pupil ±30% X / ±28% Y, socket ±5%)
        const socket = root.current?.querySelector(".eye-box");
        const pupil = root.current?.querySelector(".eye-oo");
        const onMove = (e: MouseEvent) => {
          if (!(socket instanceof HTMLElement) || !(pupil instanceof HTMLElement))
            return;
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          gsap.to(pupil, {
            x: nx * 30,
            y: ny * 28,
            duration: 0.4,
            ease: "power2.out",
          });
          gsap.to(socket, {
            x: nx * 5,
            y: ny * 5,
            duration: 0.6,
            ease: "power2.out",
          });
        };
        window.addEventListener("mousemove", onMove);

        // subtle counter-scroll drift on the lines, mirrored for RTL
        const dir = document.documentElement.dir === "rtl" ? -1 : 1;
        const heroEl = root.current;
        gsap.utils.toArray<HTMLElement>(".idx-box").forEach((el, i) => {
          const drift = [-4, 3, -2][i] ?? 0;
          gsap.to(el, {
            xPercent: drift * dir,
            ease: "none",
            scrollTrigger: {
              trigger: heroEl,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        return () => {
          window.removeEventListener("mousemove", onMove);
        };
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="hero" aria-label="سایتیفای">
      <div className="idx">
        {/* line 1 — سایتی می‌سازیم */}
        <div className="idx-item _01">
          <div className="idx-sub _01" data-idx-fade>
            {t.hero.sub1}
          </div>
          <div className="idx-box _01">
            <h1 className="idx-t-t1 _01">
              {t.hero.words1.map((w, i) => (
                <span key={i} className="idx-w" data-w={i}>
                  {w}
                </span>
              ))}
            </h1>
          </div>
        </div>

        {/* line 2 — که عمداً [eye] شبیه */}
        <div className="idx-item _02">
          <div className="idx-box _02">
            <div className="idx-t-all _02">
              <h1 className="idx-t-t1">
                {t.hero.words2a.map((w, i) => (
                  <span key={i} className="idx-w idx-w--min" data-w={i}>
                    {w}
                  </span>
                ))}
              </h1>
              <span className="eye" aria-hidden="true">
                <span className="eye-icon" />
                <span className="eye-box">
                  <span className="eye-oo">
                    <span className="eye-oooo" />
                  </span>
                </span>
              </span>
              <h1 className="idx-t-t1">
                {t.hero.words2b.map((w, i) => (
                  <span key={i} className="idx-w" data-w={i}>
                    {w}
                  </span>
                ))}
              </h1>
            </div>
          </div>
          <div className="idx-sub _02" data-idx-fade>
            {t.hero.sub2}
          </div>
        </div>

        {/* line 3 — هیچ [heart] سایتی نیست */}
        <div className="idx-item _03">
          <div className="idx-box _03">
            <h1 className="idx-t-t2">
              <span className="idx-w text-orange">{t.hero.accentWord}</span>
              <span className="idx-heart" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
                  <path d="M12 21s-7.5-4.9-10-9.2C.4 8.6 2 4.9 5.4 4.2c1.7-.4 3.5.1 4.6 1.4L12 7.8l2-2.2c1.1-1.3 2.9-1.8 4.6-1.4 3.4.7 5 4.4 3.4 7.6C19.5 16.1 12 21 12 21z" />
                </svg>
              </span>
              {t.hero.words3.map((w, i) => (
                <span key={i} className="idx-w idx-w--min" data-w={i}>
                  {w}
                </span>
              ))}
            </h1>
          </div>
          <div className="idx-sub _03" data-idx-fade>
            {t.hero.sub3}
          </div>
        </div>
      </div>

      <div className="idx-scroll">
        <span className="idx-scroll__label">{t.hero.brand}</span>
        <div className="scroll-downs" aria-hidden="true">
          <div className="mousey">
            <div className="scroller" />
          </div>
        </div>
        <span className="idx-scroll__label">{t.hero.tagline}</span>
      </div>
    </section>
  );
}