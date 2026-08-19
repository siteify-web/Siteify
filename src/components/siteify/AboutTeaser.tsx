"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/animations";
import { useWordScrub, useCountUp } from "@/lib/split";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";

/**
 * دربارهٔ ما (teaser) — the reference about section on grey. Sticky left
 * column with the studio portrait (grayscale, reveal by clip) + rotating
 * badge; right side is word-lit bio paragraphs, the real numbers counting
 * up, and the more-about link.
 */
export function AboutTeaser() {
  const root = useRef<HTMLElement | null>(null);

  useWordScrub(root, {
    selector: "[data-words]",
    start: "top 88%",
    end: "bottom 55%",
    dim: 0.18,
  });

  useCountUp(root);

  useMagnets(root);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".about__left h2 .line > span", {
          yPercent: 115,
          duration: 1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        });
        gsap.from(".about__portraitWrap", {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.1,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: ".about__portraitWrap",
            start: "top 88%",
          },
        });
        gsap.fromTo(
          ".about__portrait img",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".about__portraitWrap",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      className="about px-[var(--pad)]"
      aria-label={t.aboutTeaser.label}
    >
      <span className="lbl">{t.aboutTeaser.label}</span>
      <div className="about__grid">
        <div className="about__left">
          <h2>
            <span className="line">
              <span>{t.aboutTeaser.titleA}</span>
            </span>
            <span className="line">
              <span>
                <span className="o">{t.aboutTeaser.accent}</span> {t.aboutTeaser.titleB}
              </span>
            </span>
          </h2>
          <div className="about__portraitWrap" data-magnet="0.12">
            <figure className="about__portrait">
              <img src="/images/Me.jpeg" alt="سایتیفای — استودیو" loading="lazy" />
              <figcaption>{t.aboutTeaser.label}</figcaption>
            </figure>
            <span className="badge" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path
                    id="badgeCircle"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <circle className="bg" cx="100" cy="100" r="100" />
                <text className="badge__text">
                  <textPath href="#badgeCircle">
                    SITEIFY WEB STUDIO · SITEIFY WEB STUDIO ·
                  </textPath>
                </text>
                <g className="badge__center">
                  <path
                    d="M100 86 L104 96 L114 97 L106 104 L108 114 L100 109 L92 114 L94 104 L86 97 L96 96 Z"
                    fill="#0c0c0c"
                  />
                </g>
              </svg>
            </span>
          </div>
        </div>

        <div className="about__right">
          {t.aboutTeaser.paragraphs.map((p, i) => (
            <p key={i} data-words>
              {p}
            </p>
          ))}
          <div className="stats">
            {t.aboutTeaser.stats.map((s) => (
              <div className="stat-card" key={s.l}>
                <b className="num" data-count={s.n} data-suffix={s.suffix}>
                  0
                </b>
                <small>{s.l}</small>
              </div>
            ))}
          </div>
          <div className="about__more">
            <Link href="/about/" className="btnAll -ink">
              {t.aboutTeaser.link} <b>←</b>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}