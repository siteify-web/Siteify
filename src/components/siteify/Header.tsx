"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getLenis } from "@/lib/lenis";
import { MenuOverlay } from "./MenuOverlay";
import { LogoMark } from "./LogoMark";
import { useWipe } from "@/lib/wipe";

/**
 * Fixed header — logo mark with the fill hover, two-line burger that morphs
 * to an X while the fullscreen pixel menu is open. Pauses Lenis with the
 * menu like the reference.
 */
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const wipe = useWipe();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);

  const toggleMenu = useCallback((open: boolean) => {
    setMenuOpen(open);
    menuOpenRef.current = open;
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleMenu]);

  return (
    <>
      <header
        className={`site-header ${scrolled && !menuOpen ? "is-scrolled" : ""}`}
      >
        <div
          className="flex items-center justify-between px-[var(--pad)]"
          style={{ height: 64 }}
        >
          <a
            href="/"
            aria-label="سایتیفای"
            className="head__logo"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                const lenis = getLenis();
                if (lenis) lenis.scrollTo(0);
                else window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              e.preventDefault();
              wipe?.("", () => router.push("/"));
            }}
          >
            <span className="lg-base">
              <LogoMark line />
            </span>
            <span className="lg-fill">
              <LogoMark line />
            </span>
          </a>

          <button
            className="burger"
            onClick={() => toggleMenu(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => toggleMenu(false)} />
    </>
  );
}