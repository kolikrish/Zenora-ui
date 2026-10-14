"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Search,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import MediaPreview from "@/components/catalog/MediaPreview";
import { useFavorites } from "@/lib/favorites";
import { CATEGORY_ORDER, type ComponentEntry, type SortKey } from "@/lib/types";

const PREVIEW_W = 260;
const PREVIEW_H = 150;
const HOVER_DELAY = 150; // avoids mounting a live preview for every item you sweep past

// Tooltip for the collapsed rail.
function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="relative group">
      {children}
      <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap rounded-medium bg-charcoal border border-border px-2.5 py-1 text-xs text-chalk opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 z-50 shadow-lg">
        {text}
      </span>
    </div>
  );
}

export default function Sidebar({
  data,
  search,
  onSearch,
  category,
  onCategory,
  counts,
  total,
  mobileOpen = false,
  onMobileClose,
}: {
  data: ComponentEntry[];
  search: string;
  onSearch: (v: string) => void;
  sort?: SortKey;
  onSort?: (v: SortKey) => void;
  category: string | null;
  onCategory: (v: string | null) => void;
  counts: Record<string, number>;
  total: number;
  /** Below `lg` the sidebar is an off-canvas drawer instead of a static column. */
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const pathname = usePathname();
  const activeSlug = pathname?.startsWith("/components/") ? pathname.split("/")[2] : null;

  // Saved from the heart on any component page. Ordered by the stored list so
  // the most recently saved sits at the bottom, matching the order they were added.
  const favorites = useFavorites();
  const favoriteEntries = useMemo(
    () => favorites.map((slug) => data.find((d) => d.slug === slug)).filter((d): d is ComponentEntry => !!d),
    [favorites, data],
  );

  const [preview, setPreview] = useState<{ entry: ComponentEntry; top: number; left: number } | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isShowing = useRef(false);

  // ── Collapse state ────────────────────────────────────────────────────
  const [hoverCollapsed, setHoverCollapsed] = useState(true);
  const collapsed = hoverCollapsed && !mobileOpen;

  function toggleCollapsed() {
    setHoverCollapsed((c) => !c);
  }

  function clearHoverTimer() {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  }

  function positionFor(el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    const left = rect.right + 12;
    const top = Math.min(Math.max(rect.top - 8, 8), window.innerHeight - PREVIEW_H - 8);
    return { top, left };
  }

  function handleEnter(entry: ComponentEntry, el: HTMLElement) {
    clearHoverTimer();
    if (isShowing.current) {
      setPreview({ entry, ...positionFor(el) });
      return;
    }
    hoverTimer.current = setTimeout(() => {
      isShowing.current = true;
      setPreview({ entry, ...positionFor(el) });
    }, HOVER_DELAY);
  }

  function handleLeave() {
    clearHoverTimer();
    isShowing.current = false;
    setPreview(null);
  }

  useEffect(() => {
    onMobileClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const groups = useMemo(() => {
    const q = search.trim().toLowerCase();
    const byCategory = new Map<string, ComponentEntry[]>();
    for (const entry of data) {
      if (q && !entry.name.toLowerCase().includes(q)) continue;
      const list = byCategory.get(entry.category) ?? [];
      list.push(entry);
      byCategory.set(entry.category, list);
    }
    const orderedKeys = [
      ...CATEGORY_ORDER.filter((c) => byCategory.has(c)),
      ...[...byCategory.keys()].filter((c) => !(CATEGORY_ORDER as readonly string[]).includes(c)),
    ];
    return orderedKeys.map((cat) => ({
      category: cat,
      entries: [...(byCategory.get(cat) ?? [])].sort((a, b) => a.name.localeCompare(b.name)),
    }));
  }, [data, search]);

  return (
    <>
      {/* Backdrop: mobile/tablet only, and only while the drawer is open. */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[55] bg-void/70 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}
      <aside
        onMouseEnter={() => setHoverCollapsed(false)}
        onMouseLeave={() => setHoverCollapsed(true)}
        className={`fixed inset-y-0 left-0 z-[60] bg-bg border-r border-border overflow-y-auto overflow-x-hidden no-scrollbar transition-[width,padding,transform] duration-[420ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:z-auto lg:shrink-0 lg:h-full lg:translate-x-0 ${
          collapsed
            ? "w-[60px] lg:w-[60px] px-2"
            : "w-[280px] lg:w-[280px] max-w-[82vw] px-4"
        }`}
      >
        {/* ── Header: toggle + (search when expanded) ── */}
        <div
          className={`mb-4 flex transition-[justify-content] duration-300 ${collapsed ? "flex-col items-center" : "items-center justify-end"}`}
        >
          <Tooltip text={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            <button
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="p-2 rounded-lg text-muted hover:text-chalk hover:bg-panel transition-all"
            >
              {collapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
            </button>
          </Tooltip>
        </div>

        {/* Search */}
        <div
          className={`relative overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-out ${
            collapsed ? "max-h-0 opacity-0 mb-0 pointer-events-none" : "max-h-16 opacity-100 mb-5"
          }`}
        >
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            ref={searchInputRef}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={`Filter ${total} components…`}
            tabIndex={collapsed ? -1 : 0}
            className="w-full bg-charcoal border border-border rounded-pills pl-9 pr-9 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted border border-border rounded-small px-1.5 py-0.5">
            /
          </kbd>
        </div>

        <div className="relative">
          {/* Collapsed rail */}
          <nav
            className={`flex flex-col gap-0.5 transition-opacity duration-200 ${
              collapsed ? "opacity-100 delay-150" : "opacity-0 pointer-events-none absolute inset-0 overflow-hidden"
            }`}
            onMouseLeave={handleLeave}
          >
            <div className="flex flex-col gap-0.5 items-center">
              <Tooltip text="Search">
                <button
                  onClick={() => {
                    setHoverCollapsed(false);
                    requestAnimationFrame(() => searchInputRef.current?.focus());
                  }}
                  className="flex justify-center py-2 rounded-medium text-muted hover:text-chalk transition-colors"
                >
                  <Search size={20} />
                </button>
              </Tooltip>
            </div>
          </nav>

          {/* ── Expanded: full sidebar categories & components ── */}
          <div
            className={`transition-opacity duration-200 ${
              collapsed ? "opacity-0 pointer-events-none absolute inset-0 overflow-hidden" : "opacity-100 delay-150"
            }`}
          >
            {groups.length === 0 ? (
              <p className="text-sm text-muted px-0.5">No components match &ldquo;{search}&rdquo;.</p>
            ) : (
              <nav className="flex flex-col gap-5" onMouseLeave={handleLeave}>
                {favoriteEntries.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between w-full text-xs font-medium mb-2 px-0.5 text-muted">
                      <span className="uppercase tracking-wide flex items-center gap-1.5">
                        <Heart size={11} className="text-accent fill-accent" />
                        Favorites
                      </span>
                      <span className="text-[10px] tabular-nums">{favoriteEntries.length}</span>
                    </div>
                    <div className="flex flex-col">
                      {favoriteEntries.map((entry) => (
                        <Link
                          key={`fav-${entry.slug}`}
                          href={`/components/${entry.slug}`}
                          onMouseEnter={(e) => handleEnter(entry, e.currentTarget)}
                          className={`text-sm rounded-medium px-2.5 py-1.5 -mx-0.5 transition-colors truncate ${
                            entry.slug === activeSlug
                              ? "bg-slate text-chalk"
                              : "text-pearl hover:bg-panel hover:text-chalk"
                          }`}
                        >
                          {entry.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {groups.map(({ category: cat, entries }) => (
                  <div key={cat}>
                    <button
                      onClick={() => onCategory(category === cat ? null : cat)}
                      className={`flex items-center justify-between w-full text-xs font-medium mb-2 px-0.5 transition-colors ${
                        category === cat ? "text-chalk" : "text-muted hover:text-pearl"
                      }`}
                    >
                      <span className="uppercase tracking-wide">{cat}</span>
                      <span className="text-[10px] tabular-nums">{counts[cat] ?? entries.length}</span>
                    </button>
                    <div className="flex flex-col">
                      {entries.map((entry) => {
                        const isActive = entry.slug === activeSlug;
                        return (
                          <Link
                            key={entry.slug}
                            href={`/components/${entry.slug}`}
                            onMouseEnter={(e) => handleEnter(entry, e.currentTarget)}
                            className={`text-sm rounded-medium px-2.5 py-1.5 -mx-0.5 transition-colors truncate ${
                              isActive
                                ? "bg-slate text-chalk"
                                : "text-pearl hover:bg-panel hover:text-chalk"
                            }`}
                          >
                            {entry.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            )}
          </div>
        </div>
      </aside>

      {/* Hover preview popup */}
      {preview && (
        <div
          className="hidden lg:block fixed z-50 pointer-events-none rounded-cards border border-border bg-card shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] overflow-hidden transition-[top,left] duration-150 ease-out"
          style={{ top: preview.top, left: preview.left, width: PREVIEW_W }}
        >
          <div className="bg-void" style={{ height: PREVIEW_H }}>
            <MediaPreview entry={preview.entry} className="w-full h-full" />
          </div>
          <div className="px-2.5 py-2 flex items-center justify-between gap-2 border-t border-border-soft">
            <span className="text-xs text-chalk truncate">{preview.entry.name}</span>
            <span className="text-[10px] text-muted shrink-0">{preview.entry.category}</span>
          </div>
        </div>
      )}
    </>
  );
}
