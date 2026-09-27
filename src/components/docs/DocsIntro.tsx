"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, SlidersHorizontal, Sparkles, Terminal } from "lucide-react";
import Sidebar from "@/components/landing/layout/Sidebar";
import type { ComponentEntry, SortKey } from "@/lib/types";

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-panel border border-border-soft rounded-medium p-4 text-[13px] font-mono text-pearl overflow-x-auto no-scrollbar leading-relaxed">
      {children}
    </pre>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 mb-14">
      <h2 className="font-display text-xl font-semibold tracking-tight text-chalk mb-3">{title}</h2>
      <div className="space-y-4 text-[15px] text-pearl leading-relaxed">{children}</div>
    </section>
  );
}

const TOC = [
  { id: "what-is-zenora-ui", label: "What is Zenora UI" },
  { id: "credits-attribution", label: "Credits & Attribution" },
  { id: "why", label: "Why Zenora UI" },
  { id: "prerequisites", label: "Prerequisites" },
  { id: "quick-start", label: "Quick start" },
  { id: "troubleshooting-faq", label: "Troubleshooting & FAQ" },
  { id: "next-steps", label: "Next steps" },
];

export default function DocsIntro({ allComponents }: { allComponents: ComponentEntry[] }) {
  // Same full site-index nav used on the component detail pages, where search,
  // sort, and category here are cosmetic (there's no grid on this page to
  // apply them to), they just drive which entries the sidebar highlights.
  const [navSearch, setNavSearch] = useState("");
  const [navSort, setNavSort] = useState<SortKey>("trending");
  const [navCategory, setNavCategory] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const navCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const d of allComponents) c[d.category] = (c[d.category] || 0) + 1;
    return c;
  }, [allComponents]);

  return (
    <div className="flex flex-1 min-h-0">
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

      <main className="flex-1 min-w-0 min-h-0 overflow-y-auto no-scrollbar">
        <div className="flex gap-16 px-10 md:px-16 py-12 max-w-6xl">
          <div className="flex-1 min-w-0 max-w-3xl">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-1.5 mb-4 border border-border text-pearl text-xs font-medium px-2.5 py-1.5 rounded-pills hover:border-pearl/40 hover:text-chalk transition-colors lg:hidden"
            >
              <SlidersHorizontal size={13} />
              Browse components
            </button>
            <span className="text-xs font-medium text-accent uppercase tracking-wide">Getting started</span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-chalk mt-2 mb-4">
              Introduction
            </h1>
            <p className="text-base text-pearl leading-relaxed mb-12 max-w-xl">
              Zenora UI is a Premium Open-Source Animated Component Library Platform for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Three.js.
            </p>

            <Section id="what-is-zenora-ui" title="What is Zenora UI">
              <p>
                Every component in the library is a single, self-contained <code className="text-accent font-mono text-sm">.tsx</code> file
                built with advanced motion engines including GSAP (ScrollTrigger), Framer Motion, and Three.js / React Three Fiber.
                There’s no wrapper package to install and no runtime dependency on Zenora UI itself. When you add a component, that file becomes part of
                your codebase, the same way it would if you’d written it yourself.
              </p>
              <p>
                Each component ships with a full set of props for customization (colors, fonts, text,
                images, and animation speed), so what you get out of the box is rarely what you ship. You’re
                expected to make it yours with our high-performance utility styling built on Tailwind CSS v4.
              </p>
            </Section>

            <Section id="credits-attribution" title="Credits & Attribution">
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-border-soft text-pearl text-[14px] sm:text-[15px] leading-relaxed backdrop-blur-sm space-y-3">
                <p>
                  Most components here are recreations of the best out there. I don&apos;t claim to be the original creator. This is my attempt to reverse-engineer, replicate and often add a few extra features, customization options and clean TypeScript code.
                </p>
                <p className="text-pearl/80">
                  I&apos;ve tried to credit everyone, but if I missed something or if you&apos;d like attribution updated, please reach out and let me know.
                </p>
              </div>
            </Section>

            <Section id="why" title="Why Zenora UI">
              <ul className="space-y-2.5">
                {[
                  "Modern Framework Tech Stack: Built with Next.js 16+ (App Router), React 19, and TypeScript 5.",
                  "Advanced Motion Engines: Integrated with GSAP (ScrollTrigger), Framer Motion, and Three.js / React Three Fiber.",
                  "Tailwind CSS v4: High-performance utility styling with native CSS Variables for instant dark/light mode switching.",
                  "Automated CLI & Registry Pipeline: Scaffold new components and auto-generate clean code snippets using CLI scripts.",
                  "Interactive Playground: Embedded code generator and live previews for all library components.",
                  "SEO & Performance Optimized: Pre-built JSON-LD schema integration (ItemList, FAQPage) and 60fps hardware-accelerated animations.",
                  "An MCP server, so agents like Claude can search the library and pull a component, customized to spec, straight into your project.",
                ].map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <Check size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="prerequisites" title="Prerequisites">
              <p>Components are plain React, so they’ll run anywhere React does. A couple of things to have in place:</p>
              <ul className="space-y-2 list-disc list-inside marker:text-muted">
                <li>React 19 or newer and Next.js 16+ (App Router) recommended.</li>
                <li>Tailwind CSS v4 configured in your project, since components are styled with native CSS Variables and utility classes.</li>
                <li>
                  <code className="text-accent font-mono text-sm">gsap</code>, <code className="text-accent font-mono text-sm">framer-motion</code> or <code className="text-accent font-mono text-sm">three</code> depending on the component you select. The automated CLI will
                  install whatever a given component actually needs, nothing more.
                </li>
              </ul>
            </Section>

            <Section id="quick-start" title="Quick start">
              <p>Three ways in, depending on how hands-on you want to be.</p>

              <p className="text-sm font-semibold text-chalk mt-6 mb-2">1. CLI</p>
              <p>
                Writes the component into your project, downloads the images it references, and
                installs the packages it imports.
              </p>
              <CodeBlock>{`npx zenora-ui-registry@latest add luma-login-card`}</CodeBlock>
              <p className="mt-4">See everything available:</p>
              <CodeBlock>{`npx zenora-ui-registry@latest list`}</CodeBlock>

              <p className="text-sm font-semibold text-chalk mt-6 mb-2">2. Browse and copy</p>
              <p>
                Open any component’s page, tune it in the live customizer, then copy the source or download
                the file directly.
              </p>

              <p className="text-sm font-semibold text-chalk mt-6 mb-2">3. MCP</p>
              <p>Connect the registry to Claude Code or another MCP client and ask for what you need.</p>
              <CodeBlock>{`claude mcp add --transport http zenora-ui https://zenora-21.vercel.app/api/mcp`}</CodeBlock>
            </Section>

            <Section id="troubleshooting-faq" title="Troubleshooting & FAQ">
              <p className="text-sm font-semibold text-chalk mb-2">Hydration Mismatch Warning in Next.js App Router?</p>
              <p className="mb-6">
                This usually happens if a component reads window dimensions (window.innerWidth) or generates random numbers on initial render. Make sure window measurements take place inside a useEffect or set state after mount.
              </p>

              <p className="text-sm font-semibold text-chalk mb-2">GSAP ScrollTrigger animations don't align after route changes?</p>
              <p className="mb-6">
                When navigating between routes in Next.js, call ScrollTrigger.refresh() after the new page mounts to recalculate element offsets and trigger positions accurately.
              </p>

              <p className="text-sm font-semibold text-chalk mb-2">How to request or contribute a new component?</p>
              <p>
                Reach out via <a href="https://www.linkedin.com/in/krish-koli-21291a285/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">LinkedIn</a> or email (<a href="mailto:krishkli536@gmail.com" className="text-accent hover:underline">krishkli536@gmail.com</a>) to propose new component ideas, report bugs, or request custom animation variants.
              </p>
            </Section>

            <Section id="next-steps" title="Next steps">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose">
                <Link
                  href="/components"
                  className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-chalk">Browse components</div>
                    <div className="text-xs text-muted mt-0.5">See everything available, live.</div>
                  </div>
                  <ArrowRight size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/mcp"
                  className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-chalk">Set up MCP</div>
                    <div className="text-xs text-muted mt-0.5">Connect an AI agent to the registry.</div>
                  </div>
                  <Terminal size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Section>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group p-8 sm:p-12 mt-12 rounded-3xl bg-linear-to-br from-indigo-500/15 via-purple-500/10 to-transparent border border-white/12 overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-25 transition-opacity">
                <Sparkles className="w-32 h-32 text-indigo-300" />
              </div>
              <div className="relative z-10 max-w-xl space-y-4">
                <h3 className="text-3xl font-light text-white font-heading leading-tight">
                  Ready to explore the <span className="text-gradient font-normal">Component Gallery</span>?
                </h3>
                <p className="text-neutral-300 font-light text-sm sm:text-base leading-relaxed">
                  Browse our curated collection of interactive UI components, inspect interactive previews, and copy production-ready code.
                </p>
                <div className="pt-2">
                  <Link
                    href="/components"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-neutral-100 hover:scale-105 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.15)] active:scale-95 text-sm font-heading"
                  >
                    Browse All Components
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* On-this-page: mirrors the left nav pattern, common to most docs sites. */}
          <nav className="hidden lg:block w-[180px] shrink-0 sticky top-12 self-start">
            <h3 className="text-xs font-medium text-muted uppercase tracking-wide mb-3">On this page</h3>
            <div className="flex flex-col gap-2 border-l border-border-soft">
              {TOC.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-sm text-muted hover:text-pearl transition-colors pl-3 -ml-px border-l border-transparent hover:border-pearl/40"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

        </div>
      </main>
    </div>
  );
}
