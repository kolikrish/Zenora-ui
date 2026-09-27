"use client";

import DonuteHero from "./DonuteHero";
import { LogoMarquee } from "./logo-marquee";
import { About } from "./about";
import { Features } from "./features";
import CircleGooey from "./CircleGooey";
import Horizon from "./Horizon";
import { Pricing } from "./pricing";
import { FAQ } from "./faq";
import { Footer } from "./layout/Footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import Rolling from "./RollingText";

export default function Landing() {
  return (
    <SmoothScroll>
      <main className="relative w-full flex flex-col">
        <DonuteHero />
        <LogoMarquee />
        <About />
        <Features />
        <CircleGooey />
        <Horizon />
        <Rolling />
        <Pricing />
        <FAQ />
        <Footer />
      </main>
    </SmoothScroll>
  );
}

