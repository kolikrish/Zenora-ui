import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import DocsIntro from "@/components/docs/DocsIntro";
import { buildOriginalEntries } from "@/lib/originalEntries";

const data = buildOriginalEntries();

export const metadata: Metadata = {
  title: "Documentation & Getting Started",
  description:
    "Learn how to install, configure, and integrate Zenora UI animated components into your React, Next.js, and Tailwind CSS projects with Framer Motion and GSAP.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "Documentation & Getting Started | Zenora UI",
    description:
      "Learn how to install, configure, and integrate Zenora UI animated components into your React, Next.js, and Tailwind CSS projects.",
    url: "https://zenora-21.vercel.app/docs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Documentation & Getting Started | Zenora UI",
    description:
      "Learn how to install, configure, and integrate Zenora UI animated components into your React, Next.js, and Tailwind CSS projects.",
  },
};

export default function DocsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <DocsIntro allComponents={data} />
    </div>
  );
}
