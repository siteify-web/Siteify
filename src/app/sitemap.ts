import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { t } from "@/content/copy";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/brief/`, changeFrequency: "yearly", priority: 0.8 },
    { url: `${base}/contact/`, changeFrequency: "yearly", priority: 0.8 },
    ...t.work.projects.map((p) => ({
      url: `${base}/work/${p.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.9,
    })),
  ];
}