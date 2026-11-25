import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";
import { Navbar } from "@/components/landing/hero-old/Navbar";
import Header from "@/components/landing/layout/Header";

export const metadata: Metadata = {
  title: {
    absolute: "Zenora UI - Premium Open-Source Animated Components for React & Next.js",
  },
  description:
    "Explore curated, production-ready animated components for React and Next.js. Interactive micro-interactions, page transitions, 3D gallery effects, and GSAP/Framer Motion UI.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zenora UI - Premium Open-Source Animated Components",
    description:
      "Explore curated, production-ready animated components for React and Next.js. Interactive micro-interactions, page transitions, 3D gallery effects, and GSAP/Framer Motion UI.",
    url: "https://www.zenora-ui.in",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenora UI - Premium Open-Source Animated Components",
    description:
      "Explore curated, production-ready animated components for React and Next.js.",
  },
};

export default function Home() {
  return (
    <div className="home-page-font relative h-screen">
      <Header overlay />
      <Landing />
    </div>
  );
}

