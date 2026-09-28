"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/animations";
import { getLenis } from "@/lib/lenis";
import { buildPixelGrid, staggerCells } from "@/lib/pixels";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { SOCIALS } from "@/lib/site";
import { useWipe } from "@/lib/wipe";

/**
 * Fullscreen pixel menu — the reference overlay. A viewport grid of orange
 * cells appears in a random stagger, then the huge numbered nav fades in.
 * Closing runs the reverse: content out, cells dissolve, overlay hides.
 */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const wipe = useWipe();
  const menuRef = useRef<HTMLDivElement>(null);
  const pxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef<HTMLElement[]>([]);
  const openRef = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const activeHref = (() => {
    if (pathname === "/") return "/#services";
    return pathname.endsWith("/") ? pathname : `${pathname}/`;
  })();

  useMagnets(menuRef);

  // Build the pixel background once and on resize.
  useEffect(() => {
    const px = pxRef.current;
    if (!px) return;
    const build = () => {
      cellsRef.current = buildPixelGrid(px, { gap: 110 });
    };
    build();
    addEventListener("resize", build);
    return () => removeEventListener("resize", build);
  }, []);

  const setMenu = useCallback(
    (open: boolean) => {
      if (open === openRef.current) return;
      openRef.current = open;
      const menu = menuRef.current;
      const inner = innerRef.current;
      if (!menu) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = getLenis();
      if (hideTimer.current) clearTimeout(hideTimer.current);

      if (open) {
        if (lenis) lenis.stop();
        document.body.classList.add("-menu");
        staggerCells(cellsRef.current, true, 420);
        if (reduced) {
          if (inner) inner.style.opacity = "1";
        } else if (inner) {
          gsap.fromTo(
            inner,
            { opacity: 0 },
            { opacity: 1, duration: 0.4, delay: 0.25, ease: "power2.out" }
          );
          gsap.fromTo(
            ".menu__nav a",
            { opacity: 0 },
            { opacity: 1, stagger: 0.05, duration: 0.35, delay: 0.3, ease: "power2.out" }
          );
          gsap.fromTo(
            ".menu__nav .word",
            { yPercent: 115 },
            {
              yPercent: 0,
              stagger: 0.05,
              duration: 0.85,
              delay: 0.32,
              ease: "power4.out",
            }
          );
          gsap.fromTo(
            ".menu__aside .grp",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.06,
              duration: 0.45,
              delay: 0.4,
              ease: "power3.out",
            }
          );
        }
      } else {
        if (lenis) lenis.start();
        if (!reduced && inner) {
          gsap.to(inner, { opacity: 0, duration: 0.2, ease: "power2.in" });
        }
        setTimeout(() => staggerCells(cellsRef.current, false, 340), 160);
        hideTimer.current = setTimeout(() => {
          document.body.classList.remove("-menu");
        }, 560);
      }
    },
    []
  );

  useEffect(() => {
    setMenu(open);
  }, [open, setMenu]);

  // Route away with the wipe transition. The menu closes and the route swaps
  // underneath the opaque cover, so the previous page never flashes in between.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string, label: string) => {
    e.preventDefault();
    const scroll = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el);
      else el.scrollIntoView({ behavior: "smooth" });
    };
    const scrollWhenReady = (id: string) => {
      let tries = 0;
      const tick = () => {
        if (document.getElementById(id)) scroll(id);
        else if (++tries < 40) setTimeout(tick, 50);
      };
      tick();
    };
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (!wipe) {
        onClose();
        if (pathname !== "/") router.push("/");
        setTimeout(() => scroll(id), 450);
        return;
      }
      wipe(label, () => {
        onClose();
        if (pathname !== "/") router.push("/");
        scrollWhenReady(id);
      });
      return;
    }
    if (!wipe) {
      onClose();
      router.push(href);
      return;
    }
    wipe(label, () => {
      onClose();
      router.push(href);
    });
  };

  return (
    <div ref={menuRef} className="menu" aria-hidden={!open}>
      <div ref={pxRef} className="menu__px" />
      <div ref={innerRef} className="menu__inner">
        <div className="menu__grid">
          <div className="menu__col">
            <div className="menu__title" aria-hidden="true">
              {t.menu.title}
            </div>
            <nav className="menu__nav" aria-label="منوی اصلی">
            {t.menu.items.map((item) => {
              const active = item.href === activeHref;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(e, item.href, item.label)}
                  data-cursor={active ? undefined : "برو"}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="mark" aria-hidden="true" />
                  <small className="num">{item.no}</small>
                  <b className="lbl">
                    <span className="ghost" aria-hidden="true">
                      {item.label}
                    </span>
                    {item.label.split(/\s+/).map((w, i) => (
                      <span className="wrap" key={i}>
                        <span className="word">{w}</span>
                      </span>
                    ))}
                  </b>
                  <span className="arr" aria-hidden="true">
                    ←
                  </span>
                </a>
              );
            })}
            </nav>
          </div>
          <div className="menu__aside">
            <div className="grp">
              <small>{t.menu.sayHi}</small>
              <a href={`mailto:${t.footer.email}`} dir="ltr" data-magnet="0.1">
                {t.footer.email}
                <span className="arr" aria-hidden="true">←</span>
              </a>
            </div>
            <div className="grp">
              <small>{t.menu.elsewhere}</small>
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <span className="arr" aria-hidden="true">←</span>
                </a>
              ))}
            </div>
            <div className="grp">
              <small>{t.menu.status}</small>
              <a
                href="/contact/"
                onClick={(e) => go(e, "/contact/", t.menu.items[3].label)}
              >
                {t.menu.statusValue}
              </a>
            </div>
          </div>
        </div>
        <div className="menu__foot">
          <span>{t.menu.bottomLeft}</span>
          <span>{t.menu.bottomRight}</span>
          <span className="menu__meta">
            <span className="menu__esc">
              <kbd>Esc</kbd> = بستن
            </span>
            {isHydrated && (
              <span className="menu__date" dir="rtl">
                {new Intl.DateTimeFormat("fa-IR", {
                  day: "numeric",
                  month: "long",
                }).format(new Date())}
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}