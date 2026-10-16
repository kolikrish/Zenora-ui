"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const bannerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!bannerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#050505] text-white relative overflow-hidden font-sans">
      {/* Top CTA Banner Section with Video Background */}
      <div ref={bannerRef} className="relative w-full pt-20 pb-24 md:pt-32 md:pb-36 px-6 md:px-12 overflow-hidden">
        {/* Background Video */}
        {loadVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none z-0"
          >
            <source src="/glass-flower.mp4" type="video/mp4" />
          </video>
        )}

        {/* Video Overlay Gradients for smooth blending into dark footer */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-[#050505]/70 pointer-events-none z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-[#050505]/80 pointer-events-none z-0" />

        {/* Content Container */}
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white max-w-4xl leading-[1.08] mb-6">
            Build The Interaction Layer Your Website Is Missing.
          </h2>

          <p className="text-white/70 text-base md:text-xl font-light max-w-2xl mb-10 leading-relaxed">
            Start with Free Core today. Upgrade to Pro for Complete Access.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link
              href="/components"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/30 hover:border-white bg-black/40 backdrop-blur-md text-white font-medium text-sm transition-all duration-300 group"
            >
              <span className="w-2 h-2 rounded-full bg-white group-hover:scale-125 transition-transform" />
              Browse the Effects
            </Link>

            <Link
              href="/pro"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-primary text-white font-medium text-sm transition-all duration-300 shadow-[0_0_30px_rgba(99,103,255,0.4)] group"
            >
              <span className="w-2 h-2 rounded-full bg-white group-hover:scale-125 transition-transform" />
              Upgrade to Pro
            </Link>
          </div>

          {/* Feature Badge / Lock Info */}
          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-white/50 font-light">
            <span>React 19 &amp; Next.js</span>
            <span>·</span>
            <span>CLI &amp; MCP</span>
            <span>·</span>
            <span>Kinetic Interactions</span>
            <span>·</span>
            <span>Zero Configuration</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-2 pb-12">
        {/* Row 1: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-10">
          {/* Column 1: Platform (Spans 3 cols) */}
          <div className="md:col-span-3 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Platform
              </span>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-white text-base font-medium">Zenora UI</h3>
              <ul className="space-y-3 text-sm text-white/60 font-light">
                <li>
                  <Link
                    href="/docs"
                    className="hover:text-white transition-colors"
                  >
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/components"
                    className="hover:text-white transition-colors"
                  >
                    Components
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Categories (Spans 5 cols - 2 internal sub-columns) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Categories
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-2">
              <ul className="space-y-3 text-sm text-white/60 font-light">
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    All Effects
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    WebGL
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Text
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Backgrounds
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Buttons
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Carousels
                  </Link>
                </li>
              </ul>

              <ul className="space-y-3 text-sm text-white/60 font-light">
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Scroll
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Components
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Navigation
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Cursor
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Transitions
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Loaders
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Documents (Spans 2 cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Documents
              </span>
            </div>

            <ul className="space-y-3 text-sm text-white/60 font-light pt-2">
              <li>
                <Link href="/docs" className="hover:text-white transition-colors">
                  Introduction
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-white transition-colors">
                  Installation
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-white transition-colors">
                  CLI
                </Link>
              </li>
              <li>
                <Link href="/mcp" className="hover:text-white transition-colors">
                  MCP
                </Link>
              </li>
              <li>
                <Link href="/llms.txt" className="hover:text-white transition-colors">
                  LLMs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal (Spans 2 cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Legal
              </span>
            </div>

            <ul className="space-y-3 text-sm text-white/60 font-light pt-2">
              <li>
                <Link href="/legal" className="hover:text-white transition-colors">
                  Legal Center
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms &amp; License
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/pro" className="hover:text-white transition-colors">
                  Pro Plan Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 2: Socials, Contact, & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pt-8 pb-16">
          {/* Socials (Spans 3 cols) */}
          <div className="md:col-span-3 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"/>
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Socials
              </span>
            </div>

            <ul className="space-y-3 text-sm text-white/60 font-light pt-2">
              <li>
                <a
                  href="https://x.com/Krishkoli163797"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/krishh_koli?igsh=dGt6ZG1qbDJmZHUz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://heyykrishh.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us (Spans 4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                Contact Us
              </span>
            </div>

            <div className="space-y-2 text-sm text-white/60 font-light pt-2">
              <p>
                <a
                  href="mailto:krishkli536@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  krishkli536@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://www.linkedin.com/in/krish-koli-21291a285/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter (Spans 5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-white/60 text-xs font-normal uppercase tracking-wider">
                New effects, in your inbox.
              </span>
            </div>

            <p className="text-sm text-white/50 font-light pt-2 max-w-md">
              Every new drop, plus the occasional behind-the-scenes build. No spam. Unsubscribe anytime.
            </p>

            {subscribed ? (
              <p className="text-sm text-emerald-400 font-light pt-2">
                ✓ Thanks for subscribing! You are on the list.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-4 pt-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="w-full max-w-sm bg-white/[0.03] border border-white/15 rounded-none px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors font-light"
                />
                <button
                  type="submit"
                  className="text-sm text-white/80 hover:text-white underline underline-offset-4 font-light transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40 font-light">
          <p>
            © {new Date().getFullYear()} Zenora UI. MIT Licensed. · Built for developers · Small motion. Big signal.
          </p>

          <p>Built & Designed By Krishh.</p>
        </div>
      </div>
    </footer>
  );
}
