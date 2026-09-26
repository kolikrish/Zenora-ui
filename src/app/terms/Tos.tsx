"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, X, Shield, FileText, Terminal } from "lucide-react";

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
  { id: "overview", label: "Overview & Scope" },
  { id: "definitions", label: "1. Definitions" },
  { id: "free-core", label: "2. Free Core License" },
  { id: "pro-license", label: "3. Zenora Pro License" },
  { id: "client-work", label: "4. Client Deliverables" },
  { id: "restrictions", label: "5. Prohibited Use" },
  { id: "accounts", label: "6. Accounts & Tokens" },
  { id: "liability", label: "7. Liability & Warranties" },
  { id: "contact", label: "8. Licensing Support" },
];

export function TermsOfService() {
  return (
    <div className="flex gap-16 px-6 md:px-16 py-12 max-w-6xl mx-auto w-full">
      {/* Main Content Column */}
      <div className="flex-1 min-w-0 max-w-3xl">
        <span className="text-xs font-medium text-accent uppercase tracking-wide">
          Legal &amp; Compliance
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-chalk mt-2 mb-4">
          Terms of Service &amp; License Agreement
        </h1>
        <p className="text-base text-pearl leading-relaxed mb-8 max-w-xl">
          Last updated: August 16, 2026. This agreement outlines your legal rights, licensing terms, and obligations when using Zenora UI components, source files, and developer tools.
        </p>

        {/* Highlights Box in Docs Style */}
        <div className="border border-border rounded-cards p-5 bg-panel/30 mb-12">
          <div className="text-sm font-semibold text-chalk mb-3 flex items-center gap-2">
            <Shield size={16} className="text-accent" />
            <span>Developer Licensing Summary</span>
          </div>
          <ul className="space-y-2.5 text-sm text-pearl">
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Free Core components are free for personal and commercial projects without attribution requirements.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Full rights to client deliverables: You can build websites for clients and hand off the finished codebase.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Lifetime rights: Installed source files in active production projects remain yours even if your subscription ends.</span>
            </li>
            <li className="flex gap-2.5">
              <X size={16} className="text-rose-400 shrink-0 mt-0.5" />
              <span>No standalone redistribution: You cannot bundle or resell raw Zenora UI components in competing UI kits or template marketplaces.</span>
            </li>
          </ul>
        </div>

        {/* Overview */}
        <Section id="overview" title="Overview & Scope">
          <p>
            This License Agreement (&quot;Agreement&quot;, &quot;License&quot;) is a legal contract between <strong className="text-chalk">Zenora UI</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) and you, the individual or entity accessing, installing, or incorporating any component or source file from Zenora UI (&quot;you&quot; or &quot;Licensee&quot;).
          </p>
          <p>
            By installing, copying, or integrating any component, effect, shader, or source file made available through Zenora UI (via CLI, npm registry, or the website), you agree to be bound by these terms.
          </p>
        </Section>

        {/* 1. Definitions */}
        <Section id="definitions" title="1. Definitions">
          <ul className="space-y-3 list-disc list-inside marker:text-muted">
            <li>
              <strong className="text-chalk">&quot;Component&quot; or &quot;Asset&quot;:</strong> Any individual React component, animation file, template, variant, or shader provided by Zenora UI.
            </li>
            <li>
              <strong className="text-chalk">&quot;Free Core&quot;:</strong> Components marked as free in the Zenora UI catalog, available under open permissive community terms.
            </li>
            <li>
              <strong className="text-chalk">&quot;Zenora Pro&quot;:</strong> Premium components, packs, templates, and advanced WebGL systems requiring a paid commercial tier.
            </li>
            <li>
              <strong className="text-chalk">&quot;Source Files&quot;:</strong> The raw React/Next.js TypeScript code, Tailwind utility styles, and shader assets delivered into your codebase.
            </li>
            <li>
              <strong className="text-chalk">&quot;Project&quot;:</strong> A single production website, web application, SaaS product, or client deliverable in which you integrate Source Files.
            </li>
            <li>
              <strong className="text-chalk">&quot;Redistribute&quot;:</strong> Making raw Source Files, or the Zenora UI catalog itself, publicly accessible as a standalone boilerplate, theme kit, marketplace listing, or competing library.
            </li>
          </ul>
        </Section>

        {/* 2. Free Core License */}
        <Section id="free-core" title="2. Free Core License">
          <p>
            Subject to this Agreement, Zenora UI grants you a worldwide, royalty-free, non-exclusive license to:
          </p>
          <ul className="space-y-2.5">
            {[
              "Use Free Core components in unlimited personal, commercial, and client projects.",
              "Inspect, modify, adapt, restyle, and combine the source files to fit your application architecture.",
              "Host installed Free Core components in public or private repositories as part of a finished project.",
            ].map((line, i) => (
              <li key={i} className="flex gap-2.5">
                <Check size={16} className="text-accent shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted mt-2">
            No attribution (&quot;Powered by Zenora UI&quot;) is required in your end applications.
          </p>
        </Section>

        {/* 3. Zenora Pro License */}
        <Section id="pro-license" title="3. Zenora Pro License">
          <p>
            Under an active Zenora Pro license tier, you receive a non-exclusive, non-transferable right to access, download, modify, and integrate Zenora Pro components in commercial projects.
          </p>
          <div className="border border-border-soft rounded-medium p-4 bg-panel space-y-2 text-sm my-4">
            <p><strong className="text-chalk">Individual Tier:</strong> Permitted for solo developers, freelancers, and single-operator commercial apps.</p>
            <p><strong className="text-chalk">Team &amp; Agency Tier:</strong> Permitted across authorized engineering teams, multi-seat organizations, and client deliverables.</p>
          </div>
          <p className="text-sm font-semibold text-chalk mt-4 mb-2">Lifetime Rights Upon Cancellation</p>
          <p>
            If your Zenora Pro subscription is cancelled or lapses, <span className="text-chalk">all Project Source Copies already installed into active production projects remain fully licensed for lifetime maintenance and hosting</span>. Cancellation only limits downloading future updates or incorporating Pro components into brand-new projects.
          </p>
        </Section>

        {/* 4. Client Deliverables */}
        <Section id="client-work" title="4. Client Deliverables & Handoffs">
          <p>
            Zenora UI is built specifically for freelancers, digital agencies, and software development teams:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 not-prose">
            <div className="border border-border-soft rounded-cards p-4 bg-panel/30">
              <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2">Permitted</span>
              <ul className="space-y-2 text-xs text-pearl">
                <li className="flex gap-2">
                  <Check size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Building client websites &amp; custom software</span>
                </li>
                <li className="flex gap-2">
                  <Check size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Transferring ownership of finished client repos</span>
                </li>
                <li className="flex gap-2">
                  <Check size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Charging clients for custom engineering services</span>
                </li>
              </ul>
            </div>
            <div className="border border-border-soft rounded-cards p-4 bg-panel/30">
              <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider block mb-2">Restricted</span>
              <ul className="space-y-2 text-xs text-pearl">
                <li className="flex gap-2">
                  <X size={14} className="text-rose-400 shrink-0 mt-0.5" />
                  <span>Reselling raw components on theme marketplaces</span>
                </li>
                <li className="flex gap-2">
                  <X size={14} className="text-rose-400 shrink-0 mt-0.5" />
                  <span>Allowing clients to reuse code across unlicenced new apps</span>
                </li>
              </ul>
            </div>
          </div>
        </Section>

        {/* 5. Prohibited Use */}
        <Section id="restrictions" title="5. Prohibited Use & Restrictions">
          <p>You may not under any circumstances:</p>
          <ul className="space-y-2 list-disc list-inside marker:text-muted">
            <li>Redistribute, sublicense, or resell raw Zenora UI source files or shader algorithms.</li>
            <li>Bundle Zenora UI components in open-source boilerplate kits intended for mass component redistribution.</li>
            <li>Package components into visual website builders or competing UI library registries.</li>
            <li>Scrape the component catalog to construct datasets for training AI code generators without authorization.</li>
          </ul>
        </Section>

        {/* 6. Accounts & Tokens */}
        <Section id="accounts" title="6. Accounts & Access Keys">
          <p>
            CLI access tokens and account credentials are strictly personal to the authorized license holder or registered seat count. You are responsible for maintaining the confidentiality of your tokens.
          </p>
        </Section>

        {/* 7. Liability & Warranties */}
        <Section id="liability" title="7. Disclaimers & Limitation of Liability">
          <p>
            Zenora UI components and tooling are provided <strong className="text-chalk">&quot;AS IS&quot;</strong> and <strong className="text-chalk">&quot;AS AVAILABLE&quot;</strong> without warranties of any kind, whether express or implied.
          </p>
          <p>
            To the maximum extent permitted by applicable law, Zenora UI and its contributors will not be liable for any indirect, incidental, or consequential damages resulting from your use of the source files.
          </p>
        </Section>

        {/* 8. Contact */}
        <Section id="contact" title="8. Licensing Support & Inquiries">
          <p>
            For enterprise licensing, bespoke client agreements, or general questions regarding these terms, reach out directly:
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
          <span className="text-xs font-medium text-accent uppercase tracking-wide">Related Documents</span>
          <h3 className="font-display text-lg font-semibold tracking-tight text-chalk mt-1 mb-4">
            Continue Reading
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose">
            <Link
              href="/privacy"
              className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors bg-panel/30"
            >
              <div>
                <div className="text-sm font-medium text-chalk">Privacy Policy</div>
                <div className="text-xs text-muted mt-0.5">DPDP &amp; GDPR compliance disclosures.</div>
              </div>
              <FileText size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/legal"
              className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors bg-panel/30"
            >
              <div>
                <div className="text-sm font-medium text-chalk">Legal Hub</div>
                <div className="text-xs text-muted mt-0.5">Central legal directory and FAQ.</div>
              </div>
              <ArrowRight size={16} className="text-muted shrink-0 transition-transform group-hover:translate-x-0.5" />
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
