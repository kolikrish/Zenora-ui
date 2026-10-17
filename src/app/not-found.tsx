import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/landing/layout/Header";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page or component you are looking for does not exist on Zenora UI.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050507] text-white selection:bg-[#6367FF]/30">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Subtle background glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[360px] bg-gradient-to-tr from-[#6367FF]/15 via-[#a855f7]/10 to-transparent blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">

          {/* Big Graphic Heading */}
          <h1 className="text-7xl sm:text-9xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600 mb-4 select-none">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
            Lost in the motion?
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
            The page or component you are looking for has been moved, removed, or never existed in the library.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md mb-12">
            <Link
              href="/"
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors shadow-lg shadow-white/5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

