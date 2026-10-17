import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import { Footer } from "@/components/landing/layout/Footer";
import { TermsOfService } from "./Tos";

export const metadata: Metadata = {
  title: "Terms of Service & License Agreement",
  description:
    "Read the Terms of Service and License Agreement for Zenora UI components, source files, and developer services.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service & License Agreement | Zenora UI",
    description:
      "Read the Terms of Service and License Agreement for Zenora UI components, source files, and developer services.",
    url: "https://zenora-21.vercel.app/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service & License Agreement | Zenora UI",
    description:
      "Read the Terms of Service and License Agreement for Zenora UI components.",
  },
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-pearl">
      <Header />
      <main className="flex-1 min-w-0 min-h-0 overflow-y-auto no-scrollbar">
        <TermsOfService />
      </main>
      <Footer />
    </div>
  );
}
