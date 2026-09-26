import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import { Footer } from "@/components/landing/layout/Footer";
import { ProComingSoon } from "./ProComingSoon";

export const metadata: Metadata = {
  title: "Pro Components & Plan Coming Soon - Zenora UI",
  description:
    "Zenora Pro components and subscription features are launching soon. Get early access to advanced 3D animations and WebGL UI components.",
  alternates: {
    canonical: "/pro",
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
