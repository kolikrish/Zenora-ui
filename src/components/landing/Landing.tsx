"use client";

import dynamic from "next/dynamic";
import { SmoothScroll } from "@/components/smooth-scroll";
import { NewsletterDrop } from "./NewsletterDrop";

const HeroSection = dynamic(() => import("./hero-old/HeroSection").then((m) => m.HeroSection));
const Features = dynamic(() => import("./features").then((m) => m.Features));
const CircleGooey = dynamic(() => import("./CircleGooey"));
const Horizon = dynamic(() => import("./Horizon"));
const Rolling = dynamic(() => import("./RollingText"));
const FAQ = dynamic(() => import("./faq").then((m) => m.FAQ));
const Footer2 = dynamic(() => import("./layout/Footer2").then((m) => m.Footer2));

export default function Landing() {
  return (
    <SmoothScroll>
      <main className="relative w-full flex flex-col">

        {/* <Navbar /> */}
        {/* <DonuteHero /> */}
        {/* <LogoMarquee /> */}
        {/* <About /> */}

        <HeroSection />
        <Features />
        <CircleGooey />
        <Horizon />
        <Rolling />
        <FAQ />

        <NewsletterDrop />
        {/* <Footer /> */}

        <Footer2 />

      </main>
    </SmoothScroll>
  );
}

