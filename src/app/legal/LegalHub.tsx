"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Shield, FileText, Lock, Sparkles, Scale, Terminal, Code } from "lucide-react";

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
      <h2 className="font-display text-xl font-semibold tracking-tight text-chalk mb-3">
        {title}
      </h2>
      <div className="space-y-4 text-[15px] text-pearl leading-relaxed">
        {children}
      </div>
    </section>
  );
}

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "documents", label: "1. Core Documents" },
  { id: "source-promise", label: "2. Developer Promise" },
  { id: "licensing-faq", label: "3. Licensing FAQ" },
  { id: "attributions", label: "4. Open Source Credits" },
  { id: "contact", label: "5. Contact & Inquiries" },
];

export function LegalHub() {
  const legalDocs = [
    {
      title: "Terms of Service & License",
      href: "/terms",
      badge: "Core License",
      description: "Governs Free Core and Zenora Pro usage, commercial permissions, client deliverables, and restrictions.",
    },
    {
      title: "Privacy Policy",
      href: "/privacy",
      badge: "DPDP & GDPR",
      description: "Explains how user data is safeguarded, our zero-telemetry CLI policy, and cookies disclosures.",
    },
    {
      title: "Zenora Pro Terms",
      href: "/terms",
      badge: "Coming Soon",
      description: "Preview upcoming Pro tier terms, team seats, commercial scope, and perpetual project rights.",
    },
    {
      title: "Open Source Attributions",
      href: "#attributions",
      badge: "Third-Party",
      description: "Licensing credits for open-source libraries that power Zenora UI (React, Framer Motion, Three.js, Lucide).",
    },
  ];

  const faqs = [
    {
      q: "Can I use Zenora UI components in commercial client work?",
      a: "Yes. You can freely integrate Free Core and Pro components into client websites, SaaS applications, marketing landing pages, and internal corporate tools without paying recurring royalties.",
    },
    {
      q: "Can I resell Zenora UI components as a standalone template or UI kit?",
      a: "No. You cannot extract raw Zenora UI source files to redistribute or resell them as standalone themes, starter kits, or competing UI libraries.",
    },
    {
      q: "Does the Zenora CLI inspect or track my private application source code?",
      a: "Never. The Zenora CLI only downloads component files into your project. It never inspects, scans, or uploads your proprietary logic or git commits.",
    },
    {
      q: "What happens to components in my projects if I cancel Zenora Pro?",
      a: "Your installed components remain yours forever. You retain lifetime rights to run, maintain, and host all Project Source Copies already installed in your active applications.",
    },
    {
      q: "Do I need to display 'Powered by Zenora UI' in production?",
      a: "No attribution is required. You are not obligated to display any Zenora UI badge on your products or client deliverables.",
    },
  ];

  return (
    <div className="flex gap-16 px-6 md:px-16 py-12 max-w-6xl mx-auto w-full">
      {/* Main Content Column */}
      <div className="flex-1 min-w-0 max-w-3xl">
        <span className="text-xs font-medium text-accent uppercase tracking-wide">
          Legal &amp; Compliance
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-chalk mt-2 mb-4">
          Legal &amp; Regulatory Hub
        </h1>
        <p className="text-base text-pearl leading-relaxed mb-8 max-w-xl">
          The central transparency center for Zenora UI. Review our operational terms, component licensing rules, developer privacy commitments, and open-source attributions.
        </p>

        {/* Highlights Box in Docs Style */}
        <div className="border border-border rounded-cards p-5 bg-panel/30 mb-12">
          <div className="text-sm font-semibold text-chalk mb-3 flex items-center gap-2">
            <Shield size={16} className="text-accent" />
            <span>Core Legal Principles</span>
          </div>
          <ul className="space-y-2.5 text-sm text-pearl">
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Source-First: Raw React/Next.js code added directly to your repository with zero runtime vendor lock-in.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Commercial Freedom: Build commercial web apps and client projects without per-seat client fees.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Privacy First: Zero source-code telemetry and adherence to DPDP &amp; GDPR standards.</span>
            </li>
          </ul>
        </div>

        {/* Overview */}
        <Section id="overview" title="Overview">
          <p>
            Zenora UI delivers production-ready animated components and interaction layers for modern web applications. Because our components are distributed as raw source files rather than opaque binary packages, our legal framework is built from the ground up to respect developer ownership and source code autonomy.
          </p>
          <p>
            You own your application code and any modifications you make to the components. We retain the intellectual property rights in the underlying catalog and brand.
          </p>
        </Section>

        {/* 1. Core Documents */}
        <Section id="documents" title="1. Core Documents">
          <p className="mb-4">Select a policy below for comprehensive legal terms and conditions:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose">
            {legalDocs.map((doc, idx) => (
              <Link
                key={idx}
                href={doc.href}
                className="group flex flex-col justify-between border border-border rounded-cards p-4 hover:border-pearl/40 transition-colors bg-panel/30"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-chalk group-hover:text-accent transition-colors">
                      {doc.title}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-pills bg-panel border border-border-soft text-muted">
                      {doc.badge}
                    </span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {doc.description}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-accent mt-4 font-medium">
                  <span>View Document</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* 2. Developer Promise */}
        <Section id="source-promise" title="2. Developer Promise">
          <div className="border border-border-soft rounded-medium p-4 bg-panel space-y-2 text-sm">
            <div className="flex items-center gap-2 text-chalk font-medium">
              <Terminal size={15} className="text-accent" />
              <span>Source-First Architecture</span>
            </div>
            <p className="text-pearl">
              Every component you install is plain, unbundled React and Tailwind code. There are no proprietary wrapper libraries, hidden telemetry trackers, or external CDN dependencies required for runtime execution. Once installed, the code runs locally and is maintained directly within your project.
            </p>
          </div>
        </Section>

        {/* 3. Licensing FAQ */}
        <Section id="licensing-faq" title="3. Licensing FAQ">
          <p className="text-sm text-muted mb-6">Common questions regarding commercial usage and licensing rules:</p>
          {faqs.map((faq, i) => (
            <div key={i} className="mb-6">
              <p className="text-sm font-semibold text-chalk mb-1">{faq.q}</p>
              <p className="text-[14px] text-pearl leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </Section>

        {/* 4. Open Source Credits */}
        <Section id="attributions" title="4. Open Source Credits">
          <p>
            Zenora UI is built atop the modern open-source ecosystem. We acknowledge and appreciate the maintainers of these foundational technologies:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-pearl pt-2">
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">React &amp; Next.js</span>
              <span className="text-muted">MIT License</span>
            </div>
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">Framer Motion</span>
              <span className="text-muted">MIT License</span>
            </div>
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">Tailwind CSS</span>
              <span className="text-muted">MIT License</span>
            </div>
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">Lucide Icons</span>
              <span className="text-muted">ISC License</span>
            </div>
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">Three.js</span>
              <span className="text-muted">MIT License</span>
            </div>
            <div className="p-3 rounded-medium bg-panel border border-border-soft flex justify-between">
              <span className="text-chalk font-medium">GSAP</span>
              <span className="text-muted">Standard GreenSock License</span>
            </div>
          </div>
        </Section>

        {/* 5. Contact */}
        <Section id="contact" title="5. Contact & Support">
          <p>
            For enterprise licensing terms, custom legal reviews, or privacy requests, please reach out directly:
          </p>
          <div className="border border-border-soft rounded-medium p-4 bg-panel space-y-2 text-sm mt-3">
            <p className="text-pearl">
              <strong className="text-chalk font-medium">Email:</strong>{" "}
              <a href="mailto:krishkli536@gmail.com" className="text-accent hover:underline">
                krishkli536@gmail.com
              </a>
            </p>
            <p className="text-pearl">
              <strong className="text-chalk font-medium">LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/krish-koli-21291a285/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                linkedin.com/in/krish-koli-21291a285
              </a>
            </p>
          </div>
        </Section>

        {/* Next Steps Grid in Docs Style */}
        <div className="border-t border-border-soft pt-10 mt-14">
          <span className="text-xs font-medium text-accent uppercase tracking-wide">Related Links</span>
          <h3 className="font-display text-lg font-semibold tracking-tight text-chalk mt-1 mb-4">
            Explore the Platform
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose">
            <Link
              href="/components"
              className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors bg-panel/30"
            >
              <div>
                <div className="text-sm font-medium text-chalk">Browse Components</div>
                <div className="text-xs text-muted mt-0.5">Explore our animated UI library.</div>
              </div>
              <ArrowRight size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/docs"
              className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors bg-panel/30"
            >
              <div>
                <div className="text-sm font-medium text-chalk">Documentation</div>
                <div className="text-xs text-muted mt-0.5">Quickstart guides and CLI docs.</div>
              </div>
              <Code size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Right TOC Navigation (Docs Theme Pattern) */}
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
  );
}
