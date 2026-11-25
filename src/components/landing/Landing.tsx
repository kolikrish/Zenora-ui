"use client";

import dynamic from "next/dynamic";
import DonuteHero from "./DonuteHero";
import { LogoMarquee } from "./logo-marquee";
import { About } from "./about";
import { SmoothScroll } from "@/components/smooth-scroll";
import { NewsletterDrop } from "./NewsletterDrop";

// import { Footer2 } from "./layout/Footer2";
// import { FAQ2 } from "./FAQ2";
// import { HeroSection } from "./hero-old/HeroSection";
// import { Navbar } from "./hero-old/Navbar";

const Features = dynamic(() => import("./features").then((m) => m.Features));
const CircleGooey = dynamic(() => import("./CircleGooey"));
const Horizon = dynamic(() => import("./Horizon"));
const Rolling = dynamic(() => import("./RollingText"));
const Pricing = dynamic(() => import("./pricing").then((m) => m.Pricing));
const FAQ = dynamic(() => import("./faq").then((m) => m.FAQ));
const Footer = dynamic(() => import("./layout/Footer").then((m) => m.Footer));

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

        <NewsletterDrop />
        {/* <Footer2 /> */}
        <Footer />

      </main>
    </SmoothScroll>
  );
}

