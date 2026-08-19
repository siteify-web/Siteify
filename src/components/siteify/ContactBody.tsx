"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { t } from "@/content/copy";
import { SOCIALS } from "@/lib/site";

/**
 * تماس — the big talk heading, direct email with copy button, the quick
 * three-field mailto form, capacity status, and socials.
 */
export function ContactBody() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);

  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the address itself is visible */
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = t.contact.required;
    if (!email.trim()) errs.email = t.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t.contact.invalidEmail;
    if (!message.trim()) errs.message = t.contact.required;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSending(true);
    const subject = encodeURIComponent(`پیام از ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${t.contact.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setSending(false), 1200);
  };

  return (
    <>
      <p className="label mb-10">{t.contact.label}</p>

      <h1 className="contact__title max-w-[12ch] text-[clamp(2.6rem,8.5vw,7rem)]">
        {t.contact.titleA} <span className="accent">{t.contact.accent}</span>{" "}
        {t.contact.titleB}
      </h1>

      <p className="mt-8 max-w-[56ch] leading-8 text-grey-2">{t.contact.subtitle}</p>

      <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* direct email + status */}
        <div className="space-y-10">
          <div>
            <p className="label mb-3">{t.contact.emailLabel}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${t.contact.email}`}
                dir="ltr"
                className="text-xl font-bold text-grey transition-colors hover:text-orange"
              >
                {t.contact.email}
              </a>
              <button
                onClick={copyEmail}
                className="chip cursor-pointer transition-colors hover:border-orange hover:text-orange"
              >
                {copied ? t.contact.copied : t.contact.copy}
              </button>
            </div>
            <p className="mt-4 text-sm text-mut">{t.contact.responseTime}</p>
          </div>

          <div className="border-t border-line pt-6">
            <p className="label mb-2">{t.contact.status}</p>
            <p className="text-grey-2">{t.contact.statusValue}</p>
          </div>

          <div className="border-t border-line pt-6">
            <p className="label mb-3">{t.contact.elsewhere}</p>
            <div className="flex flex-wrap gap-5">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-grey-2 transition-colors hover:text-orange"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-6">
            <p className="mb-2 text-sm text-mut">{t.contact.orBrief}</p>
            <Link href="/brief/" className="arrow-link">
              {t.contact.briefBtn}
              <span className="arr" aria-hidden="true">
                ←
              </span>
            </Link>
          </div>
        </div>

        {/* quick message */}
        <form onSubmit={submit} noValidate className="space-y-8">
          <p className="label">{t.contact.quickTitle}</p>

          <div>
            <label htmlFor="q-name" className="mb-1 block text-sm text-mut">
              {t.contact.nameLabel}
            </label>
            <input
              id="q-name"
              className="u-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.namePlaceholder}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "q-name-err" : undefined}
            />
            {errors.name && (
              <p id="q-name-err" role="alert" className="mt-2 text-sm text-orange">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-email" className="mb-1 block text-sm text-mut">
              {t.contact.emailLabel2}
            </label>
            {isHydrated && (
              <input
                id="q-email"
                className="u-input"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder2}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "q-email-err" : undefined}
              />
            )}
            {errors.email && (
              <p id="q-email-err" role="alert" className="mt-2 text-sm text-orange">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-msg" className="mb-1 block text-sm text-mut">
              {t.contact.messageLabel}
            </label>
            <textarea
              id="q-msg"
              className="u-input min-h-32 resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "q-msg-err" : undefined}
            />
            {errors.message && (
              <p id="q-msg-err" role="alert" className="mt-2 text-sm text-orange">
                {errors.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn-solid" disabled={sending}>
            {sending ? t.contact.sending : t.contact.send}
          </button>
        </form>
      </div>
    </>
  );
}
