'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CardData {
  id: number;
  title: string;
  description: string;
}

const CARDS_DATA: CardData[] = [
  {
    id: 1,
    title: 'Motion identity,\nnot decoration',
    description:
      'Every effect should reinforce attention, hierarchy, brand feel, or interaction feedback. If motion does not earn its place, it does not belong.',
  },
  {
    id: 2,
    title: 'Source code you\nown',
    description:
      'Built for developers who want full control. Every component lands in your repo as real, inspectable TypeScript code. No runtime lock-in. Change anything, keep everything.',
  },
  {
    id: 3,
    title: 'Zero config,\nCLI delivered',
    description:
      'Install single-file components with auto-installed peer dependencies via npx zenora-ui-registry add. Zero extra configuration required.',
  },
  {
    id: 4,
    title: 'Kinetic Motion\n& Interactions',
    description:
      'Cinematic transitions, 3D WebGL galleries, fluid cursor reveals, and spring-loaded UI components crafted with minimalist typography and theme support.',
  },
  {
    id: 5,
    title: 'AI-Native with\nBuilt-in MCP',
    description:
      'Connect Cursor, Claude Code, or Windsurf directly via Model Context Protocol to query, preview, and generate component code straight in your editor.',
  },
];

export default function Horizon() {
  const componentRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      const track = trackRef.current;
      if (!trigger || !track) return;

      const cards = cardsRef.current.filter((card): card is HTMLDivElement => card !== null);

      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const trackLeft = track.offsetLeft || 0;
        const viewportWidth = window.innerWidth;
        const scrollDistance = trackLeft + trackWidth - viewportWidth + 150;
        return -Math.max(0, scrollDistance);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trigger,
        //   markers: true,
          pin: true,
          // Lenis already eases wheel input; keep the pinned cards in lockstep
          // with that scroll instead of adding a second scrub delay.
          scrub: true,
          start: 'top 10%',
          end: () => `+=${Math.abs(getScrollAmount()) + 550}`,
          invalidateOnRefresh: true,
        },
      });

      // Horizontal track scroll
      tl.to(
        track,
        {
          x: getScrollAmount,
          ease: 'none',
          duration: 1.5,
        },
        0
      );

      // Stagger card entrance as timeline progresses
      if (cards.length > 0) {
        tl.fromTo(
          cards,
          {
            y: 400,
            opacity: 0,
            scale: 0.97,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            scale: 1,
            ease: 'power2.out',
            duration: 0.45,
          },
          0
        );
      }
    },
    { scope: componentRef }
  );

  return (
    <div
      ref={componentRef}
      className="w-full text-white font-sans selection:bg-[#FF4500] selection:text-white overflow-hidden"
    >
      {/* Main Hero & Horizontal Scroll Section */}
      <section
        ref={triggerRef}
        className="relative w-full h-screen flex flex-col justify-between py-10 md:py-14 overflow-hidden"
      >
        {/* Subtle Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#FF5500]/5 rounded-full blur-[140px] pointer-events-none" />

        {/* Section Header */}
        <div className="w-full text-center px-4 pt-4 md:pt-8 z-10 flex-shrink-0 max-w-5xl mx-auto">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white leading-[1.1] mb-4">
            Not <span className="text-primary">Another</span> UI Kit. Not a Side Project.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Production-grade animated React components engineered with GSAP and modern frontend standards.
          </p>
        </div>

        {/* Horizontally Scrolling Cards Track */}
        <div className="w-full flex-1 flex items-center pl-120 overflow-hidden my-auto py-2">
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-8 px-6 sm:px-12 md:px-20 w-max will-change-transform items-center"
          >
            {CARDS_DATA.map((card, index) => (
              <div
                key={card.id}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="w-[85vw] sm:w-[380px] md:w-[350px] h-[460px] md:h-[430px] bg-[#121212] border border-neutral-800/80 rounded-none shadow-2xl flex-shrink-0 flex flex-col justify-between relative overflow-hidden group transition-border duration-300 hover:border-neutral-700"
              >
                <div className="w-full h-[4px] bg-[#5c60e8] absolute top-0 left-0 z-10" />

                {/* Card Title */}
                <div className="p-8 md:p-10 pt-10 md:pt-12">
                  <h2 className="text-3xl sm:text-4xl md:text-[30px] font-normal text-white leading-[1.15] tracking-tight whitespace-pre-line">
                    {card.title}
                  </h2>
                </div>

                {/* Card Description */}
                <div className="p-8 md:p-10 pt-0">
                  <p className="text-neutral-400 text-sm sm:text-sm leading-relaxed tracking-wide">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
