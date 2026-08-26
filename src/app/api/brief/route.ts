interface Env {
  RESEND_API_KEY?: string;
  BRIEF_EMAIL_TO?: string;
  BRIEF_FROM_EMAIL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

type BriefBody = {
  website?: string;
  name?: string;
  role?: string;
  email?: string;
  projectType?: string;
  projectName?: string;
  status?: string;
  description?: string;
  metric?: string;
  audience?: string;
  competitors?: string;
  mustSee?: string;
  budget?: string;
  timeline?: string;
  references?: string;
  currentSite?: string;
  message?: string;
};

const S = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (s: string): string =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Persian labels — same wording as src/content/copy.ts (t.brief.fields). */
const FIELDS: [keyof BriefBody, string][] = [
  ["name", "نام"],
  ["role", "نقش"],
  ["email", "ایمیل"],
  ["projectType", "نوع پروژه"],
  ["projectName", "نام پروژه"],
  ["status", "وضعیت"],
  ["description", "توضیح"],
  ["metric", "متریک"],
  ["audience", "مخاطب هدف"],
  ["competitors", "رقبا و پوزیشنینگ"],
  ["mustSee", "سه چیزی که حتماً باید دیده شود"],
  ["budget", "محدوده بودجه"],
  ["timeline", "تایم‌لاین"],
  ["references", "رفرنس سلیقه"],
  ["currentSite", "سایت فعلی"],
  ["message", "چیز دیگری هست؟"],
];

const rowsOf = (b: BriefBody): [string, string][] =>
  FIELDS.map(([k, label]) => [label, S(b[k])]).filter(
    ([, v]) => v.length > 0
  ) as [string, string][];

const slugify = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

/** Clean, professional Markdown brief — attached to Telegram as a .md file. */
const buildBriefMarkdown = (
  b: BriefBody,
  rows: [string, string][]
): string => {
  const faDate = new Date().toLocaleDateString("fa-IR", { dateStyle: "long" });
  const faTime = new Date().toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const title = S(b.projectName) || S(b.name) || "بریف جدید";

  const body = rows
    .map(([label, value]) => `## ${label}\n\n${value}\n`)
    .join("\n---\n\n");

  return `# ${title}

> ارسال‌شده به سایتیفای — ${faDate} · ${faTime}

${body}
---
*سایتیفای · بریف پروژه*
`;
};

/** Short HTML summary — sent as the caption next to the .md file. */
const buildBriefSummaryHtml = (b: BriefBody): string => {
  const name = esc(S(b.name));
  const email = esc(S(b.email));
  const project = esc(S(b.projectName) || "—");
  const type = esc(S(b.projectType) || "—");
  const budget = esc(S(b.budget) || "—");
  const timeline = esc(S(b.timeline) || "—");
  return `<b>📋 بریف جدید — سایتیفای</b>\n\n<b>نام:</b> ${name}\n<b>ایمیل:</b> ${email}\n<b>پروژه:</b> ${project}\n<b>نوع:</b> ${type}\n<b>بودجه:</b> ${budget}\n<b>تایم‌لاین:</b> ${timeline}\n\nفایل کامل بریف پیوست شده است.`;
};

/**
 * Send the brief to a Telegram bot: the full brief as a Markdown file
 * (sendDocument) plus a short HTML summary caption. No-op when the bot
 * secrets are missing. Returns true on success.
 */
const sendToTelegram = async (
  env: Env,
  b: BriefBody,
  rows: [string, string][]
): Promise<boolean> => {
  const token = env.TELEGRAM_BOT_TOKEN;
  const chatId = env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  const md = buildBriefMarkdown(b, rows);
  const date = new Date().toISOString().slice(0, 10);
  const filename = `brief-${slugify(S(b.projectName) || S(b.name)) || "brief"}-${date}.md`;

  const form = new FormData();
  form.append("chat_id", chatId);
  form.append(
    "document",
    new File([md], filename, { type: "text/markdown" })
  );
  form.append("caption", buildBriefSummaryHtml(b));
  form.append("parse_mode", "HTML");

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendDocument`,
      { method: "POST", body: form }
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("telegram error", res.status, detail.slice(0, 300));
      return false;
    }
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      result?: { message_id?: number };
    };
    return data.ok === true;
  } catch (err) {
    console.error("telegram send failed", err);
    return false;
  }
};

/** Keep the existing Resend email channel — archive fallback. */
const sendToResend = async (
  env: Env,
  b: BriefBody,
  rows: [string, string][]
): Promise<boolean> => {
  if (!env.RESEND_API_KEY || !env.BRIEF_EMAIL_TO) return false;

  const to = env.BRIEF_EMAIL_TO;
  const from = env.BRIEF_FROM_EMAIL || "Siteify Briefs <onboarding@resend.dev>";
  const subject = `بریف جدید: ${S(b.projectName) || S(b.name)} — ${S(b.email)}`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n\n");
  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #e5e2da;color:#6b675c;font-size:13px;vertical-align:top;white-space:nowrap">${esc(
          k
        )}</td><td style="padding:10px 16px;border-bottom:1px solid #e5e2da;color:#11100b;font-size:14px">${esc(
          v
        ).replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("");

  const html = `<!doctype html><html lang="fa" dir="rtl"><body style="margin:0;background:#f4f1ec;padding:24px;font-family:ui-sans-serif,system-ui,sans-serif">
<div style="max-width:640px;margin:0 auto;background:#ffffff;border:2px solid #11100b;border-radius:4px;overflow:hidden">
<div style="background:#11100b;color:#f4f1ec;padding:16px 20px;font-size:18px;font-weight:700">بریف جدید — سایتیفای</div>
<table style="width:100%;border-collapse:collapse">${htmlRows}</table>
</div></body></html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, text, html }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("resend error", res.status, detail.slice(0, 500));
      return false;
    }
    return true;
  } catch (err) {
    console.error("resend send failed", err);
    return false;
  }
};

