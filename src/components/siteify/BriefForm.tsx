"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations";
import { useMagnets } from "@/lib/magnet";
import { t } from "@/content/copy";
import { submitBrief, buildBriefMailto, type BriefData } from "@/lib/briefWorker";

const STEPS = [
  { key: "contact", nums: "۰۰۱" },
  { key: "project", nums: "۰۰۲" },
  { key: "goal", nums: "۰۰۳" },
  { key: "budget", nums: "۰۰۴" },
  { key: "review", nums: "۰۰۵" },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

const DEFAULTS: BriefData = {
  website: "",
  name: "",
  role: "",
  email: "",
  projectType: "",
  projectName: "",
  status: "",
  description: "",
  metric: "",
  audience: "",
  competitors: "",
  mustSee: "",
  budget: "",
  timeline: "",
  references: "",
  currentSite: "",
  message: "",
};

const STORAGE_KEY = "siteify-brief";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BriefForm({ onDone }: { onDone?: () => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<BriefData>(DEFAULTS);
  const [errors, setErrors] = useState<Partial<Record<keyof BriefData, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const stepRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipPersist = useRef(true);

  useMagnets(rootRef);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<BriefData>;
          // Only accept known string fields — a corrupted/hand-tampered
          // payload must never inject unknown keys or non-string values.
          const safe: Partial<BriefData> = {};
          for (const k of Object.keys(DEFAULTS) as (keyof BriefData)[]) {
            const v = parsed[k];
            if (typeof v === "string") safe[k] = v;
          }
          setForm((f) => ({ ...f, ...safe }));
        }
      } catch {}
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (skipPersist.current) {
      skipPersist.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  useEffect(() => {
    stepRef.current?.focus();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".brief-step > *", {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.05,
        });
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [step]);

  const set = (key: keyof BriefData) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const validateStep = (s: number): Partial<Record<keyof BriefData, string>> => {
    const errs: Partial<Record<keyof BriefData, string>> = {};
    if (s === 1) {
      if (!form.name.trim()) errs.name = t.brief.fieldRequired;
      if (!form.email.trim()) errs.email = t.brief.fieldRequired;
      else if (!EMAIL_RE.test(form.email.trim())) errs.email = t.brief.fieldInvalid;
    }
    if (s === 2) {
      if (!form.projectType) errs.projectType = t.brief.fieldRequired;
      if (!form.projectName.trim()) errs.projectName = t.brief.fieldRequired;
    }
    if (s === 3) {
      if (!form.metric) errs.metric = t.brief.fieldRequired;
      if (!form.audience.trim()) errs.audience = t.brief.fieldRequired;
    }
    if (s === 4) {
      if (!form.budget) errs.budget = t.brief.fieldRequired;
    }
    return errs;
  };

  const goNext = () => {
    const errs = validateStep(step);
    setErrors(errs);
    const first = Object.keys(errs)[0] as keyof BriefData | undefined;
    if (first) {
      document.querySelector<HTMLElement>(`[data-brief-field="${first}"]`)?.focus();
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length));
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 1));
  };

  const onSubmit = async () => {
    setStatus("sending");
    try {
      const res = await submitBrief(form);
      setStatus(res.ok ? "done" : "error");
      if (res.ok) onDone?.();
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setForm(DEFAULTS);
    setErrors({});
    setStatus("idle");
    setStep(1);
  };

  if (status === "done") {
    return (
      <div ref={rootRef} className="brief-step mx-auto max-w-2xl text-center">
        <div className="brief-done__sq mx-auto" aria-hidden="true">
          ✓
        </div>
        <h2 className="brief-done__title">{t.brief.successTitle}</h2>
        <p className="brief-done__body mx-auto">{t.brief.successBody}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="/" className="btn-solid" data-magnet="0.12">
            {t.brief.homeBtn}
          </a>
          <button type="button" onClick={reset} className="btn-line" data-magnet="0.08">
            {t.brief.newBrief}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="mx-auto max-w-[880px]">
      {/* Honeypot — hidden from humans, bots fill it */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website ?? ""}
        onChange={(e) => set("website")(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      {/* Progress */}
      <div className="brief-rail">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const state = n === step ? "-on" : n < step ? "-done" : "";
          return (
            <button
              key={s.key}
              type="button"
              disabled={n > step}
              onClick={() => n < step && setStep(n)}
              aria-current={n === step ? "step" : undefined}
              className={`brief-rail__step ${state}`}
            >
              <span className="sq" aria-hidden="true" />
              <span className="num">{s.nums}</span>
              <span className="name">{t.brief.steps[s.key]}</span>
            </button>
          );
        })}
      </div>

      {/* Step */}
      <div
        key={step}
        ref={stepRef}
        tabIndex={-1}
        role="group"
        aria-label={`${t.brief.progress} ${step} — ${t.brief.steps[STEPS[step - 1].key]}`}
        className="brief-step"
      >
        <div className="brief-step__head">
          <span className="brief-step__idx num">{STEPS[step - 1].nums}</span>
          <h3>{t.brief.steps[STEPS[step - 1].key]}</h3>
          <span className="brief-step__hint hidden lg:inline">
            {t.brief.fieldLabel}
          </span>
        </div>

        {step === 1 && (
          <div>
            <Field
              label={t.brief.fields.name.label}
              placeholder={t.brief.fields.name.placeholder}
              value={form.name}
              onChange={set("name")}
              error={errors.name}
            />
            <Field
              label={t.brief.fields.role.label}
              placeholder={t.brief.fields.role.placeholder}
              value={form.role}
              onChange={set("role")}
              error={errors.role}
            />
            <Field
              label={t.brief.fields.email.label}
              placeholder={t.brief.fields.email.placeholder}
              value={form.email}
              onChange={set("email")}
              error={errors.email}
              type="text"
              inputMode="email"
              autoComplete="email"
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <Chips
              label={t.brief.fields.projectType.label}
              options={t.brief.fields.projectType.options}
              value={form.projectType}
              onSelect={set("projectType")}
              error={errors.projectType}
            />
            <Field
              label={t.brief.fields.projectName.label}
              placeholder={t.brief.fields.projectName.placeholder}
              value={form.projectName}
              onChange={set("projectName")}
              error={errors.projectName}
            />
            <Chips
              label={t.brief.fields.status.label}
              options={t.brief.fields.status.options}
              value={form.status}
              onSelect={set("status")}
            />
            <TextArea
              label={t.brief.fields.description.label}
              placeholder={t.brief.fields.description.placeholder}
              value={form.description}
              onChange={set("description")}
              error={errors.description}
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <Chips
              label={t.brief.fields.metric.label}
              options={t.brief.fields.metric.options}
              value={form.metric}
              onSelect={set("metric")}
              error={errors.metric}
            />
            <Field
              label={t.brief.fields.audience.label}
              placeholder={t.brief.fields.audience.placeholder}
              value={form.audience}
              onChange={set("audience")}
              error={errors.audience}
            />
            <TextArea
              label={t.brief.fields.competitors.label}
              placeholder={t.brief.fields.competitors.placeholder}
              value={form.competitors}
              onChange={set("competitors")}
            />
            <Field
              label={t.brief.fields.mustSee.label}
              placeholder={t.brief.fields.mustSee.placeholder}
              value={form.mustSee}
              onChange={set("mustSee")}
            />
          </div>
        )}

        {step === 4 && (
          <div>
            <Chips
              label={t.brief.fields.budget.label}
              options={t.brief.fields.budget.options}
              value={form.budget}
              onSelect={set("budget")}
              error={errors.budget}
            />
            <Chips
              label={t.brief.fields.timeline.label}
              options={t.brief.fields.timeline.options}
              value={form.timeline}
              onSelect={set("timeline")}
            />
            <Field
              label={t.brief.fields.references.label}
              placeholder={t.brief.fields.references.placeholder}
              value={form.references}
              onChange={set("references")}
            />
            <Field
              label={t.brief.fields.currentSite.label}
              placeholder={t.brief.fields.currentSite.placeholder}
              value={form.currentSite}
              onChange={set("currentSite")}
            />
          </div>
        )}

        {step === 5 && (
          <div>
            <Review data={form} t={t} />
            <TextArea
              label={t.brief.fields.message.label}
              placeholder={t.brief.fields.message.placeholder}
              value={form.message}
              onChange={set("message")}
            />
            {status === "error" && (
              <div className="text-sm text-orange" role="alert">
                <p>{t.brief.retry}</p>
                <a
                  href={buildBriefMailto(form)}
                  className="mt-3 inline-flex items-center gap-2 text-grey arrow-link focus-visible:outline-2 focus-visible:outline-orange"
                >
                  {t.brief.mailtoFallback}
                  <span aria-hidden="true">←</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Nav buttons */}
      <div className="mt-12 flex items-center justify-between gap-4">
        {step > 1 ? (
          <button type="button" onClick={goBack} className="btn-line" data-magnet="0.08">
            {t.brief.back}
          </button>
        ) : (
          <span aria-hidden="true" />
        )}
        {step < STEPS.length ? (
          <button type="button" onClick={goNext} className="btn-solid" data-magnet="0.15">
            {t.brief.next}
            <span aria-hidden="true">←</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={status === "sending"}
            className="btn-solid"
            data-magnet="0.15"
          >
            {status === "sending" ? t.brief.submitting : t.brief.submit}
            <span aria-hidden="true">←</span>
          </button>
        )}
      </div>
    </div>
  );
}

type T = typeof t;

function Field({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
  autoComplete,
  name,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  inputMode?: "email" | "text";
  autoComplete?: string;
  name?: keyof BriefData;
}) {
  return (
    <div className="brief-field" suppressHydrationWarning>
      <label htmlFor={name ? `bf-${name}` : undefined} className="lbl">{label}</label>
      <input
        id={name ? `bf-${name}` : undefined}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        data-brief-field={name}
        suppressHydrationWarning
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="u-input text-lg lg:text-xl font-semibold"
      />
      {error && (
        <p className="text-sm text-orange mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function TextArea({
  label,
  placeholder,
  value,
  onChange,
  error,
  name,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  name?: keyof BriefData;
}) {
  return (
    <div className="brief-field" suppressHydrationWarning>
      <label htmlFor={name ? `bf-${name}` : undefined} className="lbl">{label}</label>
      <textarea
        id={name ? `bf-${name}` : undefined}
        name={name}
        value={value}
        data-brief-field={name}
        suppressHydrationWarning
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="u-input resize-y min-h-28"
      />
      {error && (
        <p className="text-sm text-orange mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Chips({
  label,
  options,
  value,
  onSelect,
  error,
  name,
}: {
  label: string;
  options: string[];
  value: string;
  onSelect: (v: string) => void;
  error?: string;
  name?: keyof BriefData;
}) {
  return (
    <div className="brief-field">
      <span className="lbl">{label}</span>
      <div className="flex flex-wrap gap-3">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            data-brief-field={name}
            onClick={() => onSelect(o)}
            aria-pressed={value === o}
            className={`brief-chip ${value === o ? "-on" : ""}`}
          >
            {o}
          </button>
        ))}
      </div>
      {error && (
        <p className="text-sm text-orange mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Review({ data, t }: { data: BriefData; t: T }) {
  const rows: { label: string; value: string }[] = [
    { label: t.brief.fields.name.label, value: data.name },
    { label: t.brief.fields.role.label, value: data.role },
    { label: t.brief.fields.email.label, value: data.email },
    { label: t.brief.fields.projectType.label, value: data.projectType },
    { label: t.brief.fields.projectName.label, value: data.projectName },
    { label: t.brief.fields.status.label, value: data.status },
    { label: t.brief.fields.description.label, value: data.description },
    { label: t.brief.fields.metric.label, value: data.metric },
    { label: t.brief.fields.audience.label, value: data.audience },
    { label: t.brief.fields.competitors.label, value: data.competitors },
    { label: t.brief.fields.mustSee.label, value: data.mustSee },
    { label: t.brief.fields.budget.label, value: data.budget },
    { label: t.brief.fields.timeline.label, value: data.timeline },
    { label: t.brief.fields.references.label, value: data.references },
    { label: t.brief.fields.currentSite.label, value: data.currentSite },
  ];
  return (
    <div className="brief-review">
      {rows
        .filter((r) => r.value.trim())
        .map((r, i) => (
          <div key={i} className="brief-review__row">
            <span className="brief-review__lbl">{r.label}</span>
            <span className="brief-review__val">{r.value}</span>
          </div>
        ))}
    </div>
  );
}