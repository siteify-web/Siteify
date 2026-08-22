import type { Metadata } from "next";
import { Vazirmatn, Caveat } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/siteify/SmoothScroll";
import { Preloader } from "@/components/siteify/Preloader";
import { PixelWipe } from "@/components/siteify/PixelWipe";
import { Cursor } from "@/components/siteify/Cursor";
import { JsonLd } from "@/components/siteify/JsonLd";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["latin", "arabic"],
  display: "swap",
});

const morabba = localFont({
  variable: "--font-morabba",
  src: "../fonts/Morabba-VF.ttf",
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "سایتیفای — لندینگ پیج‌هایی که شبیه قالب نیستند.",
  description:
    "سایتیفای استودیوی مستقل طراحی است که لندینگ پیج‌های تخصصی و تبدیل‌محور می‌سازد. بدون قالب. همیشه.",
  keywords: [
    "سایتیفای",
    "طراحی لندینگ پیج",
    "استودیو طراحی",
    "طراحی وب اختصاصی",
    "لندینگ پیج تخصصی",
  ],
  authors: [{ name: "سایتیفای استودیو" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "سایتیفای — لندینگ پیج‌هایی که شبیه قالب نیستند.",
    description: "استودیوی مستقل طراحی که لندینگ پیج‌های تبدیل‌محور می‌سازد.",
    siteName: "سایتیفای",
    type: "website",
    url: SITE_URL,
    locale: "fa_IR",
    images: [
      {
        url: `${SITE_URL}/og/og-default.png`,
        width: 1200,
        height: 630,
        alt: "سایتیفای",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "سایتیفای",
    description: "لندینگ پیج‌هایی که شبیه قالب نیستند.",
    images: [`${SITE_URL}/og/og-default.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="theme-color" content="#0c0c0c" />
      </head>
      <body className={`${vazir.variable} ${morabba.variable} ${caveat.variable} antialiased bg-background text-foreground`}>
        <div className="noise" aria-hidden="true" />
        <Cursor />
        <div
          style={{ display: "none" }}
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: the pinned-reference system — absolute black, one fire-orange accent, a single variable grotesque at extreme weight contrast — the portfolio-as-proof, refusing template agency sites.
OWN-WORLD: #0C0C0C ground, #151515 panels, #FF4D00 accent words and square markers, hairline rules, tiny modular labels, grey #D8D8D4 light sections, draggable work slider, percentage preloader.
STORY: the visitor lands in black, reads a giant claim with two motion pills, scrubs a word-lit manifesto, tears through the split work columns, meets the studio on grey (portrait, counting numbers), opens the services, reads the recognition rows, and closes a project.
FIRST VIEWPORT: preloader (label + Persian percent counter) into the hero — two tiny labels up top, a giant three-line claim with the orange accent word, one-line subtitle, scroll cue at the bottom edge.
FORM: pinned-reference portfolio, client-chosen; user pin beats the roll.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`,
          }}
        />
        <a href="#main" className="skip-link">
          پرش به محتوای اصلی
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "سایتیفای",
            alternateName: "Siteify",
            url: SITE_URL,
            logo: `${SITE_URL}/logo.svg`,
            description: metadata.description,
            email: "hello@siteify.ir",
            sameAs: [
              "https://instagram.com/siteify.web",
              "https://x.com/siteify.studio",
              "https://linkedin.com/company/siteify",
              "https://dribbble.com/siteify",
            ],
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "سایتیفای",
            url: SITE_URL,
            inLanguage: "fa-IR",
          }}
        />
        <PixelWipe>
          <SmoothScroll />
          <Preloader>{children}</Preloader>
        </PixelWipe>
      </body>
    </html>
  );
}
