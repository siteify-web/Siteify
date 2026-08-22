"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { useWordScrub } from "@/lib/split";
import { t } from "@/content/copy";
import { PixelStrip } from "./PixelStrip";
import { ProjectGallery } from "./ProjectGallery";
import { useWipe } from "@/lib/wipe";
import { SKINS, demoHTML } from "@/lib/project-demos";

type Project = (typeof t.work.projects)[number];
const toWebp = (src: string) => src.replace(/\.jpg$/, ".webp");

/** Case study page — blinds, title rise, parallax imagery, next-up CTA. */
export function CaseStudy({
  project,
  index,
  next,
}: {
  project: Project;
  index: number;
  next: Project;
}) {
  const root = useRef<HTMLElement | null>(null);
  const wipe = useWipe();
  const router = useRouter();
  const skin = SKINS[project.slug] ?? SKINS.default;

  useWordScrub(root, {
    selector: "[data-words]",
    start: "top 88%",
    end: "bottom 45%",
    dim: 0.18,
  });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // blinds reveal on the hero image
    const blinds = el.querySelector<HTMLElement>("[data-blinds]");
    if (reduced) {
      blinds?.remove();
    } else if (blinds) {
      const n = 7;
      for (let i = 0; i < n; i++) blinds.appendChild(document.createElement("i"));
      gsap.to(blinds.querySelectorAll("i"), {
        scaleY: 0,
        transformOrigin: (i) => (i % 2 ? "top" : "bottom"),
        duration: 0.9,
        ease: "power4.inOut",
        stagger: 0.06,
        delay: 0.15,
        onComplete() {
          blinds.remove();
        },
      });
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // hero darkens as the page scrolls over it (reference: inset shadow deepens)
        const hero = el.querySelector<HTMLElement>(".case__hero");
        if (hero) {
          ScrollTrigger.create({
            trigger: hero,
            start: "top 30%",
            end: "bottom top",
            toggleClass: { targets: hero, className: "scrolled" },
          });
        }
        gsap.from(".case__meta div", {
          y: 18,
          opacity: 0,
          stagger: 0.05,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.4,
        });
        el.querySelectorAll<HTMLElement>(
          ".case__block h3,.case__intro,.case__stats div"
        ).forEach((block) => {
          gsap.from(block, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 88%" },
          });
        });
      }, el);
      return () => ctx.revert();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(timer);
      mm.revert();
    };
  }, []);

  const goNext = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    wipe?.(t.cursor.nextUp, () => router.push(`/work/${next.slug}/`));
  };

  return (
    <article ref={root} className="case">
      <div className="case__hero">
        <div className="case__hero-top">
          <span className="case__glyph num">{project.no}</span>
          <span className="case__subtitle">{project.category}</span>
        </div>

        <div className="case__hero-main">
          <span className="case__logo" aria-hidden="true">
            {skin.brand.slice(0, 1)}
          </span>
          <h1 className="case__title">
            <span className="line">
              <span dir="ltr">{project.title}</span>
            </span>
          </h1>
        </div>

        <div className="case__meta">
          <div>
            <small>{t.projectPage.client}</small>
            <b>{project.client}</b>
          </div>
          <div>
            <small>{t.projectPage.role}</small>
            <b>{t.projectPage.roleValue}</b>
          </div>
          <div>
            <small>{t.projectPage.services}</small>
            <b>{project.services.join(" · ")}</b>
          </div>
          <div>
            <small>{t.projectPage.year}</small>
            <b className="num">{project.year}</b>
          </div>
        </div>

        <div className="blinds" data-blinds />
      </div>

      <div className="case__intro" id="case-intro">
        <span className="lbl">{t.projectPage.briefLabel}</span>
        <p>{project.brief}</p>
      </div>

      <div className="case__block">
        <h3>
          <span className="case__block-no num">۰۱</span>
          {t.projectPage.problemLabel} <span className="o">·</span>
        </h3>
        <div className="case__block-body">
          <p className="case__block-lead" data-words>
            {project.story.challenge.context}
          </p>
          <p className="case__block-core" data-words>
            {project.story.challenge.core}
          </p>
        </div>
      </div>

      <div className="case__duo">
        <figure className="case__panel">
          <div
            className="case__frame"
            style={{ background: skin.bg }}
          >
            <div className="demo__bar">
              <span />
              <span />
              <span />
              <i className="demo__url" />
            </div>
            <div
              className="demo__page"
              style={{ color: skin.ink }}
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: demoHTML(skin.demo, skin.brand) }}
            />
          </div>
          <figcaption className="case__paneltag num">۰۱ / صفحهٔ برند</figcaption>
        </figure>
        <aside className="case__quote">
          <span className="case__qmark num">«</span>
          <p>{project.result}</p>
          <small>{t.projectPage.resultLabel}</small>
        </aside>
      </div>

      <div className="case__block">
        <h3>
          <span className="case__block-no num">۰۲</span>
          {t.projectPage.approachLabel} <span className="o">·</span>
        </h3>
        <div className="case__block-body">
          {project.story.approach.steps.map((s) => (
            <div className="case__step" key={s.no}>
              <span className="case__step-no num">{s.no}</span>
              <div>
                <h4>{s.title}</h4>
                <p data-words>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="case__stats">
        <div>
          <b>{project.result}</b>
          <small>{t.projectPage.resultLabel}</small>
        </div>
        {t.projectPage.stats.map((s) => (
          <div key={s.l}>
            <b>{s.v}</b>
            <small>{s.l}</small>
          </div>
        ))}
      </div>

      <ProjectGallery images={project.gallery ?? [project.image]} alt={project.title} />

      <PixelStrip tone="toGrey" dir="up" />

      <button
        className="case__back"
        onClick={(e) => {
          e.preventDefault();
          wipe?.(t.cursor.nextUp, () => router.push("/work/"));
        }}
        data-cursor-ring
      >
        ← {t.projectPage.backLabel}
      </button>

      <Link
        className="case__next"
        href={`/work/${next.slug}/`}
        onClick={goNext}
        data-cursor={t.cursor.nextUp}
      >
        <small>{t.projectPage.next}</small>
        <span className="nxt" dir="ltr">
          {next.title} ←
        </span>
      </Link>
    </article>
  );
}