"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { t } from "@/content/copy";

/**
 * Hero — three giant masked lines rise after the preloader pixel burst,
 * the eye tracks the cursor, blinks on its own and glances down while
 * scrolling, the heart beats and a centered dot grid glows behind it all.
 */
export function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroEl = root.current;
    if (!heroEl) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const q = (s: string) =>
          gsap.utils.toArray<HTMLElement>(s, heroEl);

        // ── entrance: from-state, hidden until siteify:hero-in ──
        const rows = q(".idx-box > *");
        const subs = q("[data-idx-fade]");
        const bar = q(".idx-scroll");
        const eye = q(".eye");
        const heart = q(".idx-heart");
        gsap.set(rows, { yPercent: 115 });
        gsap.set(subs, { y: 16, opacity: 0 });
        gsap.set(bar, { y: 24, opacity: 0 });
        gsap.set(eye, { scale: 0.55, opacity: 0 });
        gsap.set(heart, { scale: 0 });

        const enter = gsap
          .timeline({ paused: true })
          .to(rows, {
            yPercent: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
          })
          .to(
            eye,
            { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.7)" },
            0.75
          )
          .to(
            heart,
            { scale: 1, duration: 0.5, ease: "back.out(2)" },
            0.95
          )
          .to(
            subs,
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.08,
            },
            0.6
          )
          .to(bar, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.9);

        const onHeroIn = () => enter.play();
        window.addEventListener("siteify:hero-in", onHeroIn);
        // returning via client navigation: no preloader on screen → play now
        if (!document.querySelector(".preloader")) enter.play();

        // beating heart
        const heartSvg = heroEl.querySelector(".idx-heart svg");
        if (heartSvg) {
          gsap.fromTo(
            heartSvg,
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

        // ── eye: cursor tracking + scroll glance, one merged apply ──
        const socket = heroEl.querySelector(".eye-box");
        const pupil = heroEl.querySelector(".eye-oo");
        let nx = 0;
        let ny = 0;
        let sp = 0;
        const applyLook = () => {
          if (pupil instanceof HTMLElement)
            gsap.to(pupil, {
              x: nx * 30,
              y: ny * 28 + sp * 12,
              duration: 0.4,
              ease: "power2.out",
              overwrite: "auto",
            });
          if (socket instanceof HTMLElement)
            gsap.to(socket, {
              x: nx * 5,
              y: ny * 5 + sp * 4,
              duration: 0.6,
              ease: "power2.out",
              overwrite: "auto",
            });
        };

        // ── random blink (the black .eye-icon behind reads as socket) ──
        const blinkTargets = q(".eye-box, .eye-oo");
        let blinkCall: gsap.core.Tween | null = null;
        const doBlink = () => {
          gsap
            .timeline()
            .to(blinkTargets, {
              scaleY: 0.06,
              duration: 0.07,
              ease: "power2.in",
              transformOrigin: "center",
            })
            .to(blinkTargets, {
              scaleY: 1,
              duration: 0.12,
              ease: "power2.out",
            });
          blinkCall = gsap.delayedCall(gsap.utils.random(3.5, 8), doBlink);
        };
        blinkCall = gsap.delayedCall(gsap.utils.random(3, 6), doBlink);

        // ── eye follows the cursor ──
        const onMove = (e: MouseEvent) => {
          nx = (e.clientX / window.innerWidth) * 2 - 1;
          ny = (e.clientY / window.innerHeight) * 2 - 1;
          applyLook();
        };
        window.addEventListener("mousemove", onMove);

        // scroll progress feeds the same eye apply
        const st = ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            sp = self.progress;
            applyLook();
          },
        });

        // ── live status in the bottom bar ──
        const statusEl = heroEl.querySelector(".idx-status-text");
        let si = 0;
        let rotCall: gsap.core.Tween | null = null;
        const rotate = () => {
          if (statusEl instanceof HTMLElement) {
            gsap
              .timeline()
              .to(statusEl, {
                y: -6,
                opacity: 0,
                duration: 0.28,
                ease: "power2.in",
              })
              .add(() => {
                si = (si + 1) % t.hero.status.length;
                statusEl.textContent = t.hero.status[si];
              })
              .fromTo(
                statusEl,
                { y: 6, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.32, ease: "power2.out" }
              );
          }
          rotCall = gsap.delayedCall(3.5, rotate);
        };
        rotCall = gsap.delayedCall(4, rotate);

        // subtle counter-scroll drift on the lines, mirrored for RTL
        const dir = document.documentElement.dir === "rtl" ? -1 : 1;
        q(".idx-box").forEach((el, i) => {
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
          window.removeEventListener("siteify:hero-in", onHeroIn);
          blinkCall?.kill();
          rotCall?.kill();
          st.kill();
        };
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="hero" aria-label="سایتیفای">
      <div className="idx-grid" aria-hidden="true" />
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
        <span className="idx-scroll__label idx-scroll__status">
          <i className="status-dot" aria-hidden="true" />
          <span className="idx-status-text">{t.hero.status[0]}</span>
        </span>
      </div>
    </section>
  );
}
