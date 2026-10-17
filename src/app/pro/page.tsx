import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import { Footer } from "@/components/landing/layout/Footer";
import { ProComingSoon } from "./ProComingSoon";

export const metadata: Metadata = {
  title: "Pro Components & Plan (Early Access)",
  description:
    "Zenora Pro components and subscription features are launching soon. Get early access to advanced 3D animations, interactive WebGL shaders, and premium templates.",
  alternates: {
    canonical: "/pro",
  },
  openGraph: {
    title: "Pro Components & Plan (Early Access) | Zenora UI",
    description:
      "Get early access to Zenora Pro: advanced 3D animations, interactive WebGL shaders, and premium templates.",
    url: "https://zenora-21.vercel.app/pro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pro Components & Plan (Early Access) | Zenora UI",
    description:
      "Get early access to Zenora Pro: advanced 3D animations, interactive WebGL shaders, and premium templates.",
  },
};

export default function ProPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col selection:bg-primary/30">
      <Header />
      <main className="flex-1">
        <ProComingSoon />
      </main>
      <Footer />
    </div>
  );
}
