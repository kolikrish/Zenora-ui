"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Shield, FileText, Terminal, Lock } from "lucide-react";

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
  { id: "data-collection", label: "1. Data We Collect" },
  { id: "cli-guarantee", label: "2. CLI Telemetry Policy" },
  { id: "cookies", label: "3. Cookies & Storage" },
  { id: "processing", label: "4. Why We Process Data" },
  { id: "third-parties", label: "5. Third-Party Services" },
  { id: "security", label: "6. Security & Retention" },
  { id: "rights", label: "7. Your Rights" },
  { id: "contact", label: "8. Privacy Support" },
];

export function PrivacyPolicy() {
  return (
    <div className="flex gap-16 px-6 md:px-16 py-12 max-w-6xl mx-auto w-full">
      {/* Main Content Column */}
      <div className="flex-1 min-w-0 max-w-3xl">
        <span className="text-xs font-medium text-accent uppercase tracking-wide">
          Legal &amp; Compliance
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-chalk mt-2 mb-4">
          Privacy Policy
        </h1>
        <p className="text-base text-pearl leading-relaxed mb-8 max-w-xl">
          Last updated: August 16, 2026. This policy explains how Zenora UI handles personal data, adheres to developer privacy, and safeguards your information across our website and CLI tools.
        </p>

        {/* Highlights Box in Docs Style */}
        <div className="border border-border rounded-cards p-5 bg-panel/30 mb-12">
          <div className="text-sm font-semibold text-chalk mb-3 flex items-center gap-2">
            <Lock size={16} className="text-accent" />
            <span>Developer Privacy Guarantees</span>
          </div>
          <ul className="space-y-2.5 text-sm text-pearl">
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Zero source code telemetry: The CLI installs component files locally; it never reads, scans, or uploads your codebase.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>No sale of personal data: We do not sell or monetize personal information or browsing logs.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Secure billing: Credit card transactions are handled directly by PCI-compliant payment gateways.</span>
            </li>
            <li className="flex gap-2.5">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              <span>Full compliance: Adheres to the Indian DPDP Act 2023 and GDPR guidelines.</span>
            </li>
          </ul>
        </div>

        {/* Overview */}
        <Section id="overview" title="Overview & Scope">
          <p>
            <strong className="text-chalk">Zenora UI</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates <code className="text-accent font-mono text-sm">zenora-21.vercel.app</code>, the Zenora UI CLI, and component registries (the &quot;Service&quot;). This policy describes what data we process, why we need it, and how your rights are protected.
          </p>
          <p>
            We are committed to absolute transparency and data minimization. We only collect the minimal data necessary to deliver components, handle account authentication, and prevent malicious catalog scraping.
          </p>
        </Section>

        {/* 1. Data Collection */}
        <Section id="data-collection" title="1. Personal Data We Collect">
          <p className="text-sm font-semibold text-chalk mb-2">Data You Give Us Directly</p>
          <ul className="space-y-2.5 list-disc list-inside marker:text-muted">
            <li>
              <strong className="text-chalk">Waitlist &amp; Contact:</strong> Name and email address when joining waitlists, requesting support, or submitting feedback.
            </li>
            <li>
              <strong className="text-chalk">Billing Data:</strong> Billing name, address, and transaction record for commercial subscription purchases. We never store credit card numbers on our infrastructure.
            </li>
            <li>
              <strong className="text-chalk">CLI Authentication:</strong> Account tokens generated to authenticate requests against private component registries.
            </li>
          </ul>

          <p className="text-sm font-semibold text-chalk mt-6 mb-2">Data Collected Automatically</p>
          <ul className="space-y-2.5 list-disc list-inside marker:text-muted">
            <li>
              <strong className="text-chalk">Technical Telemetry:</strong> Anonymized HTTP request logs, browser type, device OS, and IP address for rate-limiting and DDoS mitigation.
            </li>
            <li>
              <strong className="text-chalk">Component Analytics:</strong> Aggregated install counts per component to determine popular effects and guide library roadmaps.
            </li>
          </ul>
        </Section>

        {/* 2. CLI Guarantee */}
        <Section id="cli-guarantee" title="2. CLI Telemetry Policy">
          <div className="border border-border-soft rounded-medium p-4 bg-panel space-y-2 text-sm">
            <div className="flex items-center gap-2 text-chalk font-medium">
              <Terminal size={15} className="text-accent" />
              <span>Strict Zero-Inspection Guarantee</span>
            </div>
            <p className="text-pearl">
              When you execute <code className="text-accent font-mono text-xs">npx zenora-ui-registry add &lt;component&gt;</code>, the CLI downloads the required <code className="text-accent font-mono text-xs">.tsx</code> file into your project. It may read local configuration files (like <code className="text-pearl font-mono text-xs">package.json</code>) solely to install required peer dependencies like Framer Motion or Three.js. It does not inspect, parse, or transmit any other file or proprietary code in your workspace.
            </p>
          </div>
        </Section>

        {/* 3. Cookies */}
        <Section id="cookies" title="3. Cookies & Local Storage">
          <p>We use lightweight browser storage technologies strictly for functional needs:</p>
          <ul className="space-y-2 list-disc list-inside marker:text-muted">
            <li>Remembering code customizer preview selections and active tabs.</li>
            <li>Session security and rate limiting against automated scrapers.</li>
          </ul>
          <p className="text-sm text-muted mt-2">
            You can disable cookies in your browser settings at any time without impacting component copying or CLI operations.
          </p>
        </Section>

        {/* 4. Processing */}
        <Section id="processing" title="4. Why We Process Your Data">
          <div className="border border-border-soft rounded-medium overflow-hidden bg-panel/30">
            <table className="w-full text-left text-sm text-pearl border-collapse">
              <thead>
                <tr className="border-b border-border-soft text-chalk bg-panel/50">
                  <th className="p-3 font-medium">Purpose</th>
                  <th className="p-3 font-medium">Data Used</th>
                  <th className="p-3 font-medium">Legal Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft">
                <tr>
                  <td className="p-3">Component delivery &amp; CLI registry</td>
                  <td className="p-3">CLI token, install count</td>
                  <td className="p-3">Contract fulfillment</td>
                </tr>
                <tr>
                  <td className="p-3">Pro billing &amp; payment processing</td>
                  <td className="p-3">Billing details via gateway</td>
                  <td className="p-3">Contract fulfillment</td>
                </tr>
                <tr>
                  <td className="p-3">Product release updates (Waitlist)</td>
                  <td className="p-3">Email address</td>
                  <td className="p-3">Consent (Opt-out anytime)</td>
                </tr>
                <tr>
                  <td className="p-3">Service security &amp; abuse prevention</td>
                  <td className="p-3">IP address &amp; request logs</td>
                  <td className="p-3">Legitimate interest</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* 5. Third Parties */}
        <Section id="third-parties" title="5. Third-Party Infrastructure">
          <p>We do not sell personal data. We partner only with essential cloud infrastructure providers:</p>
          <ul className="space-y-2 list-disc list-inside marker:text-muted">
            <li><strong className="text-chalk">Vercel:</strong> Global edge network and serverless infrastructure hosting the application and registry endpoints.</li>
            <li><strong className="text-chalk">Payment Gateways:</strong> Authorized PCI-DSS certified payment processors for secure subscription handling.</li>
            <li><strong className="text-chalk">Email Delivery:</strong> Transactional email service for waitlist invitations and billing receipts.</li>
          </ul>
        </Section>

        {/* 6. Security */}
        <Section id="security" title="6. Security & Data Retention">
          <p>
            All network communication is strictly encrypted via TLS 1.3. We retain transaction and account records only for the duration required by applicable legal, fiscal, and operational standards.
          </p>
        </Section>

        {/* 7. Rights */}
        <Section id="rights" title="7. Your Data Rights">
          <p>
            You have the right to request access to, correction of, or deletion of your personal data at any time. To exercise these rights, submit a request directly via email or LinkedIn.
          </p>
        </Section>

        {/* 8. Contact */}
        <Section id="contact" title="8. Privacy Support & Contact">
          <p>
            For questions, concerns, or data deletion requests regarding this policy:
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
              href="/terms"
              className="group flex items-center justify-between gap-3 border border-border rounded-cards px-4 py-3.5 hover:border-pearl/40 transition-colors bg-panel/30"
            >
              <div>
                <div className="text-sm font-medium text-chalk">Terms of Service</div>
                <div className="text-xs text-muted mt-0.5">Component licensing and commercial rules.</div>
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
