import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import Explorer from "@/components/catalog/Explorer";
import { buildOriginalEntries } from "@/lib/originalEntries";

const data = buildOriginalEntries();

// Newest additions lead the grid, in this order, whatever the sort is set to.
// `addedRank` can't carry this on its own: it's derived from position in the
// ORIGINALS array, and new entries get slotted in beside their relatives there
// rather than appended, so it tracks grouping rather than recency.
const NEW_COMPONENTS = [
  "circular-states",
  "leonardo-ai",
  "iphone-duo",
  "text-scramble",
  "text-animation",
  "maven-transition",
  "grid-infinite",
  "spiral-gallery",
  "ink-reveal-cursor",
  "counter-loader-hero",
  "mask-page-transition",
  "falling-image-trail",
  "luma-login-card",
];

export const metadata: Metadata = {
  title: "Animated React Components Catalog",
  description:
    "Browse the full catalog of animated React and Next.js components in Zenora UI: text animations, hover effects, interactive 3D galleries, page transitions, loaders, and forms.",
  alternates: {
    canonical: "/components",
  },
  openGraph: {
    title: "Animated React Components Catalog | Zenora UI",
    description:
      "Browse the full catalog of animated React and Next.js components in Zenora UI: text animations, hover effects, interactive 3D galleries, page transitions, loaders, and forms.",
    url: "https://www.zenora-ui.in/components",
  },
  twitter: {
    card: "summary_large_image",
    title: "Animated React Components Catalog | Zenora UI",
    description:
      "Browse the full catalog of animated React and Next.js components in Zenora UI.",
  },
};

export default function ComponentsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      {/* Explorer reads ?view= with useSearchParams, which opts it out of
          prerendering. Without this boundary the production build fails on
          /components, even though dev renders it fine. */}
      <Suspense fallback={<div className="flex-1 min-h-0" />}>
        <Explorer data={data} pinnedFirst={NEW_COMPONENTS} />
      </Suspense>
    </div>
  );
}
