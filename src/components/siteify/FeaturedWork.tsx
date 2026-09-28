"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { t } from "@/content/copy";
import { useWipe } from "@/lib/wipe";
import { SKINS, demoHTML } from "@/lib/project-demos";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => FA_DIGITS[+d]);

/**

/**
 * Featured work — the reference split-column showcase. Both columns hold
 * the full composition; the right runs reversed and counter-scrolls against
 * the left inside a pinned timeline, so the titles tear apart at the seam.
 * Mobile gets stacked `.mslide` cards (CSS-switched under 820px).
 */
export function FeaturedWork() {
  const root = useRef<HTMLElement | null>(null);
  const wshowRef = useRef<HTMLDivElement>(null);
  const colLRef = useRef<HTMLDivElement>(null);
  const colRRef = useRef<HTMLDivElement>(null);
  const projects = t.work.projects.slice(0, 3);
  const N = projects.length;
  const wipe = useWipe();
  const router = useRouter();

  useEffect(() => {
    const rootEl = root.current;
    const wshow = wshowRef.current;
    const colL = colLRef.current;
    const colR = colRRef.current;
    if (!rootEl || !wshow || !colL || !colR || N === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    const fullHTML = (p: (typeof projects)[number], i: number) => {
      const skin = SKINS[p.slug] ?? SKINS.default;
      const vars = `--p-bg:${skin.bg};--p-ink:${skin.ink};--p-accent:${skin.accent};--p-dim:${skin.dim};--p-line:${skin.line}`;
      const num = `${toFa(i + 1).padStart(2, "۰")} / ${toFa(N).padStart(2, "۰")}`;
      return `
      <a class="wfull" data-pid="${p.slug}" data-cursor="${t.cursor.readCase}" href="/work/${p.slug}/" aria-label="${p.title} — باز کردن پرونده" style="${vars}">
        <div class="wfull__demo" style="background:var(--p-bg)">
          <div class="demo__bar"><span></span><span></span><span></span><i class="demo__url"></i></div>
          <div class="demo__page" style="color:var(--p-ink)" aria-hidden="true">${demoHTML(skin.demo, skin.brand)}</div>
        </div>
        <span class="wfull__ui">
          <span class="wfull__tags"><b class="wfull__num">${num}</b>${p.category}<i>·</i>${p.year}</span>
          <span class="wfull__name">${p.titleFa}<span class="wfull__name-ghost" aria-hidden="true">${p.titleFa}</span></span>
          <span class="wfull__result">${p.result}</span>
          <span class="wfull__cta">${t.featured.viewCase} <b>↗</b></span>
        </span>
      </a>`;
    };

    // Left: natural order · right: reversed order
    const trackL = document.createElement("div");
    trackL.className = "wtrack";
    const trackR = document.createElement("div");
    trackR.className = "wtrack";
    trackL.style.height = trackR.style.height = `${N * 100}%`;
    projects.forEach((p, i) => {
      const c = document.createElement("div");
      c.className = "wcell";
      c.style.height = `${100 / N}%`;
      c.innerHTML = fullHTML(p, i);
      trackL.appendChild(c);
    });
    [...projects].reverse().forEach((p) => {
      const i = projects.indexOf(p);
      const c = document.createElement("div");
      c.className = "wcell";
      c.style.height = `${100 / N}%`;
      c.innerHTML = fullHTML(p, i);
      trackR.appendChild(c);
    });
    colL.appendChild(trackL);
    colR.appendChild(trackR);

    // Mobile cards always built; CSS shows them under 820px.
    const ms = document.createElement("div");
    ms.className = "mslides";
    projects.forEach((p, i) => {
      const a = document.createElement("a");
      a.className = "mslide";
      a.href = `/work/${p.slug}/`;
      a.setAttribute("data-pid", p.slug);
      a.setAttribute("data-cursor", t.cursor.readCase);
      a.setAttribute("aria-label", `${p.title} — باز کردن پرونده`);
      const skin = SKINS[p.slug] ?? SKINS.default;
      const vars = `--p-bg:${skin.bg};--p-ink:${skin.ink};--p-accent:${skin.accent};--p-dim:${skin.dim};--p-line:${skin.line}`;
      a.style.cssText = vars;
      a.innerHTML = `
        <div class="mslide__demo">
          <div class="demo__bar"><span></span><span></span><span></span><i class="demo__url"></i></div>
          <div class="demo__page" style="color:var(--p-ink)" aria-hidden="true">${demoHTML(skin.demo, skin.brand)}</div>
        </div>
        <span class="mslide__ui">
          <span class="mslide__top">
            <span class="lbl -plain num">${toFa(i + 1).padStart(2, "۰")} / ${toFa(N).padStart(2, "۰")}</span>
            <span class="mslide__tags">${p.category}</span>
          </span>
          <span class="mslide__foot">
            <span class="mslide__name">${p.titleFa}<span class="mslide__name-ghost" aria-hidden="true">${p.titleFa}</span></span>
            <span class="mslide__result">${p.result}</span>
            <span class="mslide__cta">${t.featured.viewCase} <b>↗</b></span>
          </span>`;
      ms.appendChild(a);
    });
    wshow.insertAdjacentElement("afterend", ms);

    // Counter, progress segments + hint overlays
    const count = document.createElement("div");
    count.className = "wshow__count";
    const b = document.createElement("b");
    b.textContent = toFa(1).padStart(2, "۰");
    count.appendChild(b);
    count.appendChild(document.createTextNode(` / ${toFa(N).padStart(2, "۰")}`));
    const segs = document.createElement("div");
    segs.className = "wshow__segs";
    const segEls = Array.from({ length: N }, (_, j) => {
      const s = document.createElement("i");
      if (j === 0) s.className = "on";
      segs.appendChild(s);
      return s;
    });
    const hint = document.createElement("div");
    hint.className = "wshow__hint";
    hint.textContent = t.featured.keepScrolling;
    const hintArrow = document.createElement("b");
    hintArrow.className = "wshow__hintArrow";
    hintArrow.textContent = "↓";
    hint.appendChild(hintArrow);
    count.appendChild(segs);
    wshow.appendChild(count);
    wshow.appendChild(hint);

    // Hover on one half lights BOTH halves of the same project.
    if (fine) {
      const over = (e: MouseEvent) => {
        const f = (e.target as HTMLElement).closest<HTMLElement>(".wfull");
        if (!f) return;
        wshow
          .querySelectorAll(".wfull.-hov")
          .forEach((x) => x.classList.remove("-hov"));
        wshow
          .querySelectorAll(`.wfull[data-pid="${f.dataset.pid}"]`)
          .forEach((x) => x.classList.add("-hov"));
      };
      const leave = () =>
        wshow
          .querySelectorAll(".wfull.-hov")
          .forEach((x) => x.classList.remove("-hov"));
      wshow.addEventListener("mouseover", over);
      wshow.addEventListener("mouseleave", leave);
    }

    const step = 100 / N;
    gsap.set(trackR, { yPercent: -step * (N - 1) });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (N < 2) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wshow,
            start: "top top",
            end: `+=${N * 100}%`,
            pin: true,
            scrub: 0.6,
            onUpdate(self) {
              const i = Math.min(N - 1, Math.round(self.progress * (N - 1)));
              b.textContent = toFa(i + 1).padStart(2, "۰");
              segEls.forEach((s, j) => s.classList.toggle("on", j === i));
            },
          },
        });
        for (let i = 0; i < N - 1; i++) {
          tl.to({}, { duration: 0.55 })
            .to(trackL, {
              yPercent: -step * (i + 1),
              duration: 1,
              ease: "power3.inOut",
            })
            .to(
              trackR,
              {
                yPercent: -step * (N - 1 - (i + 1)),
                duration: 1,
                ease: "power3.inOut",
              },
              "<"
            );
        }
        tl.to({}, { duration: 0.55 });

        // titles lag behind the mockups — depth without gimmick
        gsap.fromTo(
          ".wfull__ui",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wshow,
              start: "top top",
              end: `+=${N * 100}%`,
              scrub: true,
            },
          }
        );
      }, wshow);
      return () => ctx.revert();
    });

    // Internal links wipe through the pixel curtain instead of hard-reloading.
    const onNav = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="/"]'
      );
      if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href")!;
      if (href === "#") return;
      e.preventDefault();
      wipe?.(t.cursor.readCase, () => router.push(href));
    };
    rootEl.addEventListener("click", onNav);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      clearTimeout(t1);
      window.removeEventListener("load", onLoad);
      rootEl.removeEventListener("click", onNav);
      mm.revert();
      colL.innerHTML = "";
      colR.innerHTML = "";
      ms.remove();
      count.remove();
      segs.remove();
      hint.remove();
    };
  }, [N, projects, t, wipe, router]);

  return (
    <section ref={root} className="work" aria-label={t.featured.label}>
      <div className="work__head">
        <span className="label">{t.featured.label}</span>
        <span className="text-xs text-mut">{t.featured.selected}</span>
      </div>
      <div ref={wshowRef} className="wshow">
        <div ref={colLRef} className="wcol -l" />
        <div ref={colRRef} className="wcol -r" />
      </div>
      <div className="work__all">
        <a className="btnAll" href="/work/" data-cursor-ring>
          {t.featured.allWork} <b>{t.featured.allWorkCount}</b>
        </a>
      </div>
    </section>
  );
}