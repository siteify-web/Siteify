import type { Metadata } from "next";
import { Header } from "@/components/siteify/Header";
import { AboutPage } from "@/components/siteify/AboutPage";
import { t } from "@/content/copy";

export const metadata: Metadata = {
  title: "دربارهٔ ما — سایتیفای",
  description:
    "استودیوی طراحی مستقلی که لندینگ پیج‌های تخصصی می‌سازد. قصه، مسیر و اصول کار ما.",
  alternates: { canonical: "/about/" },
};

export default function AboutRoute() {
  return (
    <>
      <Header />
      <main id="main">
        <AboutPage />
      </main>
    </>
  );
}