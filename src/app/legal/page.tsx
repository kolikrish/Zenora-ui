import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import { Footer } from "@/components/landing/layout/Footer";
import { LegalHub } from "./LegalHub";

export const metadata: Metadata = {
  title: "Legal & Compliance Center",
  description:
    "Review legal notices, licensing agreements, privacy practices, and compliance terms for Zenora UI components and developer tools.",
  alternates: {
    canonical: "/legal",
  },
  openGraph: {
    title: "Legal & Compliance Center | Zenora UI",
    description:
      "Review legal notices, licensing agreements, privacy practices, and compliance terms for Zenora UI components and developer tools.",
    url: "https://zenora-21.vercel.app/legal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal & Compliance Center | Zenora UI",
    description:
      "Review legal notices, licensing agreements, privacy practices, and compliance terms for Zenora UI.",
  },
};

export default function LegalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-pearl">
      <Header />
      <main className="flex-1 min-w-0 min-h-0 overflow-y-auto no-scrollbar">
        <LegalHub />
      </main>
      <Footer />
    </div>
  );
}
