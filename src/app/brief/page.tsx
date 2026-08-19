import type { Metadata } from "next";
import { Header } from "@/components/siteify/Header";
import { Footer } from "@/components/siteify/Footer";
import { BriefClient } from "@/components/siteify/BriefClient";

export const metadata: Metadata = {
  title: "بریف — سایتیفای",
  description:
    "مشخصات پروژه‌ات را بفرست تا بگوییم مناسبش هستیم یا نه. پنج مرحله، پنج دقیقه.",
  alternates: { canonical: "/brief" },
};

export default function BriefPage() {
  return (
    <>
      <Header />
      <main className="pb-24 lg:pb-36">
        <BriefClient />
      </main>
      <Footer />
    </>
  );
}