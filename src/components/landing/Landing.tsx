"use client";

import DonuteHero from "./DonuteHero";
import type { ComponentEntry } from "@/lib/types";
import { LogoMarquee } from "./logo-marquee";
import { About } from "./about";
import { Features } from "./features";
import CircleGooey from "./CircleGooey";
import Horizon from "./Horizon";
import { Pricing } from "./pricing";
import { FAQ } from "./faq";
import { Footer } from "../layout/Footer";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function Landing({
  featured,
  total,
  playground,
  componentCount,
  uiKitCount,
}: {
  featured: ComponentEntry[];
  total: number;
  playground: ComponentEntry[];
  componentCount: number;
  uiKitCount: number;
}) {
  return (
    <SmoothScroll>
      <main className="relative w-full flex flex-col">
        <DonuteHero />
        <LogoMarquee />
        <About />
        <Features />
        <CircleGooey />
        <Horizon />
        <Pricing />
        <FAQ />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
