"use client";

import { Header } from "@/components/siteify/Header";
import { Footer } from "@/components/siteify/Footer";
import { t } from "@/content/copy";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <Header />
      <main
        id="main"
        className="flex min-h-svh flex-col items-center justify-center px-[var(--pad)] py-24 text-center"
      >
        <p className="label mb-8 justify-center">{t.errors.errorCode}</p>
        <figure className="err-sadmac" aria-hidden="true">
          <div className="sad-mac"></div>
        </figure>
        <h1 className="display-hero display-hero--error max-w-3xl text-[clamp(2rem,5.5vw,4.2rem)]">
          {t.errors.errorTitle}
        </h1>
        <p className="mt-6 max-w-xl leading-8 text-grey-2">{t.errors.errorLine}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={() => reset()} className="btn-solid">
            {t.errors.retryBtn}
          </button>
          <a href="/" className="btn-line">
            {t.errors.homeBtn}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
