import React, { useState } from 'react';
import { FooterPaperPlanes } from './FooterPaperPlanes';

export const Footer2: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [focusOn, setFocusOn] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText('krishkli536@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mx-4 md:mx-6 mt-20 md:mt-28 overflow-hidden text-[#f8fafc] rounded-[36px] md:rounded-[48px] bg-[#666BFF]">
      {/* SVG gooey filter */}
      <svg className="absolute size-0" aria-hidden="true">
        <filter id="footer-goo" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -14" />
        </filter>
      </svg>

      {/* Subtle Dark Dot Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0, 0, 0, 0.12) 0.5px, transparent 0.95px)',
          backgroundSize: '6.4px 6.4px',
        }}
      />

      <FooterPaperPlanes />

      {/* Back to Top floating button in Top Right */}
      <div className="absolute right-6 top-6 z-20">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group/ink relative flex size-14 md:size-16 shrink-0 items-center justify-center overflow-hidden rounded-full transition-all duration-300 active:scale-90 bg-[#efefed] text-black shadow-lg hover:text-white cursor-pointer"
        >
          {/* Orange fill expanding on hover */}
          <span
            aria-hidden="true"
            className="absolute size-[300%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ink:scale-100 bg-[#4b50e5]"
            style={{ left: '50%', top: '50%' }}
          />

          {/* Up arrow sliding on hover */}
          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ink:-translate-y-full">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 -rotate-90">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] translate-y-full group-hover/ink:translate-y-0">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 -rotate-90">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>

      {/* Main Footer Content */}
      <div className="relative px-6 md:px-12 pt-14 md:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left Column: Heading, Subtitle & Action Buttons */}
          <div className="md:col-span-5 pr-0 md:pr-6">
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-[1.1]">
              Build the interaction<br />
              <span className="text-[#09090b]">your interface needs.</span>
            </h2>

            <p className="mt-5 max-w-[38ch] text-[#09090b] text-base md:text-lg">
              Production-ready animated React components, kinetic interactions, and MCP tooling to help you ship richer interfaces.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {/* Browse components button */}
              <a
                href="/components"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pl-6 pr-2 bg-[#efefed] text-black font-medium text-sm transition-all duration-300 active:scale-95 hover:text-white"
              >
                <span
                  aria-hidden="true"
                  className="absolute aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-100 bg-[#4b50e5]"
                  style={{ left: '50%', top: '50%' }}
                />
                <span className="relative">
                  <span className="relative block overflow-hidden h-[1.3em]">
                    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                      Browse components
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0"
                    >
                      Browse components
                    </span>
                  </span>
                </span>
                <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full bg-black text-[#efefed] transition-colors duration-300 group-hover:bg-white group-hover:text-[#666BFF]">
                  <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-full">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span aria-hidden="true" className="absolute inset-0 flex -translate-x-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </a>

              {/* Pro plan button */}
              <a
                href="/pro"
                className="rounded-full border border-black/20 px-6 py-3 text-sm font-medium text-[#09090b] hover:text-black hover:border-black/50 transition-colors"
              >
                Explore Pro
              </a>
            </div>
          </div>

          {/* Right Navigation & Contact Columns */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-6 pt-2">
            {/* Explore Column */}
            <nav aria-label="Explore" className="flex flex-col items-start">
              <h3 className="font-semibold text-white text-base">Explore</h3>
              <ul className="mt-5 flex flex-col items-start gap-3 text-sm">
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/components">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        Components
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        Components
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/mcp">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        MCP integration
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        MCP integration
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/docs">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        Documentation
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        Documentation
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </nav>

            {/* Account Column */}
            <nav aria-label="Resources" className="flex flex-col items-start">
              <h3 className="font-semibold text-white text-base">Resources</h3>
              <ul className="mt-5 flex flex-col items-start gap-3 text-sm">
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/docs">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        Installation guide
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        Installation guide
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/docs">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        CLI
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        CLI
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-2 text-[#09090b] transition-colors duration-300 hover:text-white" href="/mcp">
                    <span className="relative block overflow-hidden h-[1.3em]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                        MCP server
                      </span>
                      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                        MCP server
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </nav>

            {/* Get in touch Column */}
            <div className="flex flex-col items-start">
              <h3 className="font-semibold text-white text-base">Get in touch</h3>
              <div className="mt-5 flex flex-col items-start gap-4 w-full">
                {/* Email with copy button */}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="group flex items-center gap-2 text-left cursor-pointer"
                >
                  <span className="text-sm text-[#09090b] transition-colors duration-300 group-hover:text-white">
                    krishkli536@gmail.com
                  </span>
                  <span className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase font-semibold transition-colors duration-300 bg-[#27272a] text-[#efefed] group-hover:bg-[#efefed] group-hover:text-black">
                    {copied ? 'Copied' : 'Copy'}
                  </span>
                </button>

                {/* Need something custom card */}
                <a
                  href="mailto:krishkli536@gmail.com?subject=Zenora%20UI%20project"
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#18181b] py-3 pl-4 pr-3 transition-all duration-300 hover:border-[#8e8b98] hover:bg-[#27272a]"
                >
                  <span className="text-left">
                    <span className="block text-[11px] text-white/80">Need a custom interaction?</span>
                    <span className="mt-0.5 block font-medium text-sm text-white">
                      <span className="relative block overflow-hidden h-[1.3em]">
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">
                          Contact for a project
                        </span>
                        <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">
                          Contact for a project
                        </span>
                      </span>
                    </span>
                  </span>

                  {/* Orange button with top-right arrow */}
                  <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#4b50e5] text-white">
                    <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-full group-hover:-translate-y-full">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 -rotate-45">
                        <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span aria-hidden="true" className="absolute inset-0 flex -translate-x-full translate-y-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0 group-hover:translate-y-0">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 -rotate-45">
                        <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </a>

                {/* Social icons row */}
                <ul className="flex items-center gap-2 mt-2">
                  {/* LinkedIn */}
                  <li>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Krish Koli on LinkedIn"
                      href="https://www.linkedin.com/in/krish-koli-21291a285/"
                      className="group/ink relative flex size-10 items-center justify-center overflow-hidden rounded-full transition-all duration-300 active:scale-90 bg-[#27272a] text-[#efefed] hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute size-[300%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ink:scale-100 bg-[#4b50e5]"
                        style={{ left: '50%', top: '50%' }}
                      />
                      <span className="relative flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.222 0h.003z" />
                        </svg>
                      </span>
                    </a>
                  </li>

                  {/* X (Twitter) */}
                  <li>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Krish Koli on X"
                      href="https://x.com/Krishkoli163797"
                      className="group/ink relative flex size-10 items-center justify-center overflow-hidden rounded-full transition-all duration-300 active:scale-90 bg-[#27272a] text-[#efefed] hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute size-[300%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ink:scale-100 bg-[#4b50e5]"
                        style={{ left: '50%', top: '50%' }}
                      />
                      <span className="relative flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                          <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
                        </svg>
                      </span>
                    </a>
                  </li>

                  {/* Instagram */}
                  <li>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Krish Koli on Instagram"
                      href="https://www.instagram.com/krishh_koli?igsh=dGt6ZG1qbDJmZHUz"
                      className="group/ink relative flex size-10 items-center justify-center overflow-hidden rounded-full transition-all duration-300 active:scale-90 bg-[#27272a] text-[#efefed] hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute size-[300%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ink:scale-100 bg-[#4b50e5]"
                        style={{ left: '50%', top: '50%' }}
                      />
                      <span className="relative flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                          <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
                        </svg>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Policy Links */}
        <div className="mt-14 pt-8 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-[#09090b]">
          <span>&copy; Zenora UI. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-6">
            {/* Focus mode switch */}
            <button
              type="button"
              onClick={() => setFocusOn(!focusOn)}
              className="group/focus flex items-center gap-2 cursor-pointer"
            >
              <span className="flex items-center justify-center rounded-full size-8 bg-[#efefed] text-black transition-transform duration-300 group-hover/focus:-rotate-12">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                  <path d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </span>
              <span>{focusOn ? 'Focus on' : 'Focus off'}</span>
            </button>

            <a className="transition-colors hover:text-white" href="/terms">Terms</a>
            <a className="transition-colors hover:text-white" href="/privacy">Privacy</a>
            <a className="transition-colors hover:text-white" href="/legal">Legal center</a>
            <a className="transition-colors hover:text-white" href="/mcp">MCP</a>
          </div>
        </div>
      </div>

      {/* Giant Curved Marquee Typography: TEMPLATES */}
      <div className="relative overflow-hidden pointer-events-none select-none">
        <svg viewBox="0 150 1000 200" className="block w-full h-auto" aria-label="Zenora UI" role="img">
          <path id="footer-arc-path" d="M -400 544 A 2000 2000 0 0 1 1400 544" fill="none" />
          <text
            fill="#efefed"
            fontSize="180"
            fontWeight="700"
            textAnchor="middle"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            <textPath href="#footer-arc-path" startOffset="50%">
              ZENORA-UI
            </textPath>
          </text>
        </svg>
      </div>
    </footer>
  );
};

