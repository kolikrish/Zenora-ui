"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Eye,
  RotateCw,
  RotateCcw,
  Code2,
  EyeIcon,
  PanelRightOpen,
  SlidersHorizontal,
  Wand2,
  X,
  Terminal,
  Copy,
  Check,
} from "lucide-react";
import ComponentDelivery from "./ComponentDelivery";
import CodeViewer from "./CodeViewer";
import Sidebar from "@/components/landing/layout/Sidebar";
import ComponentActions from "./ComponentActions";
import Header from "@/components/landing/layout/Header";
import { Footer } from "@/components/landing/layout/Footer";
import { getOriginal, getOriginalDefaults } from "@/lib/originalControls";
import { ORIGINAL_COMPONENTS } from "@/components/originals";
import { generateUsageSnippet } from "@/lib/usageSnippet";
import type { Params, ParamValue } from "@/lib/effects";
import type { ComponentEntry, SortKey } from "@/lib/types";

/** Below tablet width, render the preview at a desktop-sized canvas scaled down to fit,
 *  so phones see the component as it looks on desktop instead of a squashed full-screen version. */
const DESKTOP_W = 1100;
const DESKTOP_H = 740;
function DesktopFrame({ children, lifted = false }: { children: ReactNode; lifted?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = box !== null && box.w < 768;
  // when the customize sheet is up, fit into the strip above it
  const availH = compact && lifted ? box.h * 0.4 : box ? box.h : 0;
  const scale = compact ? Math.min((box.w - 24) / DESKTOP_W, (availH - 24) / DESKTOP_H) : 1;
  return (
    <div ref={ref} className="absolute inset-0 flex justify-center transition-[padding] duration-300" style={{ alignItems: compact && lifted ? "flex-start" : "center", paddingTop: compact && lifted ? 12 : 0 }}>
      {compact ? (
        <div className="relative shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]" style={{ width: DESKTOP_W * scale, height: DESKTOP_H * scale }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: DESKTOP_W, height: DESKTOP_H, transform: `scale(${scale})` }}>
            {children}
          </div>
        </div>
      ) : (
        <div className="absolute inset-0">{children}</div>
      )}
    </div>
  );
}

