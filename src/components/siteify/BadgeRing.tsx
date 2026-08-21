import type { CSSProperties } from "react";

const RING_TEXT = "SITEIFY WEB STUDIO · SITEIFY WEB STUDIO · ";

/**
 * Rotating circular-text badge — pure CSS ring (no SVG textPath, no library).
 * Each character is a span positioned on a circle via `rotate()` + `translateY()`
 * with a `sin()`-derived radius, and the whole ring spins via a keyframe.
 * Fallback: if CSS trig functions aren't supported the chars hide and only the
 * orange disc + center mark remain.
 */
export function BadgeRing() {
  const chars = RING_TEXT.split("");
  return (
    <span className="badge" aria-hidden="true">
      <span
        className="ring"
        style={{ "--char-count": chars.length } as CSSProperties}
      >
        {chars.map((c, i) => (
          <span
            key={i}
            className="char"
            style={{ "--char-index": i } as CSSProperties}
          >
            {c}
          </span>
        ))}
      </span>
      <span className="badge__center" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <path
            d="M100 86 L104 96 L114 97 L106 104 L108 114 L100 109 L92 114 L94 104 L86 97 L96 96 Z"
            fill="#0c0c0c"
          />
        </svg>
      </span>
    </span>
  );
}