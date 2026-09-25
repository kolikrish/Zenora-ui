"use client"

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export interface LetterData {
  id: string;
  path: string;
  hitbox: { x: number; y: number; width: number; height: number };
}

export interface SvgTextHoverProps {
  fillColor?: string;
  hoverScaleY?: number;
  duration?: number;
  ease?: string;
  className?: string;
  transformOrigin?: string;
  letters?: LetterData[];
}

const DEFAULT_LETTERS: LetterData[] = [
  {
    id: "F",
    path: "M0 58.81L0 15.84L17.19 15.84L17.19 24.22L8.64 24.22L8.64 31.05L16.75 31.05L16.75 39.33L8.64 39.33L8.64 58.81L0 58.81Z",
    hitbox: { x: 0, y: 15, width: 18, height: 44 },
  },
  {
    id: "L",
    path: "M19.95 58.81L19.95 15.84L28.54 15.84L28.54 51.49L37.38 51.49L37.38 58.81L19.95 58.81Z",
    hitbox: { x: 19, y: 15, width: 19, height: 44 },
  },
  {
    id: "O",
    path: "M50.07 59.20Q44.92 59.20 42.20 56.09Q39.48 52.98 39.48 47.09L39.48 26.68Q39.48 21.17 42.18 18.31Q44.87 15.45 50.07 15.45Q55.27 15.45 57.97 18.31Q60.67 21.17 60.67 26.68L60.67 47.09Q60.67 52.98 57.95 56.09Q55.22 59.20 50.07 59.20M50.15 51.29Q52.10 51.29 52.10 47.51L52.10 26.54Q52.10 23.36 50.20 23.36Q48.05 23.36 48.05 26.61L48.05 47.56Q48.05 49.56 48.54 50.43Q49.02 51.29 50.15 51.29Z",
    hitbox: { x: 39, y: 15, width: 22, height: 45 },
  },
  {
    id: "W",
    path: "M67.50 58.81L62.89 15.84L71.29 15.84L73.66 42.97L76.07 15.84L84.08 15.84L86.38 42.97L88.67 15.84L97.17 15.84L92.48 58.81L82.18 58.81L80.03 38.13L77.98 58.81L67.50 58.81Z",
    hitbox: { x: 62, y: 15, width: 36, height: 44 },
  },
];

export function SvgTextHover({
  fillColor = "#5B23FF",
  hoverScaleY = 0.3,
  duration = 0.35,
  ease = "power2.out",
  className = "",
  transformOrigin = "bottom",
  letters = DEFAULT_LETTERS,
}: SvgTextHoverProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const groups = containerRef.current?.querySelectorAll(".letter-group");
      if (!groups) return;

      groups.forEach((group) => {
        const visualLetter = group.querySelector(".svg-letter");
        if (!visualLetter) return;

        gsap.set(visualLetter, { transformOrigin });

        const hoverTween = gsap.to(visualLetter, {
          scaleY: hoverScaleY,
          duration,
          ease,
          overwrite: "auto",
          paused: true,
        });

        const onEnter = () => hoverTween.play();
        const onLeave = () => hoverTween.reverse();

        group.addEventListener("mouseenter", onEnter);
        group.addEventListener("mouseleave", onLeave);

        (group as any)._onEnter = onEnter;
        (group as any)._onLeave = onLeave;
      });
    }, containerRef);

    return () => {
      if (containerRef.current) {
        const groups = containerRef.current.querySelectorAll(".letter-group");
        groups.forEach((group) => {
          if ((group as any)._onEnter) group.removeEventListener("mouseenter", (group as any)._onEnter);
          if ((group as any)._onLeave) group.removeEventListener("mouseleave", (group as any)._onLeave);
        });
      }
      ctx.revert();
    };
  }, [hoverScaleY, duration, ease, transformOrigin, letters]);

  return (
    <div
      ref={containerRef}
      className={cn("flex flex-col items-center justify-center w-full min-h-[500px] h-screen bg-[#f7f7f7] p-6 select-none overflow-hidden", className)}
    >
      <style>{`
        .svg-letter {
          will-change: transform;
          pointer-events: none;
          transition: fill 0.3s ease;
        }

        .hitbox {
          pointer-events: all;
          cursor: pointer;
        }
      `}</style>

      {/* Small top label */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-16 px-4 md:px-0 opacity-50 text-[10px] uppercase tracking-[0.2em] font-medium text-black">
        <span>Interactive Vector Engine</span>
        <span>Version 1.0</span>
      </div>

      <div className="w-full max-w-3xl flex items-center justify-center relative">
        {/* Glow effect behind the SVG */}
        <div 
          className="absolute inset-0 blur-3xl opacity-20 pointer-events-none rounded-full scale-150" 
          style={{ backgroundColor: fillColor, transform: 'scale(0.8) translateY(10%)' }}
        />

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 15.45 97.17 43.75"
          className="w-full h-auto block overflow-visible relative z-10"
        >
          {letters.map((letter, idx) => (
            <g key={`${letter.id}-${idx}`} className="letter-group">
              <path
                className="svg-letter"
                fill={fillColor}
                d={letter.path}
              />
              <rect
                className="hitbox"
                fill="transparent"
                x={letter.hitbox.x}
                y={letter.hitbox.y}
                width={letter.hitbox.width}
                height={letter.hitbox.height}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Small bottom description */}
      <div className="w-full max-w-3xl mt-16 px-4 md:px-0 text-center">
        <p className="text-gray-500 text-sm font-light max-w-md mx-auto leading-relaxed">
          Hover over the SVG characters to trigger isolated, physics-based scale deformations driven by hidden geometric hitboxes.
        </p>
      </div>
    </div>
  );
}

export const SVGTextHover = SvgTextHover;
export default SvgTextHover;
