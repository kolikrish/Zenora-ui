'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface CircleGooeyProps {
  text1?: string;
  text2?: string;
  className?: string;
}

export const CircleGooey: React.FC<CircleGooeyProps> = ({
  text1 = 'Generic component libraries are rigid and bloated. Traditional UI kits require tedious setup.',
  text2 = 'Zenora UI is crafted for speed — zero extra configuration, AI-native MCP integration and kinetic components for modern interfaces.',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);

  const text1Words = text1.split(/\s+/);
  const text2Words = text2.split(/\s+/);

  useGSAP(
    () => {
      if (!containerRef.current || !text1Ref.current || !text2Ref.current) return;

      const words1 = text1Ref.current.querySelectorAll('.word');
      const words2 = text2Ref.current.querySelectorAll('.word');

      // Initial word states
      gsap.set(words1, {
        opacity: 0,
        y: 20,
        filter: 'blur(8px)',
      });

      gsap.set(words2, {
        opacity: 0,
        y: 20,
        filter: 'blur(8px)',
      });

      // Master ScrollTrigger timeline pinned to container
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=3000',
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 0. MOVE CIRCLE DOWN TO Y: 200 ON FIRST SCROLL
      if (circleRef.current) {
        timeline.from(
          circleRef.current,
          {
            y: 300,
            scale: 0.8,
            duration: 3,
            ease: 'power2.out',
          },
          0
        );
      }

      // 1. REVEAL FIRST TEXT - WORD BY WORD
      timeline.to(
        words1,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          stagger: 0.12,
          duration: 2,
          ease: 'power2.out',
        },
        0
      );

      // Hold First Text
      timeline.to({}, { duration: 0.5 });

      // HIDE FIRST TEXT
      timeline.to(words1, {
        opacity: 0,
        y: -20,
        filter: 'blur(8px)',
        stagger: 0.05,
        duration: 1,
        ease: 'power2.in',
      });

      // 2. REVEAL SECOND TEXT - WORD BY WORD
      timeline.to(words2, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.1,
        duration: 2,
        ease: 'power2.out',
      });

      // Hold Second Text
      timeline.to({}, { duration: 0.5 });

      // 3. MOVE CIRCLE TO TOP AT THE END (y: -200)
      if (circleRef.current) {
        timeline.to(
          circleRef.current,
          {
            y: -300,
            duration: 3,
            ease: 'power2.inOut',
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="h-screen w-full bg-black flex items-center justify-center relative overflow-hidden"
      >
        {/* Background filtered circle */}
        <div
          ref={circleRef}
          className="h-[125vh] w-[70vw] bg-[#5C60E8] rounded-full blur-[150px] pointer-events-none"
          style={{ filter: 'blur(150px)' }}
        />

        {/* Centered Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6 z-10">
          <div className="relative w-full max-w-4xl flex items-center justify-center text-center">
            <h2
              ref={text1Ref}
              className="absolute text-4xl md:text-5xl font-light text-white leading-tight"
            >
              {text1Words.map((word, idx) => (
                <span
                  key={idx}
                  className="word inline-block mr-[0.25em] [will-change:transform,opacity,filter]"
                >
                  {word}
                </span>
              ))}
            </h2>

            <h2
              ref={text2Ref}
              className="absolute text-4xl md:text-5xl font-light text-white leading-tight"
            >
              {text2Words.map((word, idx) => (
                <span
                  key={idx}
                  className="word inline-block mr-[0.25em] [will-change:transform,opacity,filter]"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircleGooey;
