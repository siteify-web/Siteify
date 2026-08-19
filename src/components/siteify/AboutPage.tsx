"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "@/lib/animations";
import { useWordScrub, useCountUp } from "@/lib/split";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { PixelStrip } from "./PixelStrip";
import { Services } from "./Services";
import { useWipe } from "@/lib/wipe";

/**
 * دربارهٔ ما — the reference about page: portrait hero, two counter-running
 * marquees, the word-lit story with a dossier, the principles accordion on
 * grey with counting stats, and the talk CTA.
 */
export function AboutPage() {
  const root = useRef<HTMLDivElement | null>(null);
  const wipe = useWipe();
  const router = useRouter();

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
        gsap.from(".ahero h1 .line > span", {
          yPercent: 115,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.09,
          delay: 0.15,
        });
        gsap.from(".ahero__intro,.ahero .lbl", {
          opacity: 0,
          y: 24,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.4,
          stagger: 0.08,
        });
        gsap.from(".ahero__right .about__portraitWrap", {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.1,
          ease: "power4.inOut",
          delay: 0.3,
        });
        gsap.fromTo(
          "#aPortrait",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".ahero__right",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
        gsap.from(".dossier div", {
          y: 26,
          opacity: 0,
          stagger: 0.06,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".dossier", start: "top 90%" },
        });
        gsap.from(".acta", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".acta", start: "top 85%" },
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
    const href = a.getAttribute("href")!;
    if (href === "#") return;
    e.preventDefault();
    wipe?.(t.cursor.nextUp, () => router.push(href));
  };

  const renderMarquee = (items: { t: string; ghost?: boolean }[]) => (
    <>
      {[...items, ...items].map((w, i) => (
        <b key={i} className={w.ghost ? "-ghost" : ""}>
          {w.t}
        </b>
      ))}
    </>
  );

  return (
    <div ref={root} onClick={onNav}>
      <section className="ahero" aria-label={t.aboutPage.ahero.label}>
        <div>
          <span className="lbl">{t.aboutPage.ahero.label}</span>
          <h1>
            <span className="line">
              <span>{t.aboutPage.ahero.titleA}</span>
            </span>
            <span className="line">
              <span>
                <em className="o" style={{ fontStyle: "normal" }}>
                  {t.aboutPage.ahero.accent}
                </em>{" "}
                {t.aboutPage.ahero.titleB}
              </span>
            </span>
          </h1>
          <p className="ahero__intro">{t.aboutPage.ahero.intro}</p>
        </div>
        <div className="ahero__right">
          <div className="about__portraitWrap" data-magnet="0.1">
            <figure className="about__portrait">
              <img id="aPortrait" src="/images/Me.jpeg" alt="سایتیفای — استودیو" />
            </figure>
            <span className="badge" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path
                    id="badgeCircle2"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <circle className="bg" cx="100" cy="100" r="100" />
                <text className="badge__text">
                  <textPath href="#badgeCircle2">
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
      </section>

      <div className="mq" aria-hidden="true">
        <div className="mq__in">{renderMarquee(t.aboutPage.marquee.a)}</div>
      </div>
      <div className="mq -rev" aria-hidden="true">
        <div className="mq__in">{renderMarquee(t.aboutPage.marquee.b)}</div>
      </div>

      <section className="abio px-[var(--pad)]">
        <span className="lbl">{t.aboutPage.abio.label}</span>
        <div className="abio__grid">
          <h2>{t.aboutPage.abio.title}</h2>
          <div className="abio__copy">
            {t.aboutPage.abio.paragraphs.map((p, i) => (
              <p key={i} data-words>
                {p}
              </p>
            ))}
            <div className="dossier">
              {t.aboutPage.abio.dossier.map((d) => (
                <div key={d.k}>
                  <small>{d.k}</small>
                  <b>{d.v}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PixelStrip tone="toGrey" dir="up" />

      <Services
        label={t.aboutPage.principles.label}
        title={t.aboutPage.principles.title}
      />
      <div className="services px-[var(--pad)]" style={{ paddingTop: 0 }}>
        <div className="stats">
          {t.aboutPage.stats.map((s) => (
            <div className="stat-card" key={s.l}>
              <b className="num" data-count={s.n} data-suffix={s.suffix}>
                0
              </b>
              <small>{s.l}</small>
            </div>
          ))}
        </div>
      </div>

      <PixelStrip tone="toBlack" dir="down" />

      <section className="acta">
        <span className="lbl">{t.aboutPage.acta.label}</span>
        <a className="acta__roll roll" href={`mailto:${t.footer.email}`} data-magnet="0.06">
          <span className="roll__in">
            <span className="roll__a">{t.aboutPage.acta.talk}</span>
            <span className="roll__b">{t.aboutPage.acta.talk}</span>
          </span>
        </a>
        <div className="acta__links">
          <a className="btnAll" href="/work/" data-cursor-ring>
            {t.aboutPage.acta.workBtn} <b>{t.aboutPage.acta.workBtnCount}</b>
          </a>
          <a className="btnAll" href={`mailto:${t.footer.email}`} dir="ltr" data-cursor-ring>
            {t.aboutPage.acta.emailBtn} <b>↗</b>
          </a>
        </div>
      </section>
    </div>
  );
}