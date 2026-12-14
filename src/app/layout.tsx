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
  Outfit,
  Archivo_Black,
  Anton,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import PageLoadingProvider from "@/components/common/PageLoadingProvider";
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

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
});

const anton = Anton({
  variable: "--font-anton",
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
  outfit,
  archivoBlack,
  anton,
]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zenora-ui.in"),
  title: {
    default: "Zenora UI | Premium Open-Source Animated Component Library",
    template: "%s | Zenora UI",
  },
  verification: {
    google: "LdT3eTrL4wWrXlkMYxDv_ZVeu6vplh4Aze1sCDqkzbw"
  },
  description:
    "Premium Open-Source Animated Component Library for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Tailwind CSS.",
  keywords: [
    "react components",
    "nextjs animation",
    "framer motion components",
    "gsap components",
    "tailwind animated components",
    "ui library",
    "animated ui components",
    "web animations",
    "open source react components",
    "interactive web elements",
  ],
  authors: [{ name: "Zenora UI Team" }],
  creator: "Zenora UI",
  publisher: "Zenora UI",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.zenora-ui.in",
    siteName: "Zenora UI",
    title: "Zenora UI | Premium Open-Source Animated Component Library",
    description:
      "Premium Open-Source Animated Component Library for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Tailwind CSS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenora UI | Premium Open-Source Animated Component Library",
    description:
      "Premium Open-Source Animated Component Library for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Tailwind CSS.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <head />
      <body className="min-h-full flex flex-col bg-bg text-text font-sans">
        <PageLoadingProvider>{children}</PageLoadingProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