/**
 * Minimal in-memory rate limiter (per isolated worker instance).
 * 5 submissions per IP per 10 minutes — enough to stop casual spam floods
 * without external state. Cloudflare WAF rules remain the real shield.
 */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  // opportunistic cleanup
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t > RATE_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

export async function POST(request: Request): Promise<Response> {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (rateLimited(ip)) {
    return new Response(JSON.stringify({ ok: false, reason: "rate-limited" }), {
      status: 429,
      headers: { "Retry-After": "600" },
    });
  }

  const env: Env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    BRIEF_EMAIL_TO: process.env.BRIEF_EMAIL_TO,
    BRIEF_FROM_EMAIL: process.env.BRIEF_FROM_EMAIL,
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  };

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, reason: "method" }), {
      status: 405,
    });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, reason: "bad-json" }), {
      status: 400,
    });
  }
  const b = (raw ?? {}) as BriefBody;

  // Honeypot: real humans never see this field, bots fill it. Pretend success.
  if (S(b.website)) {
    return Response.json({
      ok: true,
      id: "spam-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    });
  }

  const f = {
    name: S(b.name).slice(0, 120),
    role: S(b.role).slice(0, 120),
    email: S(b.email).slice(0, 200),
    projectType: S(b.projectType).slice(0, 200),
    projectName: S(b.projectName).slice(0, 200),
    status: S(b.status).slice(0, 200),
    description: S(b.description).slice(0, 3000),
    metric: S(b.metric).slice(0, 200),
    audience: S(b.audience).slice(0, 1000),
    competitors: S(b.competitors).slice(0, 2000),
    mustSee: S(b.mustSee).slice(0, 1000),
    budget: S(b.budget).slice(0, 200),
    timeline: S(b.timeline).slice(0, 200),
    references: S(b.references).slice(0, 2000),
    currentSite: S(b.currentSite).slice(0, 1000),
    message: S(b.message).slice(0, 3000),
  };

  if (!f.name || !f.email || !EMAIL_RE.test(f.email)) {
    return new Response(JSON.stringify({ ok: false, reason: "invalid" }), {
      status: 422,
    });
  }

  const rows = rowsOf(f);

  // Deliver to every configured channel; succeed if at least one lands.
  const [telegramOk, resendOk] = await Promise.all([
    sendToTelegram(env, f, rows),
    sendToResend(env, f, rows),
  ]);

  if (!telegramOk && !resendOk) {
    const reasons: string[] = [];
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID)
      reasons.push("telegram-not-configured");
    else reasons.push("telegram-failed");
    if (!env.RESEND_API_KEY || !env.BRIEF_EMAIL_TO)
      reasons.push("mail-not-configured");
    else reasons.push("mail-failed");
    return new Response(
      JSON.stringify({ ok: false, reason: "undelivered", channels: reasons }),
      { status: 502 }
    );
  }

  const id =
    (telegramOk ? "tg-" : "") +
    (telegramOk && resendOk ? "+" : "") +
    (resendOk ? "mail" : "");
  return Response.json({ ok: true, id: id || "sent" });
}