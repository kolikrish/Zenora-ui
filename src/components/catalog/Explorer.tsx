"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Camera,
  Clapperboard,
  Search,
  X,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useRef } from "react";
import ComponentCard from "./ComponentCard";
import { Footer } from "@/components/landing/layout/Footer";
import type { ComponentEntry, SortKey } from "@/lib/types";

const SORT_KEYS: SortKey[] = ["trending", "recent", "copied", "recommended"];

// Directory navigation tabs
const DIRECTORY_TABS = [
  "All",
  "Recent",
  "Motion",
  "Buttons",
  "Navigation",
  "Feedback",
  "Overlays",
  "Forms",
  "Auth",
] as const;

type SectionDef = {
  id: string;
  title: string;
  description: string;
  match: (slug: string, category: string) => boolean;
};

const SECTION_DEFS: SectionDef[] = [
  {
    id: "galleries",
    title: "Galleries & 3D",
    description: "Immersive 3D environments, perspective viewports, and interactive image galleries.",
    match: (slug, cat) =>
      cat === "Galleries" ||
      cat === "Gallery" ||
      [
        "grid-infinite",
        "lumina-gallery",
        "spiral-gallery",
        "iphone-duo",
        "scroll-tunnel",
        "hover-name-gallery",
        "image-reveal",
        "ascii-image-reveal",
      ].includes(slug),
  },
  {
    id: "transitions",
    title: "Transitions",
    description: "Cinematic full-page transitions, SVG mask reveals, and staggered animations.",
    match: (slug, cat) =>
      cat === "Transitions" ||
      [
        "mask-page-transition",
        "dual-stairs-transition",
        "blob-transition",
        "maven-transition",
        "page-transition",
        "swap-transition",
      ].includes(slug),
  },
  {
    id: "hover",
    title: "Hover & Cards",
    description: "Physics-driven micro-interactions, magnetic elements, and tactile card states.",
    match: (slug, cat) =>
      cat === "Hover" ||
      [
        "list-hover-cards",
        "magnetic-cards",
        "falling-image-trail",
        "ink-reveal-cursor",
      ].includes(slug),
  },
  {
    id: "typography",
    title: "Typography & Text",
    description: "Kinetic text animations, decoding scramble effects, and SVG hover interactions.",
    match: (slug, cat) =>
      cat === "Typography" ||
      ["text-scramble", "text-animation", "svg-text-hover"].includes(slug),
  },
  {
    id: "navigation",
    title: "Navigation & Headers",
    description: "Split-text navigation menus, numerical loaders, and hero entrance gateways.",
    match: (slug, cat) =>
      cat === "Navigation" ||
      cat === "Hero" ||
      cat === "Animations" ||
      ["nav-animation", "counter-loader-hero", "access-gateway"].includes(slug),
  },
  {
    id: "forms",
    title: "Forms & Gateways",
    description: "Glassmorphic authentication cards and interactive input gateways.",
    match: (slug, cat) =>
      cat === "Forms" || ["luma-login-card"].includes(slug),
  },
];

