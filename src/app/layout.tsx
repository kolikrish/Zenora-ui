import type { Metadata } from "next";
import {
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Barlow_Condensed,
  Instrument_Sans,
  Instrument_Serif,
  DM_Sans,
  DM_Mono,
  DM_Serif_Display,
  Plus_Jakarta_Sans,
  Gasoek_One,
  Host_Grotesk,
  Nanum_Pen_Script,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AcceptConditionsModal from "@/components/common/AcceptConditionsModal";
import "./globals.css";

// --- Site chrome -----------------------------------------------------------
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const commitMono = JetBrains_Mono({
  variable: "--font-commit-mono",
  subsets: ["latin"],
  display: "swap",
});

// --- Component typefaces ---------------------------------------------------
// Each of these is the typeface the original source used, so the previews and
// the code people copy out match what the animation was designed with.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const gasoekOne = Gasoek_One({
  variable: "--font-gasoek-one",
  subsets: ["latin"],
  weight: ["400"],
});

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
});

const nanumPenScript = Nanum_Pen_Script({
  variable: "--font-nanum-pen-script",
  subsets: ["latin"],
  weight: ["400"],
});

const fontVars = [
  inter,
  interTight,
  commitMono,
  barlowCondensed,
  instrumentSans,
  instrumentSerif,
  dmSans,
  dmMono,
  dmSerifDisplay,
  plusJakartaSans,
  gasoekOne,
  hostGrotesk,
  nanumPenScript,
]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://zenora-21.vercel.app"),
  title: "Zenora UI | Premium Open-Source Animated component library",
  description:
    "Premium Open-Source Animated Component Library Platform for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Three.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <head />
      <body className="min-h-full flex flex-col bg-bg text-text font-sans">
        {children}
        <AcceptConditionsModal />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
