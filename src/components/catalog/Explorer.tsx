"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BarChart3,
  Camera,
  Clapperboard,
  LayoutGrid,
  Search,
  X,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
// Sidebar is commented out as requested
// import Sidebar from "@/components/landing/layout/Sidebar";
import ComponentCard from "./ComponentCard";
import { Footer } from "@/components/landing/layout/Footer";
import type { ComponentEntry, SortKey } from "@/lib/types";

const SORT_KEYS: SortKey[] = ["trending", "recent", "copied", "recommended"];

const TAB_ICONS: Record<string, LucideIcon> = {
  Charts: BarChart3,
  Widgets: LayoutGrid,
};

// EasyUI reference navigation tabs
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

export default function Explorer({
  data,
  pinnedFirst = [],
  categoryTabs,
}: {
  data: ComponentEntry[];
  /** Slugs forced to the top of the grid, in this order, ahead of any sort. */
  pinnedFirst?: string[];
  /** When set, replaces the preview-type toggle with category tabs; the first tab is selected by default. */
  categoryTabs?: string[];
}) {
  const searchParams = useSearchParams();
  const originalsOnly = searchParams.get("view") === "originals";
  const scoped = useMemo(
    () => (originalsOnly ? data.filter((d) => d.source === "original") : data),
    [data, originalsOnly]
  );

  const initialSort = searchParams.get("sort") as SortKey | null;
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>("All");
  const [isInspirationOpen, setIsInspirationOpen] = useState(false);

  // Category handling for kit/charts tabs
  const initialCategory = searchParams.get("category");
  const [category, setCategoryState] = useState<string | null>(
    categoryTabs
      ? initialCategory && categoryTabs.includes(initialCategory)
        ? initialCategory
        : categoryTabs[0]
      : null
  );

  const setCategory = (next: string | null) => {
    setCategoryState(next);
    if (!categoryTabs) return;
    const params = new URLSearchParams(window.location.search);
    if (next && next !== categoryTabs[0]) params.set("category", next);
    else params.delete("category");
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  };

  const [sort] = useState<SortKey>(
    initialSort && SORT_KEYS.includes(initialSort) ? initialSort : "trending"
  );
  const [previewType, setPreviewType] = useState<"live" | "still">("live");

  const filtered = useMemo(() => {
    let list = scoped;

    // If charts categoryTabs are passed, use standard category filter
    if (categoryTabs && category) {
      list = list.filter((d) => d.category === category);
    } else if (activeTab !== "All") {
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
  }, [scoped, categoryTabs, category, activeTab, search, sort, pinnedFirst]);

  return (
    <div className="flex flex-1 min-h-0 w-full overflow-hidden">
      {/* 
        ========================================================================
        SIDEBAR COMMENTED OUT AS REQUESTED
        ========================================================================
        <Sidebar
          data={scoped}
          search={search}
          onSearch={setSearch}
          sort={sort}
          onSort={setSort}
          category={category}
          onCategory={setCategory}
          counts={counts}
          total={scoped.length}
          mobileOpen={mobileFiltersOpen}
          onMobileClose={() => setMobileFiltersOpen(false)}
        />
      */}

      <main
        className="flex-1 min-w-0 min-h-0 overflow-y-auto no-scrollbar"
        data-shell-scroll
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-30 pt-6 pb-16">
          {/* Breadcrumb Section */}
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-8">
            <Link href="/" className="hover:text-zinc-200 transition-colors">
              Zenora UI
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-medium">
              {categoryTabs ? `${categoryTabs.join(" & ")}` : "All components"}
            </span>
          </div>

          {/* Directory Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
            <div>
              <div className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase mb-2">
                DIRECTORY
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
                {categoryTabs ? "UI Kit Components" : "All components"}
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
                <div className="relative w-full sm:w-64">
                  <Search
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="w-full bg-[#121215] border border-white/10 hover:border-white/20 rounded-full pl-9 pr-8 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                {/* Preview Still/Live toggle */}
                {!categoryTabs && (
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
                )}
              </div>
            </div>
          </div>

          {/* Category Tabs (EasyUI style with clean active underline) */}
          {categoryTabs ? (
            <div
              role="tablist"
              aria-label="Kit category"
              className="flex items-center gap-1 bg-[#121215] border border-white/10 rounded-xl p-1 mb-8 w-fit"
            >
              {categoryTabs.map((tab) => {
                const Icon = TAB_ICONS[tab];
                const active = category === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab)}
                    className={`relative flex cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors shrink-0 focus-visible:outline-none ${
                      active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="kit-tab-highlight"
                        className="absolute inset-0 rounded-lg bg-white/10 border border-white/20"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {Icon && <Icon size={15} className={`relative ${active ? "text-white" : ""}`} />}
                    <span className="relative">{tab}</span>
                  </button>
                );
              })}
            </div>
          ) : (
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
          )}

          {/* Components Grid View */}
          {filtered.length === 0 ? (
            <div className="text-sm text-zinc-400 py-24 text-center">
              No components match your search or selected filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((entry) => (
                <ComponentCard
                  key={entry.slug}
                  entry={entry}
                  still={previewType === "still"}
                />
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
