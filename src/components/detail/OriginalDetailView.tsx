"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ChevronDown,
  ChevronLeft,
  Code2,
  Copy,
  Check,
  Eye,
  GripVertical,
  PanelLeft,
  PanelRightOpen,
  RotateCw,
  Search,
  X,
} from "lucide-react";
import ComponentDelivery from "./ComponentDelivery";
import CodeViewer from "./CodeViewer";
import ComponentActions from "./ComponentActions";
import { getOriginal, getOriginalDefaults } from "@/lib/originalControls";
import { ORIGINAL_COMPONENTS } from "@/components/originals";
import { generateUsageSnippet } from "@/lib/usageSnippet";
import type { Params } from "@/lib/effects";
import { CATEGORY_ORDER, type ComponentEntry } from "@/lib/types";

type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

const PACKAGE_MANAGERS: { id: PackageManager; prefix: string }[] = [
  { id: "npm", prefix: "npx" },
  { id: "pnpm", prefix: "pnpm dlx" },
  { id: "yarn", prefix: "yarn dlx" },
  { id: "bun", prefix: "bunx" },
];

/** Below tablet width, render the preview at a desktop-sized canvas scaled down to fit,
 *  so phones see the component as it looks on desktop instead of a squashed full-screen version. */
const DESKTOP_W = 1100;
const DESKTOP_H = 740;
function DesktopFrame({ children }: { children: ReactNode }) {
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
  const scale = compact
    ? Math.min((box.w - 24) / DESKTOP_W, (box.h - 24) / DESKTOP_H)
    : 1;
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center">
      {compact ? (
        <div
          className="relative shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]"
          style={{ width: DESKTOP_W * scale, height: DESKTOP_H * scale }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{
              width: DESKTOP_W,
              height: DESKTOP_H,
              transform: `scale(${scale})`,
            }}
          >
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

function formatDefault(v: unknown) {
  if (Array.isArray(v)) return `${v.length} images`;
  const s = String(v);
  return s.length > 18 ? `${s.slice(0, 17)}…` : s;
}

export default function OriginalDetailView({
  entry,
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
  const hasInternalScroll =
    isScrollAnimation ||
    entry.slug === "scroll-image-gallery" ||
    entry.slug === "projects-scroll" ||
    entry.slug === "sticky-cards" ||
    entry.slug === "follow-art-scroll" ||
    entry.slug === "leonardo-ai";
  const schema = original?.controls ?? [];

  const [params] = useState<Params>(() => getOriginalDefaults(entry.slug));
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [codeView, setCodeView] = useState<"component" | "usage">("component");
  const [componentCode, setComponentCode] = useState<string>(initialSourceCode ?? "");
  const [componentFileName, setComponentFileName] = useState<string>(
    initialFileName ?? `${entry.slug}.tsx`
  );
  const [componentFiles, setComponentFiles] = useState<
    Array<{ name: string; code: string; isEntry?: boolean }>
  >(() => {
    if (initialFiles && initialFiles.length > 0) return initialFiles;
    if (initialSourceCode) {
      return [
        {
          name: initialFileName ?? `${entry.slug}.tsx`,
          code: initialSourceCode,
          isEntry: true,
        },
      ];
    }
    return [];
  });
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [loadingCode, setLoadingCode] = useState(!initialSourceCode);
  const [replayKey, setReplayKey] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSearch, setDrawerSearch] = useState("");
  const [pm, setPm] = useState<PackageManager>("npm");
  const [pmOpen, setPmOpen] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const pmRef = useRef<HTMLDivElement>(null);
  const actionBoundsRef = useRef<HTMLDivElement>(null);
  const isDraggingActionsRef = useRef(false);

  const selectedPm = PACKAGE_MANAGERS.find((item) => item.id === pm) ?? PACKAGE_MANAGERS[0];
  const cliCommand = `${selectedPm.prefix} zenora-ui-registry@latest add ${entry.slug}`;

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
      .catch(() => { })
      .finally(() => {
        if (!cancelled) setLoadingCode(false);
      });
    return () => {
      cancelled = true;
    };
  }, [entry.slug, componentCode, componentFiles.length]);

  useEffect(() => {
    if (!pmOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!pmRef.current?.contains(e.target as Node)) setPmOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPmOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pmOpen]);

  useEffect(() => {
    if (!drawerOpen && !detailsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDetailsOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, detailsOpen]);

  async function copyCliCommand() {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2000);
    } catch { }
  }

  const groupedComponents = useMemo(() => {
    const q = drawerSearch.trim().toLowerCase();
    const byCategory = new Map<string, ComponentEntry[]>();
    for (const item of allComponents) {
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        continue;
      }
      const list = byCategory.get(item.category) ?? [];
      list.push(item);
      byCategory.set(item.category, list);
    }
    const orderedKeys = [
      ...CATEGORY_ORDER.filter((c) => byCategory.has(c)),
      ...[...byCategory.keys()].filter(
        (c) => !(CATEGORY_ORDER as readonly string[]).includes(c)
      ),
    ];
    return orderedKeys.map((category) => ({
      category,
      entries: [...(byCategory.get(category) ?? [])].sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    }));
  }, [allComponents, drawerSearch]);

  const snippet = generateUsageSnippet(entry.name, schema, params);
  const currentFile =
    componentFiles[activeFileIndex] ??
    componentFiles[0] ?? { name: componentFileName, code: componentCode };
  const activeCode =
    codeView === "component"
      ? currentFile?.code || componentCode || snippet
      : snippet;

  async function copyActiveCode() {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch { }
  }

  function handleReload() {
    if (tab !== "preview") setTab("preview");
    setReplayKey((k) => k + 1);
  }

  return (
    <div className="relative w-full h-dvh bg-[#171717] overflow-hidden select-none">
      {/* ── Top-Left Floating Drawer Toggle (opens component switcher / back) ── */}
      <div className="fixed top-4 left-4 sm:top-5 sm:left-5 z-[60]">
        <div className="relative group/tip">
          <button
            type="button"
            onClick={() => {
              setDetailsOpen(false);
              setDrawerOpen(true);
            }}
            aria-label="Browse components"
            className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#0b0b0e]/80 backdrop-blur-xl border border-white/12 text-white/75 hover:text-white hover:border-white/25 transition-all cursor-pointer"
          >
            <PanelLeft size={16} />
          </button>
          <span className="pointer-events-none absolute left-0 top-full mt-2.5 whitespace-nowrap rounded-md border border-white/10 bg-black/90 px-2 py-1 text-[11px] text-white/90 opacity-0 group-hover/tip:opacity-100 transition-opacity shadow-lg">
            Components
          </span>
        </div>
      </div>

      {/* ── Top-Right Draggable Floating Pill: Code, Reload, Component Details, Share, Copy with AI ── */}
      <div
        ref={actionBoundsRef}
        className="fixed inset-3 sm:inset-5 z-[60] pointer-events-none"
      >
        <motion.div
          drag
          dragConstraints={actionBoundsRef}
          dragElastic={0.06}
          dragMomentum={false}
          whileDrag={{ scale: 1.02 }}
          onDragStart={() => {
            isDraggingActionsRef.current = true;
          }}
          onDragEnd={() => {
            setTimeout(() => {
              isDraggingActionsRef.current = false;
            }, 80);
          }}
          onClickCapture={(e) => {
            if (isDraggingActionsRef.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          style={{ touchAction: "none" }}
          className="pointer-events-auto absolute top-1 right-1 sm:top-0 sm:right-0 flex items-center gap-0.5 h-10 pl-1.5 pr-1 rounded-full bg-[#0b0b0e]/85 backdrop-blur-xl border border-white/12 cursor-grab active:cursor-grabbing select-none"
        >
          {/* Drag Handle */}
          <span
            title="Drag toolbar"
            aria-hidden="true"
            className="flex items-center justify-center pl-1 pr-0.5 text-white/35 hover:text-white/70 transition-colors"
          >
            <GripVertical size={13} />
          </span>

          {/* 1. Code / Preview */}
          <div className="relative group/tip">
            <button
              type="button"
              onClick={() => setTab(tab === "preview" ? "code" : "preview")}
              aria-pressed={tab === "code"}
              aria-label={tab === "preview" ? "Code" : "Preview"}
              className={`h-8 w-8 flex items-center justify-center rounded-full transition-all cursor-pointer ${tab === "code"
                ? "bg-white/15 text-white"
                : "text-white/65 hover:text-white hover:bg-white/10"
                }`}
            >
              {tab === "preview" ? <Code2 size={15} /> : <Eye size={15} />}
            </button>
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2.5 whitespace-nowrap rounded-md border border-white/10 bg-black/90 px-2 py-1 text-[11px] text-white/90 opacity-0 group-hover/tip:opacity-100 transition-opacity shadow-lg">
              {tab === "preview" ? "Code" : "Preview"}
            </span>
          </div>

          {/* 2. Reload */}
          <div className="relative group/tip">
            <button
              type="button"
              onClick={handleReload}
              aria-label="Reload"
              className="h-8 w-8 flex items-center justify-center rounded-full text-white/65 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <RotateCw size={15} />
            </button>
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2.5 whitespace-nowrap rounded-md border border-white/10 bg-black/90 px-2 py-1 text-[11px] text-white/90 opacity-0 group-hover/tip:opacity-100 transition-opacity shadow-lg">
              Reload
            </span>
          </div>

          {/* 3. Component Details */}
          <div className="relative group/tip">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setDetailsOpen((prev) => !prev);
              }}
              aria-pressed={detailsOpen}
              aria-label="Component details"
              className={`h-8 w-8 flex items-center justify-center rounded-full transition-all cursor-pointer ${detailsOpen
                ? "bg-white/15 text-white"
                : "text-white/65 hover:text-white hover:bg-white/10"
                }`}
            >
              <PanelRightOpen size={15} />
            </button>
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2.5 whitespace-nowrap rounded-md border border-white/10 bg-black/90 px-2 py-1 text-[11px] text-white/90 opacity-0 group-hover/tip:opacity-100 transition-opacity shadow-lg">
              Component details
            </span>
          </div>

          <span className="w-px h-4 bg-white/12 mx-0.5" />

          {/* 4. Share & 5. Copy with AI */}
          <ComponentActions entry={entry} snippet={snippet} variant="pill" />
        </motion.div>
      </div>

      {/* ── Full-Viewport Preview or Code Surface ── */}
      <main className="relative w-full h-full overflow-hidden select-auto">
        {tab === "preview" ? (
          Comp && (
            <DesktopFrame>
              <Suspense fallback={null}>
                {hasInternalScroll ? (
                  <div
                    data-shell-scroll
                    className="absolute inset-0 overflow-y-auto no-scrollbar"
                  >
                    <Comp
                      key={replayKey}
                      {...params}
                      {...(entry.slug === "block-reveal-transition"
                        ? { preview: true }
                        : {})}
                    />
                  </div>
                ) : (
                  <Comp
                    key={replayKey}
                    {...params}
                    {...(entry.slug === "block-reveal-transition"
                      ? { preview: true }
                      : {})}
                  />
                )}
              </Suspense>
            </DesktopFrame>
          )
        ) : (
          <div className="w-full h-full flex flex-col bg-[#090a0d] pt-16 sm:pt-20 px-3 sm:px-5 pb-4 sm:pb-5">
            <div className="flex-1 min-h-0 flex flex-col rounded-2xl border border-white/10 bg-[#0d0f12] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              {/* Code Viewer Sub-header */}
              <div className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 border-b border-white/10 bg-[#111318]">
                <div className="flex items-center gap-1.5 p-1 bg-black/50 border border-white/10 rounded-lg overflow-x-auto no-scrollbar max-w-[calc(100%-120px)]">
                  {componentFiles.length > 1 ? (
                    componentFiles.map((file, idx) => {
                      const displayName = file.name.split("/").pop() ?? file.name;
                      const isSelected =
                        codeView === "component" && activeFileIndex === idx;
                      return (
                        <button
                          key={file.name}
                          type="button"
                          onClick={() => {
                            setCodeView("component");
                            setActiveFileIndex(idx);
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all shrink-0 cursor-pointer ${isSelected
                            ? "bg-white/15 text-white font-medium shadow-sm"
                            : "text-white/50 hover:text-white/80"
                            }`}
                        >
                          <Code2 size={13} />
                          <span className="truncate max-w-[140px] sm:max-w-none">
                            {displayName}
                          </span>
                          {file.isEntry && (
                            <span className="text-[10px] text-white/40 border border-white/10 px-1 rounded">
                              entry
                            </span>
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCodeView("component")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${codeView === "component"
                        ? "bg-white/15 text-white font-medium shadow-sm"
                        : "text-white/50 hover:text-white/80"
                        }`}
                    >
                      <Code2 size={13} />
                      <span className="truncate max-w-[140px] sm:max-w-none">
                        {componentFileName}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setCodeView("usage")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all shrink-0 cursor-pointer ${codeView === "usage"
                      ? "bg-white/15 text-white font-medium shadow-sm"
                      : "text-white/50 hover:text-white/80"
                      }`}
                  >
                    <span>Usage</span>
                  </button>
                </div>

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
                        Copy{" "}
                        {codeView === "component"
                          ? componentFiles.length > 1
                            ? currentFile?.name.split("/").pop() ?? "File"
                            : "Component"
                          : "Usage"}
                      </span>
                      <span className="font-sans sm:hidden">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Content */}
              <div className="relative flex-1 min-h-0 overflow-auto p-4 sm:p-6 font-mono text-xs leading-relaxed text-zinc-300 selection:bg-white/20 bg-[#090a0d]">
                {loadingCode && codeView === "component" && !componentCode ? (
                  <div className="flex items-center justify-center h-full text-white/40 font-mono text-sm">
                    Loading component source...
                  </div>
                ) : (
                  <CodeViewer code={activeCode} language="tsx" />
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Bottom-Center Floating CLI Pill ── */}
        {tab === "preview" && (
          <div className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 pointer-events-auto max-w-[92vw]">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#0b0b0e]/85 backdrop-blur-xl border border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.55)] text-xs font-mono text-zinc-300 hover:border-white/25 transition-all">
              {/* Package Manager Switcher */}
              <div className="relative shrink-0" ref={pmRef}>
                <button
                  type="button"
                  onClick={() => setPmOpen((o) => !o)}
                  aria-expanded={pmOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-sans font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>{pm}</span>
                  <ChevronDown
                    size={12}
                    className={`text-white/45 transition-transform ${pmOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {pmOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 bottom-full mb-2 w-24 rounded-xl border border-white/12 bg-[#0d0d11]/95 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.8)] overflow-hidden py-1 z-50"
                  >
                    {PACKAGE_MANAGERS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setPm(item.id);
                          setPmOpen(false);
                        }}
                        className={`w-full px-3 py-1.5 text-left text-xs font-sans transition-colors cursor-pointer ${pm === item.id
                          ? "bg-white/12 text-white font-medium"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                          }`}
                      >
                        {item.id}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="w-px h-4 bg-white/12 shrink-0" />

              <span className="select-all text-white/85 truncate max-w-[200px] sm:max-w-none px-1">
                {cliCommand}
              </span>

              <button
                type="button"
                onClick={copyCliCommand}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white shrink-0 cursor-pointer flex items-center justify-center"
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
      </main>

      {/* ── Backdrop for Drawers ── */}
      {(drawerOpen || detailsOpen) && (
        <div
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[2px] transition-opacity"
          onClick={() => {
            setDrawerOpen(false);
            setDetailsOpen(false);
          }}
          aria-hidden="true"
        />
      )}

      {/* ── Left Slide-Over Navigation Drawer (only mounts open when toggled) ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-[80] w-[300px] max-w-[85vw] border-r border-white/10 bg-[#0b0b0e]/95 backdrop-blur-2xl transition-[transform,opacity] duration-300 ease-out flex flex-col ${drawerOpen
          ? "translate-x-0 opacity-100"
          : "-translate-x-full opacity-0 pointer-events-none"
          }`}
        aria-hidden={!drawerOpen}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b border-white/10 shrink-0">
          <Link
            href="/components"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <ChevronLeft size={14} />
            <span>All Components</span>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation drawer"
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-white/10 shrink-0">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              value={drawerSearch}
              onChange={(e) => setDrawerSearch(e.target.value)}
              placeholder={`Search ${allComponents.length} components…`}
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/25 transition-colors"
            />
          </div>
        </div>

        <nav className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-3 space-y-5">
          {groupedComponents.length === 0 ? (
            <p className="text-xs text-white/50 px-2">
              No components match &ldquo;{drawerSearch}&rdquo;.
            </p>
          ) : (
            groupedComponents.map(({ category, entries }) => (
              <div key={category}>
                <div className="flex items-center justify-between px-2 mb-1.5 text-[11px] font-medium uppercase tracking-wider text-white/45">
                  <span>{category}</span>
                  <span className="tabular-nums text-[10px]">{entries.length}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  {entries.map((item) => {
                    const active = item.slug === entry.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/components/${item.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs truncate transition-colors ${active
                          ? "bg-white/12 text-white font-medium"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                          }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </nav>
      </aside>

      {/* ── Right Slide-Over Component Details Drawer ── */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[80] w-[480px] sm:w-[500px] max-w-[94vw] border-l border-white/[0.08] bg-[#090a0e]/95 backdrop-blur-2xl transition-[transform,opacity] duration-300 ease-out ${detailsOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0 pointer-events-none"
          }`}
        aria-hidden={!detailsOpen}
      >
        <div className="relative flex h-full flex-col overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_75%_100%_at_50%_0%,rgba(102,107,255,0.09),transparent)]"
          />

          {/* Drawer Header */}
          <div className="relative z-10 flex items-center gap-2.5 px-5 py-3.5 border-b border-white/[0.07] shrink-0">
            <h3 className="text-[13px] font-medium text-white/95 tracking-tight truncate">
              {entry.name}
            </h3>
            <span className="text-[10.5px] font-light border border-white/10 bg-white/[0.04] text-white/65 rounded-full px-2.5 py-0.5 shrink-0">
              {entry.category}
            </span>
            <button
              type="button"
              onClick={() => setDetailsOpen(false)}
              aria-label="Close details panel"
              className="ml-auto h-7 w-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 py-4 space-y-5">
            {/* Overview: Stats + Blurb */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-light text-white/50 tabular-nums">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.07]">
                  <Eye size={11} className="text-[#8286FF]" />
                  {formatViews(entry.views)} views
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.07]">
                  {formatViews(entry.copies)} uses
                </span>
              </div>

              {original?.blurb && (
                <p className="text-[12px] font-light text-white/65 leading-relaxed">
                  {original.blurb}
                </p>
              )}
            </div>

            {/* 1. Get this component */}
            <ComponentDelivery slug={entry.slug} />

            {/* 2. Key Features */}
            {original?.features && original.features.length > 0 && (
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <h4 className="text-[10.5px] font-medium uppercase tracking-widest text-white/45 mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {original.features.map((f, i) => (
                    <li
                      key={i}
                      className="text-[11.5px] font-light text-white/65 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-[#8286FF]/80 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 3. Props */}
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] overflow-hidden mb-4">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
                <h4 className="text-[10.5px] font-medium uppercase tracking-widest text-white/45">
                  Props
                </h4>
                <span className="text-[11px] font-light text-white/40 tabular-nums">
                  {schema.length} properties
                </span>
              </div>
              <div className="flex flex-col divide-y divide-white/[0.06]">
                {schema.map((c) => (
                  <div key={c.key} className="px-4 py-2.5 flex flex-col gap-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <code className="text-[#8b90ff] font-mono text-[11.5px] font-normal">
                        {c.key}
                      </code>
                      <span className="text-[10px] font-mono font-light text-white/50 bg-white/[0.04] border border-white/[0.06] rounded px-1.5 py-0.2">
                        {typeLabel(c.type)}
                      </span>
                      <span className="text-white/35 text-[10.5px] font-mono font-light truncate max-w-[180px]">
                        = {formatDefault(c.default)}
                      </span>
                    </div>
                    <span className="text-white/55 text-[11.5px] font-light leading-relaxed">
                      {c.description ?? c.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
