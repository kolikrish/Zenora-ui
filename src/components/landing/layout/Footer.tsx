"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./Footer.css";

type FooterSweepLinkProps = {
  href: string;
  children: React.ReactNode;
  className: string;
  external?: boolean;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

function FooterSweepLink({
  href,
  children,
  className,
  external = false,
  target,
  rel,
}: FooterSweepLinkProps) {
  const content = (
    <>
      <span className="sweep-bg" aria-hidden="true" />
      <span className="sweep-text">{children}</span>
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={className}
        data-sweep-link
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className} data-sweep-link>
      {content}
    </Link>
  );
}

function lineIntersectsBox(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  box: { left: number; right: number; top: number; bottom: number }
): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - box.left, box.right - x1, y1 - box.top, box.bottom - y1];
  let u1 = 0;
  let u2 = 1;

  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return false;
    } else {
      const t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > u2) return false;
        if (t > u1) u1 = t;
      } else {
        if (t < u1) return false;
        if (t < u2) u2 = t;
      }
    }
  }
  return true;
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = footerRef.current;
    if (!container) return;

    let lastPos: { x: number; y: number } | null = null;
    const pendingTimeouts = new Map<HTMLElement, number>();

    const clearSweptLinks = () => {
      pendingTimeouts.forEach((timeout, link) => {
        window.clearTimeout(timeout);
        link.removeAttribute("data-swept");
      });
      pendingTimeouts.clear();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const curX = e.clientX;
      const curY = e.clientY;

      const previousPos = lastPos;
      if (previousPos && (previousPos.x !== curX || previousPos.y !== curY)) {
        const links = container.querySelectorAll<HTMLElement>('[data-sweep-link]');
        links.forEach((link) => {
          if (!link.matches(":hover") && !link.matches(":focus-visible")) {
            const rect = link.getBoundingClientRect();
            if (lineIntersectsBox(previousPos.x, previousPos.y, curX, curY, rect)) {
              const previousTimeout = pendingTimeouts.get(link);
              if (previousTimeout !== undefined) {
                window.clearTimeout(previousTimeout);
              }

              link.setAttribute("data-swept", "");
              const timeout = window.setTimeout(() => {
                link.removeAttribute("data-swept");
                pendingTimeouts.delete(link);
              }, 300);
              pendingTimeouts.set(link, timeout);
            }
          }
        });
      }

      lastPos = { x: curX, y: curY };
    };

    const handlePointerLeave = () => {
      lastPos = null;
      clearSweptLinks();
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      clearSweptLinks();
    };
  }, []);

  useEffect(() => {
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
    <footer ref={footerRef} className="w-full bg-[#050505] text-white relative overflow-hidden font-sans">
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

          {/* Feature badges */}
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
              <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light">
                <li>
                  <FooterSweepLink
                    href="/docs"
                    className="hover:text-white transition-colors"
                  >
                    Documentation
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink
                    href="/#pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink
                    href="/components"
                    className="hover:text-white transition-colors"
                  >
                    Components
                  </FooterSweepLink>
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
              <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light">
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    All Effects
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    WebGL
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Text
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Backgrounds
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Buttons
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Carousels
                  </FooterSweepLink>
                </li>
              </ul>

              <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light">
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Scroll
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Components
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Navigation
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Cursor
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Transitions
                  </FooterSweepLink>
                </li>
                <li>
                  <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                    Loaders
                  </FooterSweepLink>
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

            <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light pt-2">
              <li>
                <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                  Introduction
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                  Installation
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/docs" className="hover:text-white transition-colors">
                  CLI
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/mcp" className="hover:text-white transition-colors">
                  MCP
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/llms.txt" className="hover:text-white transition-colors">
                  LLMs
                </FooterSweepLink>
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

            <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light pt-2">
              <li>
                <FooterSweepLink href="/legal" className="hover:text-white transition-colors">
                  Legal Center
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/terms" className="hover:text-white transition-colors">
                  Terms &amp; License
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink href="/pro" className="hover:text-white transition-colors">
                  Pro Plan Terms
                </FooterSweepLink>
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

            <ul className="footer-link-list space-y-0 text-sm text-white/60 font-light pt-2">
              <li>
                <FooterSweepLink
                  href="https://x.com/Krishkoli163797"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  external
                >
                  Twitter / X
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink
                  href="https://www.instagram.com/krishh_koli?igsh=dGt6ZG1qbDJmZHUz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  external
                >
                  Instagram
                </FooterSweepLink>
              </li>
              <li>
                <FooterSweepLink
                  href="https://heyykrishh.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  external
                >
                  Portfolio
                </FooterSweepLink>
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
                <FooterSweepLink
                  href="mailto:krishkli536@gmail.com"
                  className="hover:text-white transition-colors"
                  external
                >
                  krishkli536@gmail.com
                </FooterSweepLink>
              </p>
              <p>
                <FooterSweepLink
                  href="https://www.linkedin.com/in/krish-koli-21291a285/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  external
                >
                  LinkedIn
                </FooterSweepLink>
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
