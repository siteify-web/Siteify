"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations";
import { SOCIALS } from "@/lib/site";
import { getLenis } from "@/lib/lenis";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { LogoMark } from "./LogoMark";
import { useWipe } from "@/lib/wipe";

const SITEMAP = [
  { href: "/work/", label: "کارها", no: "۰۱" },
  { href: "/about/", label: "دربارهٔ ما", no: "۰۲" },
  { href: "/#services", label: "خدمات", no: "۰۳" },
  { href: "/brief/", label: "بریف", no: "۰۴" },
];

/**
 * فوتر — the closing CTA. The giant talk line rolls up on hover, and the
 * brief CTA below routes to the brief page (not a raw mailto — more
 * professional funnel). The faint wordmark recedes behind.
 */
export function Footer() {
  const wipe = useWipe();
  const router = useRouter();
  const root = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");
  useMagnets(root);

  const backTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onNav = (e: React.MouseEvent<HTMLElement>) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(
      'a[href^="/"]'
    );
    if (!a || a.target === "_blank") return;
    const href = a.getAttribute("href")!;
    if (href === "#" || href.startsWith("/#")) return;
    e.preventDefault();
    wipe?.(t.cursor.nextUp, () => router.push(href));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.footer.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the address itself is visible */
    }
  };

  /* entrance: masked roll + staggered meta, and the wordmark receding */
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".foot__cta .lbl", {
          y: 16,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 92%" },
        });
        gsap.from(".roll__a, .roll__b", {
          yPercent: 115,
          duration: 1,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: root.current, start: "top 92%" },
        });
        gsap.from(".foot__brief, .foot__mail", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 92%" },
        });
        gsap.from(".foot__meta .grp", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
        gsap.from(".foot__bar", {
          y: 16,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 95%" },
        });
        gsap.fromTo(
          ".foot__logo",
          { yPercent: 8, opacity: 0.045 },
          {
            yPercent: -8,
            opacity: 0.11,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  /* tehran clock — updates every 30s */
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      ref={root}
      id="footer"
      className="foot"
      aria-label="فوتر"
      onClick={onNav}
    >
      <div className="px-[var(--pad)]">
        <div className="foot__cta">
          <a
            href="/contact/"
            className="foot__talk"
            data-cursor-ring
            data-magnet="0.06"
          >
            <span className="lbl">{t.footer.label}</span>
            <span className="roll">
              <span className="roll__in">
                <span className="roll__a">{t.footer.talk}</span>
                <span className="roll__b">{t.footer.talkHover}</span>
              </span>
            </span>
          </a>

          <a
            href="/brief/"
            className="foot__brief"
            data-cursor-ring
            data-magnet="0.15"
          >
            <b>{t.footer.briefCta}</b>
            <i>←</i>
          </a>

          <div className="foot__mail">
            <small>{t.footer.emailLabel}</small>
            <a
              href={`mailto:${t.footer.email}`}
              dir="ltr"
              data-cursor-ring
              data-magnet="0.06"
            >
              {t.footer.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={copied ? "-ok" : ""}
              aria-label="کپی ایمیل"
            >
              {copied ? "کپی شد ✓" : "کپی"}
            </button>
          </div>
        </div>

        <div className="foot__meta">
          <div className="grp">
            <small>{t.footer.sitemap}</small>
            {SITEMAP.map((l) => (
              <a key={l.href} href={l.href} className="foot__link">
                <span className="foot__no">{l.no}</span>
                <span>{l.label}</span>
                <i className="arr" aria-hidden="true">
                  ←
                </i>
              </a>
            ))}
          </div>
          <div className="grp">
            <small>{t.footer.elsewhere}</small>
            {SOCIALS.map((s) => (
              <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
          <div className="grp">
            <small>{t.footer.status}</small>
            <span className="foot__status">
              <i className="status-dot" aria-hidden="true" />
              {t.footer.statusValue}
            </span>
            <span className="foot__status-note">{t.footer.statusNote}</span>
          </div>
        </div>

        <div className="foot__totop">
          <button
            onClick={backTop}
            className="toTop"
            data-magnet="0.3"
            aria-label={t.footer.backTop}
          >
            <span>↑</span>
          </button>
        </div>

        <div className="foot__bar">
          <span>{t.footer.bottomLeft}</span>
          <span dir="ltr">
            {t.footer.bottomMid}
            {clock ? ` · ${clock}` : ""}
          </span>
          <span>{t.footer.bottomRight}</span>
        </div>
      </div>

      {/* the wordmark receding down the street */}
      <div className="foot__logo" aria-hidden="true">
        <LogoMark />
      </div>
    </footer>
  );
}