export default function Explorer({
  data,
  pinnedFirst = [],
}: {
  data: ComponentEntry[];
  /** Slugs forced to the top of the grid, in this order, ahead of any sort. */
  pinnedFirst?: string[];
}) {
  const searchParams = useSearchParams();
  const originalsOnly = searchParams.get("view") === "originals";
  const scoped = useMemo(
    () => (originalsOnly ? data.filter((d) => d.source === "original") : data),
    [data, originalsOnly]
  );

  const initialSort = searchParams.get("sort") as SortKey | null;
  const [search, setSearch] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [isInspirationOpen, setIsInspirationOpen] = useState(false);

  const [sort] = useState<SortKey>(
    initialSort && SORT_KEYS.includes(initialSort) ? initialSort : "trending"
  );
  const [previewType, setPreviewType] = useState<"live" | "still">("still");

  const filtered = useMemo(() => {
    let list = scoped;

    if (activeTab !== "All") {
      if (activeTab === "Recent") {
        list = list.filter(
          (d) => pinnedFirst.includes(d.slug) || d.addedRank <= 1010
        );
      } else if (activeTab === "Motion") {
        list = list.filter((d) =>
          ["Transitions", "Animations", "Cursors", "Hover"].includes(d.category)
        );
      } else if (activeTab === "Buttons") {
        list = list.filter(
          (d) =>
            d.category === "Hover" ||
            d.slug.includes("button") ||
            d.slug.includes("card") ||
            d.slug.includes("magnetic")
        );
      } else if (activeTab === "Navigation") {
        list = list.filter(
          (d) => d.category === "Navigation" || d.category === "Hero"
        );
      } else if (activeTab === "Feedback") {
        list = list.filter(
          (d) =>
            d.slug.includes("reveal") ||
            d.slug.includes("scroll") ||
            d.category === "Typography"
        );
      } else if (activeTab === "Overlays") {
        list = list.filter(
          (d) =>
            d.category === "Transitions" ||
            d.slug.includes("transition") ||
            d.slug.includes("loader") ||
            d.slug.includes("mask")
        );
      } else if (activeTab === "Forms") {
        list = list.filter((d) => d.category === "Forms" || d.slug.includes("login"));
      } else if (activeTab === "Auth") {
        list = list.filter(
          (d) =>
            d.slug.includes("login") ||
            d.slug.includes("auth") ||
            d.slug.includes("gateway") ||
            d.category === "Forms"
        );
      } else {
        list = list.filter(
          (d) => d.category.toLowerCase() === activeTab.toLowerCase()
        );
      }
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.slug.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "trending") sorted.sort((a, b) => b.views - a.views);
    else if (sort === "copied") sorted.sort((a, b) => b.copies - a.copies);
    else if (sort === "recent" || activeTab === "Recent") {
      sorted.sort((a, b) => a.addedRank - b.addedRank);
    }

    if (pinnedFirst.length === 0 || activeTab !== "All") return sorted;
    const pinned = pinnedFirst
      .map((slug) => sorted.find((d) => d.slug === slug))
      .filter((d): d is ComponentEntry => Boolean(d));
    return [...pinned, ...sorted.filter((d) => !pinnedFirst.includes(d.slug))];
  }, [scoped, activeTab, search, sort, pinnedFirst]);

  // Group filtered components into distinct sections like Skiper UI
  const sections = useMemo(() => {
    const result: Array<{
      id: string;
      title: string;
      description: string;
      components: ComponentEntry[];
    }> = [];

    const matchedSlugs = new Set<string>();

    for (const def of SECTION_DEFS) {
      const comps = filtered.filter((d) => def.match(d.slug, d.category));
      if (comps.length > 0) {
        // If on "All" tab, preserve priority of pinnedFirst items within each section
        let sortedComps = comps;
        if (activeTab === "All" && pinnedFirst.length > 0) {
          const pinnedInSec = pinnedFirst
            .map((slug) => comps.find((c) => c.slug === slug))
            .filter((c): c is ComponentEntry => Boolean(c));
          const rest = comps.filter((c) => !pinnedFirst.includes(c.slug));
          sortedComps = [...pinnedInSec, ...rest];
        }

        result.push({
          id: def.id,
          title: def.title,
          description: def.description,
          components: sortedComps,
        });

        comps.forEach((c) => matchedSlugs.add(c.slug));
      }
    }

    // Safety fallback for any newly added components not yet in SECTION_DEFS
    const remaining = filtered.filter((d) => !matchedSlugs.has(d.slug));
    if (remaining.length > 0) {
      result.push({
        id: "other",
        title: "Other Components",
        description: "Additional interactive UI components and experiments.",
        components: remaining,
      });
    }

    return result;
  }, [filtered, activeTab, pinnedFirst]);

  return (
    <div className="flex flex-1 min-h-0 w-full overflow-hidden">
      <main
        className="flex-1 min-w-0 min-h-0 overflow-y-auto no-scrollbar"
        data-shell-scroll
      >
        <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-12 pt-6 pb-16">
          {/* Breadcrumb Section */}
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-8">
            <Link href="/" className="hover:text-zinc-200 transition-colors">
              Zenora UI
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-medium">All components</span>
          </div>

          {/* Directory Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
            <div>
              <div className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase mb-2">
                DIRECTORY
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
                All components
              </h1>
              <p className="text-sm sm:text-sm text-zinc-400 max-w-xl mb-14">
                {scoped.length} components. Crafted with spring physics, copy-paste ownership,
                zero configuration.
              </p>
            </div>

            {/* Right Side: A note on inspiration + Search bar */}
            <div className="flex flex-col items-start md:items-end gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsInspirationOpen(true)}
                className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles size={13} className="text-zinc-400" />
                A note on inspiration
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <motion.div
                  className="relative h-10 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#121215] text-zinc-400 transition-colors hover:border-white/20 focus-within:border-white/30 focus-within:text-white"
                  initial={false}
                  animate={{ width: searchExpanded || search ? 256 : 40 }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                >
                  {!searchExpanded && !search ? (
                    <button
                      type="button"
                      aria-label="Search components"
                      onClick={() => {
                        setSearchExpanded(true);
                        requestAnimationFrame(() => searchInputRef.current?.focus());
                      }}
                      className="absolute inset-0 grid place-items-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                    >
                      <Search size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <>
                      <Search
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        ref={searchInputRef}
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setSearch("");
                            setSearchExpanded(false);
                            e.currentTarget.blur();
                          }
                        }}
                        onBlur={() => {
                          if (!search) setSearchExpanded(false);
                        }}
                        placeholder="Search components..."
                        aria-label="Search components"
                        className="h-full w-full bg-transparent pl-10 pr-9 text-sm text-white placeholder-zinc-500 outline-none"
                      />
                      {search && (
                        <button
                          type="button"
                          aria-label="Clear search"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setSearch("");
                            searchInputRef.current?.focus();
                          }}
                          className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      )}
                    </>
                  )}
                </motion.div>

                {/* Preview Still/Live toggle */}
                <div className="hidden sm:flex items-center gap-1 bg-[#121215] border border-white/10 rounded-full p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewType("live")}
                    className={`p-1.5 rounded-full transition-colors ${
                      previewType === "live" ? "bg-white/10 text-white" : "text-zinc-400"
                    }`}
                    title="Animated preview"
                  >
                    <Clapperboard size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewType("still")}
                    className={`p-1.5 rounded-full transition-colors ${
                      previewType === "still" ? "bg-white/10 text-white" : "text-zinc-400"
                    }`}
                    title="Still preview"
                  >
                    <Camera size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Directory Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar mb-14">
            {DIRECTORY_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-3 text-sm font-medium transition-colors shrink-0 cursor-pointer ${
                    active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.div
                      layoutId="active-directory-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Components Sections View */}
          {sections.length === 0 ? (
            <div className="text-sm text-zinc-400 py-24 text-center">
              No components match your search or selected filter.
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-20">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-6">
                  {/* Section Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                          {section.title}
                        </h2>
                        <span className="text-xs font-mono text-zinc-400 bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                          {section.components.length}
                        </span>
                      </div>
                      {section.description && (
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                          {section.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Section Grid */}
                  <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
                    {section.components.map((entry, index) => (
                      <ComponentCard
                        key={entry.slug}
                        entry={entry}
                        still={previewType === "still"}
                        previewShape={
                          ["tall", "compact", "regular", "compact", "tall", "regular"][index % 6] as
                            | "compact"
                            | "regular"
                            | "tall"
                        }
                        className="mb-5 break-inside-avoid sm:mb-6"
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Inspiration Dialog Modal */}
          <AnimatePresence>
            {isInspirationOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                onClick={() => setIsInspirationOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="relative max-w-lg w-full bg-[#121215] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setIsInspirationOpen(false)}
                    className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                  <div className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase mb-2">
                    CRAFT & PHILOSOPHY
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    A note on inspiration
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    Zenora UI is crafted for modern interfaces with spring physics, tactile feedback,
                    and genuine copy-paste ownership. Inspired by artisanal micro-interactions, kinetic
                    typography, and organic motion design.
                  </p>
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-400 font-mono">
                    <span>Zero configuration</span>
                    <span>•</span>
                    <span>React 19 & Next.js</span>
                    <span>•</span>
                    <span>Spring Physics</span>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
