import type { Metadata } from "next";
import { Header } from "@/components/siteify/Header";
import { Footer } from "@/components/siteify/Footer";
import { ContactBody } from "@/components/siteify/ContactBody";

export const metadata: Metadata = {
  title: "تماس — سایتیفای",
  description: "ماهی فقط دو پروژه قبول می‌کنیم، ولی همیشه حرف می‌زنیم.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main" className="px-[var(--pad)] pb-28 pt-32 lg:pt-40">
        <ContactBody />
      </main>
      <Footer />
    </>
  );
}
