"use client";

import { LOGO_OUTLINE, LOGO_PATHS } from "./logo-paths";

/**
 * The brand mark, verbatim from public/logo.svg: path 0 is the hairline
 * frame/outline (stroke-only), path 1 is the filled artwork. Colors are
 * driven by CSS via the .lg-frame / .lg-art classes. `line` renders the
 * outline only (no fill) — used where the solid artwork reads as a blob.
 */
export function LogoMark({
  className = "",
  line = false,
}: {
  className?: string;
  line?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1094.75 1094.75"
      className={className}
      aria-hidden="true"
    >
      {line ? (
        <path className="lg-frame" d={LOGO_OUTLINE} />
      ) : (
        <>
          <path className="lg-frame" d={LOGO_OUTLINE} />
          <path className="lg-art" fillRule="evenodd" d={LOGO_PATHS[1]} />
        </>
      )}
    </svg>
  );
}
