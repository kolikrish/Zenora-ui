"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Command, Sparkles } from 'lucide-react';
import ArrowFillButton from '@/components/effects/arrow-fill-button';
import { ScrambleText } from '@/components/effects/TexterButton';

export const HeroSection: React.FC = () => {
  const [hoveredButton, setHoveredButton] = useState<'explore' | 'docs' | null>(null);
  const [focusedButton, setFocusedButton] = useState<'explore' | 'docs' | null>(null);

  return (
    <div className="relative h-full w-full z-20 flex flex-col justify-end items-start pointer-events-none px-6 sm:px-12 md:px-16 pb-10 sm:pb-16">
      <div className="w-full max-w-2xl space-y-6 pointer-events-auto text-left">
        {/* Sleek Intro Pill */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-light text-white/80 backdrop-blur-md hover:border-primary/40 hover:bg-white/[0.07] transition-all duration-300 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="tracking-wide">Zenora UI 2.1 · MCP, CLI & Components</span>
          <ArrowUpRight className="w-3 h-3 text-white/50 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </Link>

        {/* Main Headline & Subtitle */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl lg:text-6xl font-heading font-light tracking-tight leading-[1.05] text-white">
            Experience the next <br />
            <span className="text-primary italic">dimension</span> of motion
          </h1>
          <p className="text-sm sm:text-base md:text-base text-white/60 max-w-lg font-light leading-relaxed">
            Animated React components, kinetic interactions, and AI-native MCP tooling.
            Zero configuration. Direct copy-paste ownership with our built-in CLI.
          </p>
        </div>

        {/* Fresh, Sleek Action Button Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <ArrowFillButton
            href="/components"
            btnText={
              <ScrambleText
                text="Explore Components"
                active={hoveredButton === 'explore' || focusedButton === 'explore'}
                preColor="currentColor"
              />
            }
            onPointerEnter={() => setHoveredButton('explore')}
            onPointerLeave={() => setHoveredButton(null)}
            onFocus={() => setFocusedButton('explore')}
            onBlur={() => setFocusedButton(null)}
            className="bg-linear-to-r from-[#6367ff] to-[#7f82ff] shadow-[0_0_30px_rgba(99,103,255,0.4)]"
          />
          <Link
            href="/docs"
            onPointerEnter={() => setHoveredButton('docs')}
            onPointerLeave={() => setHoveredButton(null)}
            onFocus={() => setFocusedButton('docs')}
            onBlur={() => setFocusedButton(null)}
            className="h-[3.6vw] max-[1025px]:h-[8.5vw] max-md:h-[11.5vw] px-5 rounded-full text-[0.9vw] max-[1025px]:text-[2.4vw] max-md:text-[3.4vw] font-light tracking-wide bg-white/[0.04] border border-white/10 text-white/90 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 flex items-center gap-2.5 backdrop-blur-sm cursor-pointer"
          >
            <Command className="w-3.5 h-3.5 text-white/50" />
            <ScrambleText
              text="Documentation"
              active={hoveredButton === 'docs' || focusedButton === 'docs'}
              preColor="currentColor"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};
