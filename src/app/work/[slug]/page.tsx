import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/siteify/Header";
import { JsonLd } from "@/components/siteify/JsonLd";
import { CaseStudy } from "@/components/siteify/CaseStudy";
import { t } from "@/content/copy";
import { SITE_URL } from "@/lib/site";

const projects = t.work.projects;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} — سایتیفای`,
    description: p.brief,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title: `${p.title} — سایتیفای`,
      description: p.brief,
      images: [
        {
          url: `${SITE_URL}/og/og-${p.slug}.png`,
          width: 1200,
          height: 630,
          alt: p.title,
        },
      ],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Header />
      <main id="main">
        <CaseStudy project={p} index={idx} next={next} />
      </main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.title,
          creator: { "@type": "Organization", name: "سایتیفای" },
          about: p.category,
          url: `${SITE_URL}/work/${p.slug}/`,
          inLanguage: "fa-IR",
        }}
      />
    </>
  );
}
