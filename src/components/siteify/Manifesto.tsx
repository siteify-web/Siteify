"use client";

import { Fragment, useRef } from "react";
import { t } from "@/content/copy";
import { useWordScrub } from "@/lib/split";
import { BrowserSwap } from "./BrowserSwap";

/**
 * مانیفست — the reference single claim paragraph. Words sit dim and light
 * up as you scrub past; the accent phrase carries the orange.
 */
export function Manifesto() {
  const root = useRef<HTMLElement | null>(null);

  useWordScrub(root, {
    selector: "[data-words]",
    start: "top 82%",
    end: "bottom 45%",
    dim: 0.14,
    duration: 0.22,
    stagger: 0.05,
  });

  return (
    <section ref={root} className="mani px-[var(--pad)]" aria-label="مانیفست">
      <span className="lbl">{t.manifesto.label}</span>
      <p data-words>
        {t.manifesto.words.map((w, i) => {
          const accent = t.manifesto.accentWords.includes(w);
          return (
            <Fragment key={i}>
              {accent ? (
                <em className="o" style={{ fontStyle: "normal" }}>
                  {w}
                </em>
              ) : (
                w
              )}
              {" "}
            </Fragment>
          );
        })}
      </p>
      <BrowserSwap />
    </section>
  );
}