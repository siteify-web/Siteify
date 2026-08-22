"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { t } from "@/content/copy";

type ServiceItem = (typeof t.services.items)[number];

/**
 * Services — the reference accordion on the light ground. Rows hover-open
 * on fine pointers, plus-icon rotates, body height tweens with GSAP.
 * Reused for the about-page principles accordion via props.
 */
export function Services({
  label,
  title,
  items,
}: {
  label?: string;
  title?: string;
  items?: ServiceItem[];
} = {}) {
  const listRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const rows = items ?? t.services.items;
  const headLabel = label ?? t.services.label;
  const headTitle = title ?? t.services.title;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    const toggle = (srv: HTMLElement, open: boolean) => {
      const body = srv.querySelector<HTMLElement>(".srv__body");
      if (!body) return;
      srv.classList.toggle("-open", open);
      srv
        .querySelector(".srv__head")
        ?.setAttribute("aria-expanded", String(open));
      if (reduced) body.style.height = open ? "auto" : "0px";
      else
        gsap.to(body, {
          height: open ? "auto" : 0,
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => ScrollTrigger.refresh(),
        });
    };

    const click = (e: MouseEvent) => {
      const head = (e.target as HTMLElement).closest<HTMLElement>(".srv__head");
      if (!head) return;
      const srv = head.parentElement as HTMLElement;
      const isOpen = srv.classList.contains("-open");
      list.querySelectorAll<HTMLElement>(".srv.-open").forEach((o) => {
        if (o !== srv) toggle(o, false);
      });
      toggle(srv, !isOpen);
    };
    list.addEventListener("click", click);

    const over = (e: MouseEvent) => {
      const srv = (e.target as HTMLElement).closest<HTMLElement>(".srv");
      if (!srv || srv.classList.contains("-open")) return;
      list.querySelectorAll<HTMLElement>(".srv.-open").forEach((o) => toggle(o, false));
      toggle(srv, true);
    };
    if (fine) list.addEventListener("mouseover", over);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".services__intro", {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
        });
        gsap.from(".srv", {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: list, start: "top 85%" },
        });
      }, rootRef);
      return () => ctx.revert();
    });

    return () => {
      list.removeEventListener("click", click);
      if (fine) list.removeEventListener("mouseover", over);
      mm.revert();
    };
  }, [rows]);

  return (
    <section ref={rootRef} className="services" aria-label={headLabel}>
      <div className="px-[var(--pad)]">
        <span className="lbl">{headLabel}</span>
        <h2 className="services__intro">{headTitle}</h2>

        <div ref={listRef}>
          {rows.map((s) => (
            <div key={s.no} className="srv">
              <button className="srv__head" aria-expanded="false">
                <span className="srv__idx num">{s.no}</span>
                <span className="srv__name">
                  {s.title}
                  <span className="srv__name-ghost" aria-hidden="true">
                    {s.title}
                  </span>
                </span>
                <span className="srv__count num" dir="ltr">
                  {s.code}
                </span>
                <span className="srv__plus" aria-hidden="true" />
              </button>
              <div className="srv__body">
                <div className="srv__inner">
                  <p>{s.desc}</p>
                  <div className="srv__chips">
                    {s.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}