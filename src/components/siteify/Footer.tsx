"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { SOCIALS } from "@/lib/site";
import { getLenis } from "@/lib/lenis";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { LogoMark } from "./LogoMark";
import { useWipe } from "@/lib/wipe";

/**
 * فوتر — the closing CTA. The giant talk line rolls up on hover, and the
 * brief CTA below routes to the brief page (not a raw mailto — more
 * professional funnel). The faint wordmark recedes behind.
 */
export function Footer() {
  const wipe = useWipe();
  const router = useRouter();
  const root = useRef<HTMLElement | null>(null);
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
        </div>

        <div className="foot__meta">
          <div className="grp">
            <small>{t.footer.sitemap}</small>
            {[
              { href: "/work/", label: "کارها" },
              { href: "/about/", label: "دربارهٔ ما" },
              { href: "/#services", label: "خدمات" },
              { href: "/brief/", label: "بریف" },
            ].map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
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
            <span className="text-sm text-grey-2">{t.footer.statusValue}</span>
          </div>
        </div>

        <div className="foot__totop">
          <button
            onClick={backTop}
            className="toTop"
            data-magnet="0.3"
            aria-label={t.footer.backTop}
          >
            ↑
          </button>
        </div>

        <div className="foot__bar">
          <span>{t.footer.bottomLeft}</span>
          <span dir="ltr">{t.footer.bottomMid}</span>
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