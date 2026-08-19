"use client";

import { useState } from "react";
import { t } from "@/content/copy";
import { BriefHero } from "./BriefHero";
import { BriefForm } from "./BriefForm";

const STORAGE_KEY = "siteify-brief";

/**
 * بریف — page body. Holds the done state so the hero switches to the
 * success message once the brief is sent (instead of keeping the stale
 * "بگو چه می‌سازی." title above the confirmation).
 */
export function BriefClient() {
  const [done, setDone] = useState(false);

  const reset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setDone(false);
  };

  return (
    <>
      <BriefHero
        label={done ? t.brief.done : t.brief.label}
        title={done ? t.brief.successTitle : t.brief.title}
        subtitle={done ? t.brief.successBody : t.brief.subtitle}
      />
      <section className="px-5 sm:px-8 lg:px-12">
        {done ? (
          <div className="mx-auto max-w-2xl text-center">
            <div className="brief-done__sq mx-auto" aria-hidden="true">
              ✓
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="/" className="btn-solid" data-magnet="0.12">
                {t.brief.homeBtn}
              </a>
              <button type="button" onClick={reset} className="btn-line" data-magnet="0.08">
                {t.brief.newBrief}
              </button>
            </div>
          </div>
        ) : (
          <BriefForm onDone={() => setDone(true)} />
        )}
      </section>
    </>
  );
}
