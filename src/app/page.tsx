import { Header } from "@/components/siteify/Header";
import { Hero } from "@/components/siteify/Hero";
import { Manifesto } from "@/components/siteify/Manifesto";
import { FeaturedWork } from "@/components/siteify/FeaturedWork";
import { PixelStrip } from "@/components/siteify/PixelStrip";
import { AboutTeaser } from "@/components/siteify/AboutTeaser";
import { Services } from "@/components/siteify/Services";
import { Recognition } from "@/components/siteify/Recognition";
import { Footer } from "@/components/siteify/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="relative">
        <Hero />
        <Manifesto />
        <FeaturedWork />
        <PixelStrip tone="toGrey" dir="up" />
        <AboutTeaser />
        <Services />
        <PixelStrip tone="toBlack" dir="down" />
        <Recognition />
      </main>
      <Footer />
    </>
  );
}