function formatViews(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${n}`;
}

function typeLabel(t: string) {
  if (t === "toggle") return "boolean";
  if (t === "select") return "enum";
  if (t === "color") return "color";
  if (t === "text") return "string";
  if (t === "image") return "string";
  if (t === "imageList") return "string[]";
  if (t === "textList") return "string[]";
  if (t === "font") return "string";
  return "number";
}

/** Arrays are compared by value, since reference equality would always read as dirty. */
function sameValue(a: unknown, b: unknown) {
  if (Array.isArray(a) || Array.isArray(b)) return JSON.stringify(a) === JSON.stringify(b);
  return a === b;
}

function formatDefault(v: unknown) {
  if (Array.isArray(v)) return `${v.length} images`;
  const s = String(v);
  return s.length > 18 ? `${s.slice(0, 17)}…` : s;
}

export default function OriginalDetailView({
  entry,
  similar,
  allComponents,
  sourceCode: initialSourceCode,
  fileName: initialFileName,
  files: initialFiles,
}: {
  entry: ComponentEntry;
  similar?: ComponentEntry[];
  allComponents: ComponentEntry[];
  sourceCode?: string;
  fileName?: string;
  files?: Array<{ name: string; code: string; isEntry?: boolean }>;
}) {
  const original = getOriginal(entry.slug);
  const Comp = ORIGINAL_COMPONENTS[entry.slug];
  const isScrollAnimation = entry.slug === "scroll-animation";
  const hasInternalScroll = isScrollAnimation || entry.slug === "scroll-image-gallery" || entry.slug === "projects-scroll" || entry.slug === "sticky-cards" || entry.slug === "follow-art-scroll";
  const schema = original?.controls ?? [];

  const [params, setParams] = useState<Params>(() => getOriginalDefaults(entry.slug));
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [codeView, setCodeView] = useState<"component" | "usage">("component");
  const [componentCode, setComponentCode] = useState<string>(initialSourceCode ?? "");
  const [componentFileName, setComponentFileName] = useState<string>(initialFileName ?? `${entry.slug}.tsx`);
  const [componentFiles, setComponentFiles] = useState<Array<{ name: string; code: string; isEntry?: boolean }>>(() => {
    if (initialFiles && initialFiles.length > 0) return initialFiles;
    if (initialSourceCode) return [{ name: initialFileName ?? `${entry.slug}.tsx`, code: initialSourceCode, isEntry: true }];
    return [];
  });
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [loadingCode, setLoadingCode] = useState(!initialSourceCode);
  const [replayKey, setReplayKey] = useState(0);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const cliCommand = `npx zenora-ui-registry@latest add ${entry.slug}`;

  useEffect(() => {
    if (componentCode && componentFiles.length > 0) return;
    let cancelled = false;
    setLoadingCode(true);
    fetch(`/api/components/${entry.slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          if (data.code) setComponentCode(data.code);
          if (data.fileName) setComponentFileName(data.fileName);
          if (Array.isArray(data.files) && data.files.length > 0) {
            setComponentFiles(data.files);
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingCode(false);
      });
    return () => {
      cancelled = true;
    };
  }, [entry.slug, componentCode, componentFiles.length]);

  async function copyCliCommand() {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2000);
    } catch {}
  }

  // The left nav is the same full site index as the browse page, where search,
  // sort, and category here are purely cosmetic (there's no grid on this page
  // to apply them to), they just drive which entries the sidebar highlights.
  const [navSearch, setNavSearch] = useState("");
  const [navSort, setNavSort] = useState<SortKey>("trending");
  const [navCategory, setNavCategory] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const navCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const d of allComponents) c[d.category] = (c[d.category] || 0) + 1;
    return c;
  }, [allComponents]);

  function updateParam(key: string, value: ParamValue) {
    setParams((p) => ({ ...p, [key]: value }));
  }

  const defaults = getOriginalDefaults(entry.slug);
  const isDirty = schema.some((c) => !sameValue(params[c.key], defaults[c.key]));

  function resetParams() {
    setParams(defaults);
    setReplayKey((k) => k + 1);
  }

  const snippet = generateUsageSnippet(entry.name, schema, params);
  const currentFile = componentFiles[activeFileIndex] ?? componentFiles[0] ?? { name: componentFileName, code: componentCode };
  const activeCode = codeView === "component" ? (currentFile?.code || componentCode || snippet) : snippet;

  async function copyActiveCode() {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {}
  }

  function openDetails() {
    setCustomizeOpen(false);
    setDetailsOpen(true);
  }

  return (
    <div className="flex h-full">
      <Sidebar
        data={allComponents}
        search={navSearch}
        onSearch={setNavSearch}
        sort={navSort}
        onSort={setNavSort}
        category={navCategory}
        onCategory={setNavCategory}
        counts={navCounts}
        total={allComponents.length}
        mobileOpen={mobileFiltersOpen}
        onMobileClose={() => setMobileFiltersOpen(false)}
      />

      <main className="flex-1 min-w-0 h-full overflow-y-auto no-scrollbar">
        {/* Phones get the site navbar back, since the sidebar is hidden there */}
        <div className="md:hidden">
          <Header />
        </div>
        {/* ── Preview fills the viewport below a solid toolbar row. The
            controls used to float over the component, which covered whatever
            each component drew along its top edge. ── */}
        <div className="relative w-full h-[calc(100dvh-5rem)] md:h-screen bg-[#171717] overflow-hidden flex flex-col">
          <div className="relative z-10 shrink-0 flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-white/10 bg-[#171717]">
            {/* Left: back to the grid + component name */}
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="hidden md:flex lg:hidden items-center gap-1.5 p-2 rounded-pills bg-black/60 backdrop-blur border border-white/10 text-white/80 hover:text-white shrink-0"
                aria-label="Browse components"
              >
                <SlidersHorizontal size={14} />
              </button>
              <Link
                href="/components"
                className="flex md:hidden lg:flex items-center gap-1.5 p-2 rounded-pills bg-black/60 backdrop-blur border border-white/10 text-white/80 hover:text-white shrink-0"
                aria-label="Back to components"
              >
                <ChevronLeft size={14} />
              </Link>
              <span className="flex min-w-0 items-center gap-2 text-[13px] sm:text-sm text-white/90 sm:bg-black/60 sm:backdrop-blur sm:border sm:border-white/10 rounded-pills sm:px-3 py-1.5">
                <span className="truncate">{entry.name}</span>
                <span className="hidden sm:inline text-white/40 shrink-0">·</span>
                <span className="hidden sm:inline text-white/50 shrink-0">{entry.category}</span>
              </span>
            </div>

            {/* Right: a single Code/Preview toggle, Reset, and the
              share/copy-for-AI actions all share one pill. */}
            <div className="shrink-0 flex items-center gap-0.5 sm:gap-1 bg-black/60 backdrop-blur border border-white/10 rounded-pills p-1">
              <button
                onClick={() => setTab(tab === "preview" ? "code" : "preview")}
                aria-label={tab === "preview" ? "Show code" : "Show preview"}
                className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-pills text-sm text-white/60 hover:text-white/90 transition-colors"
              >
                {tab === "preview" ? <Code2 size={14} /> : <EyeIcon size={14} />}
                <span className="hidden sm:inline">{tab === "preview" ? "Code" : "Preview"}</span>
              </button>
              {tab === "preview" && (
                <button
                  onClick={() => setReplayKey((k) => k + 1)}
                  className="p-2 rounded-pills text-white/60 hover:text-white/90 transition-colors"
                  aria-label="Reset"
                >
                  <RotateCw size={14} />
                </button>
              )}
              <span className="hidden sm:block w-px h-5 bg-white/10 mx-0.5" />
              <button
                onClick={openDetails}
                aria-pressed={detailsOpen}
                aria-label="Component details"
                title="Component details"
                className="p-2 rounded-pills text-white/60 hover:text-white/90 transition-colors"
              >
                <PanelRightOpen size={14} />
              </button>
              <span className="hidden sm:block w-px h-5 bg-white/10 mx-0.5" />
              <div className="[&_button]:border-white/10 [&_button]:text-white/70 [&_button:hover]:text-white [&_button:hover]:border-white/30 [&_[role=menu]]:bg-charcoal">
                <ComponentActions entry={entry} snippet={snippet} compact />
              </div>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 overflow-hidden">
            {tab === "preview" ? (
              Comp && (
                <DesktopFrame lifted={false}>
                  {/* Its own boundary, so the page around it never blanks while the
                    component's code is loading. */}
                  <Suspense fallback={null}>
                    {hasInternalScroll ? (
                      <div data-shell-scroll className="absolute inset-0 overflow-y-auto no-scrollbar">
                        <Comp
                          key={replayKey}
                          {...params}
                          {...(entry.slug === "block-reveal-transition" ? { preview: true } : {})}
                        />
                      </div>
                    ) : (
                      <Comp
                        key={replayKey}
                        {...params}
                        {...(entry.slug === "block-reveal-transition" ? { preview: true } : {})}
                      />
                    )}
                  </Suspense>
                </DesktopFrame>
              )
            ) : (
              <div className="w-full h-full flex flex-col bg-[#090a0d]">
                {/* Code Viewer Sub-header */}
                <div className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-6 py-2.5 border-b border-white/10 bg-[#0d0f12]">
                  {/* Tabs: Component Code vs Usage */}
                  <div className="flex items-center gap-1.5 p-1 bg-black/50 border border-white/10 rounded-lg overflow-x-auto no-scrollbar max-w-[calc(100%-140px)]">
                    {componentFiles.length > 1 ? (
                      componentFiles.map((file, idx) => {
                        const displayName = file.name.split("/").pop() ?? file.name;
                        const isSelected = codeView === "component" && activeFileIndex === idx;
                        return (
                          <button
                            key={file.name}
                            type="button"
                            onClick={() => {
                              setCodeView("component");
                              setActiveFileIndex(idx);
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all shrink-0 ${
                              isSelected
                                ? "bg-white/15 text-white font-medium shadow-sm"
                                : "text-white/50 hover:text-white/80"
                            }`}
                          >
                            <Code2 size={13} />
                            <span className="truncate max-w-[140px] sm:max-w-none">{displayName}</span>
                            {file.isEntry && (
                              <span className="text-[10px] text-white/40 border border-white/10 px-1 rounded">entry</span>
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCodeView("component")}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all ${
                          codeView === "component"
                            ? "bg-white/15 text-white font-medium shadow-sm"
                            : "text-white/50 hover:text-white/80"
                        }`}
                      >
                        <Code2 size={13} />
                        <span className="truncate max-w-[140px] sm:max-w-none">{componentFileName}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setCodeView("usage")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all shrink-0 ${
                        codeView === "usage"
                          ? "bg-white/15 text-white font-medium shadow-sm"
                          : "text-white/50 hover:text-white/80"
                      }`}
                    >
                      <span>Usage</span>
                    </button>
                  </div>

                  {/* Right: Copy Button */}
                  <button
                    type="button"
                    onClick={copyActiveCode}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
                    title="Copy code to clipboard"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        <span className="text-emerald-400 font-sans">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span className="font-sans hidden sm:inline">
                          Copy {codeView === "component" ? (componentFiles.length > 1 ? (currentFile?.name.split("/").pop() ?? "File") : "Component") : "Usage"}
                        </span>
                        <span className="font-sans sm:hidden">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Code Content */}
                <div className="relative flex-1 min-h-0 overflow-auto p-4 sm:p-6 font-mono text-xs leading-relaxed text-zinc-300 selection:bg-white/20">
                  {loadingCode && codeView === "component" && !componentCode ? (
                    <div className="flex items-center justify-center h-full text-white/40 font-mono text-sm">
                      Loading component source...
                    </div>
                  ) : (
                    <CodeViewer code={activeCode} language="tsx" />
                  )}
                </div>
              </div>
            )}

            {/* Bottom Center Floating CLI Install Command */}
            {tab === "preview" && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto max-w-[92vw]">
                <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)] text-xs font-mono text-zinc-300 hover:border-white/25 transition-all group">
                  <Terminal size={13} className="text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                  <span className="select-all text-white/90 truncate max-w-[240px] sm:max-w-none">
                    {cliCommand}
                  </span>
                  <button
                    type="button"
                    onClick={copyCliCommand}
                    className="ml-1 p-1 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white shrink-0 cursor-pointer flex items-center justify-center"
                    title="Copy CLI command"
                    aria-label="Copy CLI command"
                  >
                    {copiedCli ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Details: slides in over the preview from the right, holding the
              info that used to live below the fold — the page never needs to
              scroll past the component now. */}
          <div
            className={`absolute top-0 right-0 bottom-0 z-20 w-[420px] max-w-[calc(100%-2.5rem)] border-l border-white/10 bg-black/80 backdrop-blur-xl shadow-[-20px_0_60px_-12px_rgba(0,0,0,0.7)] transition-transform duration-300 ease-out ${detailsOpen ? "translate-x-0" : "translate-x-full"
              }`}
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-2 px-4 py-3.5 border-b border-white/10 shrink-0">
                <h3 className="text-sm font-semibold text-white">{entry.name}</h3>
                <span className="text-xs border border-white/10 text-white/70 rounded-pills px-2 py-0.5">
                  {entry.category}
                </span>
                <button
                  onClick={() => setDetailsOpen(false)}
                  aria-label="Close details panel"
                  className="ml-auto p-1 rounded-pills text-white/60 hover:text-white/90 transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-4 [&_input]:bg-white/5 [&_input]:border-white/10 [&_input]:text-white [&_button]:border-white/10 [&_button]:text-white/80">
                <div className="flex items-center gap-3 text-xs text-white/50 mb-5">
                  <span className="flex items-center gap-1">
                    <Eye size={13} /> {formatViews(entry.views)} views
                  </span>
                  <span>•</span>
                  <span>{formatViews(entry.copies)} uses</span>
                </div>

                {/* 1. Get this component */}
                <ComponentDelivery slug={entry.slug} />

                {/* 2. Key Features & Blurb */}
                {original?.blurb && (
                  <p className="text-sm text-white/70 leading-relaxed mb-6">{original.blurb}</p>
                )}
                {original?.features && original.features.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold tracking-wide text-white/50 mb-3">KEY FEATURES</h4>
                    <ul className="space-y-2 mb-4">
                      {original.features.map((f, i) => (
                        <li key={i} className="text-sm text-white/70 flex gap-2">
                          <span className="text-white/40">·</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 3. Props */}
                <div className="border border-white/10 rounded-cards p-4 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-white">Props</h4>
                    <span className="text-xs text-white/50">{schema.length} properties</span>
                  </div>
                  <div className="flex flex-col divide-y divide-white/10">
                    {schema.map((c) => (
                      <div key={c.key} className="py-3 flex flex-col gap-1 text-sm">
                        <div className="flex items-center gap-2">
                          <code className="text-accent font-mono text-xs">{c.key}</code>
                          <span className="text-white/40 text-xs font-mono">{typeLabel(c.type)}</span>
                          <span className="text-white/40 text-xs font-mono truncate">
                            {formatDefault(c.default)}
                          </span>
                        </div>
                        <span className="text-white/70 text-xs">{c.description ?? c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Phones scroll past the preview to the site footer */}
        <div className="md:hidden">
          <Footer />
        </div>
      </main>
    </div>
  );
}

