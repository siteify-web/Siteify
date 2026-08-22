"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "@/lib/animations";
import { useWordScrub, useCountUp } from "@/lib/split";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { PixelStrip } from "./PixelStrip";
import { Services } from "./Services";
import { BadgeRing } from "./BadgeRing";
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

  // Both marquee strips move at the same calm speed (px/s) — the loop travels
  // half the strip, so duration scales with the measured strip width.
  useEffect(() => {
    const SPEED = 50;
    const setDurations = () => {
      root.current?.querySelectorAll<HTMLElement>(".mq__in").forEach((el) => {
        const dur = el.offsetWidth / 2 / SPEED;
        el.style.animationDuration = `${dur}s`;
      });
    };
    setDurations();
    document.fonts?.ready?.then(setDurations).catch(() => {});
    window.addEventListener("resize", setDurations);
    return () => window.removeEventListener("resize", setDurations);
  }, []);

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

  const renderMarquee = (items: { t: string; ghost?: boolean; orange?: boolean }[]) => (
    <>
      {Array.from({ length: 6 }, () => items)
        .flat()
        .map((w, i) => (
          <b
            key={i}
            className={`${w.ghost ? "-ghost" : ""} ${w.orange ? "-orange" : ""}`}
          >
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
          <div className="ahero__meta">
            <span>تهران، ایران</span>
            <i>·</i>
            <span>دو پروژه در ماه</span>
            <i>·</i>
            <span>پاسخ ۴۸ ساعته</span>
          </div>
        </div>
        <div className="ahero__right">
          <div className="about__portraitWrap" data-magnet="0.1">
            <figure className="about__portrait">
              <img id="aPortrait" src="/images/Me.jpeg" alt="سایتیفای — استودیو" />
            </figure>
            <BadgeRing />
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
            {t.aboutPage.abio.paragraphs.map((p, i) => {
              const isFirst = i === 0;
              const content = isFirst && p.includes("جزئیات واقعاً مهم است") ? (
                <>
                  {p.split("جزئیات واقعاً مهم است")[0]}
                  <em className="o">جزئیات واقعاً مهم است</em>
                  {p.split("جزئیات واقعاً مهم است")[1]}
                </>
              ) : i === 1 && p.includes("فکرِ پشت آن است") ? (
                <>
                  {p.split("فکرِ پشت آن است")[0]}
                  <em className="o">فکرِ پشت آن است</em>
                  {p.split("فکرِ پشت آن است")[1]}
                </>
              ) : (
                p
              );
              return (
                <React.Fragment key={i}>
                  <p data-words>{content}</p>
                  {i === 0 && (
                    <blockquote className="abio__quote">
                      جزئیاتِ درست، زبانِ طراحی است.
                    </blockquote>
                  )}
                </React.Fragment>
              );
            })}
            <div className="dossier">
              {t.aboutPage.abio.dossier.map((d) => (
                <div key={d.k}>
                  <small>{d.k}</small>
                  <b>{d.v}</b>
                </div>
              ))}
            </div>
            <span className="abio__sign">— Siteify</span>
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
          {t.aboutPage.stats.map((s, i) => (
            <div className={`stat-card ${i === 1 ? "-accent" : ""}`} key={s.l}>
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
        <div className="acta__head">
          <span className="lbl">{t.aboutPage.acta.label}</span>
          <span className="acta__avail">
            <i />
            الان پذیرای پروژهٔ جدیدیم
          </span>
        </div>
        <a className="acta__roll roll" href="/contact/" data-magnet="0.06">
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