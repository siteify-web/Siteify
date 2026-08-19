import { t } from "@/content/copy";

export type BriefData = {
  website?: string;
  name: string;
  role: string;
  email: string;
  projectType: string;
  projectName: string;
  status: string;
  description: string;
  metric: string;
  audience: string;
  competitors: string;
  mustSee: string;
  budget: string;
  timeline: string;
  references: string;
  currentSite: string;
  message: string;
};

export type BriefResult = {
  ok: boolean;
  id?: string;
};

// Cloudflare Pages Function mounted at the same origin (./functions/api/brief.ts).
const BRIEF_WORKER_URL = "/api/brief";

// `next dev` has no worker behind it — simulate success locally so the flow can be tested.
const IS_DEV = process.env.NODE_ENV === "development";

export async function submitBrief(data: BriefData): Promise<BriefResult> {
  if (IS_DEV || !BRIEF_WORKER_URL) {
    await new Promise((r) => setTimeout(r, 900));
    return {
      ok: true,
      id: "BR-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    };
  }

  const res = await fetch(BRIEF_WORKER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("brief submit failed");
  return (await res.json()) as BriefResult;
}

export function buildBriefMailto(data: BriefData): string {
  const labels: Record<string, string> = {
    name: t.brief.fields.name.label,
    role: t.brief.fields.role.label,
    email: t.brief.fields.email.label,
    projectType: t.brief.fields.projectType.label,
    projectName: t.brief.fields.projectName.label,
    status: t.brief.fields.status.label,
    description: t.brief.fields.description.label,
    metric: t.brief.fields.metric.label,
    audience: t.brief.fields.audience.label,
    competitors: t.brief.fields.competitors.label,
    mustSee: t.brief.fields.mustSee.label,
    budget: t.brief.fields.budget.label,
    timeline: t.brief.fields.timeline.label,
    references: t.brief.fields.references.label,
    currentSite: t.brief.fields.currentSite.label,
    message: t.brief.fields.message.label,
  };
  const subject = `بریف پروژه — ${data.projectName || data.name}`;
  const body = Object.entries(labels)
    .map(([key, label]) => {
      const value = data[key as keyof BriefData];
      return value && String(value).trim() ? `${label}: ${value}` : "";
    })
    .filter(Boolean)
    .join("\n");
  return `mailto:${t.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}