import type { Metadata } from "next";
import { Header } from "@/components/siteify/Header";
import { WorkIndex } from "@/components/siteify/WorkIndex";
import { t } from "@/content/copy";

export const metadata: Metadata = {
  title: "کارها — سایتیفای",
  description: "لندینگ پیج‌هایی که ساختیم و عدد نتیجه‌شان.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main id="main">
        <WorkIndex />
      </main>
    </>
  );
}