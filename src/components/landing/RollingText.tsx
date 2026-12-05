"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// =========================================================================
// ⚙️ 3D ROLLING TEXT CONTROLS & CONFIGURATION
// =========================================================================

// 1. WORDS / PHRASES LIST
// Phrases rolled in 3D circular order based on scroll position, aligned with Zenora UI.
const CONFIG_WORDS = [
    "We craft",
    "living interfaces.",
    "Zero config CLI.",
    "Kinetic motion.",
    "AI-native MCP.",
    "Spring physics.",
    "Real source code",
    "you truly own.",
];

// 2. CYLINDER RADIUS (translateZ in pixels)
// Distance of text outward from the 3D rotational center axis.
const CONFIG_RADIUS = 200;

// 3. PERSPECTIVE DEPTH (in pixels)
// Perspective camera distance for 3D depth.
const CONFIG_PERSPECTIVE = 600;

// =========================================================================
// END OF CONTROLS SECTION
// =========================================================================

interface RollingProps {
    words?: string[];
    radius?: number;
    perspective?: number;
    scrollDistance?: number;
    className?: string;
}

/**
 * 3D Rolling Text Component
 * Engineered with GSAP ScrollTrigger for 100% reliable scroll pinning and Lenis sync.
 */
export const Rolling: React.FC<RollingProps> = ({
    words = CONFIG_WORDS,
    radius = CONFIG_RADIUS,
    perspective = CONFIG_PERSPECTIVE,
    scrollDistance = 1600,
    className = "",
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const drumRef = useRef<HTMLUListElement>(null);

    const count = words.length;
    // 360 / count distributes all phrases around a cylindrical drum
    const angleStep = 360 / count;
    const totalRotation = angleStep * (count - 1);

    useGSAP(
        () => {
            const trigger = triggerRef.current;
            const drum = drumRef.current;
            if (!trigger || !drum) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: trigger,
                    pin: true,
                    scrub: true,
                    start: "top top",
                    end: () => `+=${scrollDistance}`,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Rotate drum smoothly through all phrases as user scrolls
            tl.fromTo(
                drum,
                {
                    rotateX: 0,
                },
                {
                    rotateX: totalRotation,
                    ease: "none",
                    duration: 1,
                },
                0
            );

            // Defer refresh to non-blocking frame to avoid forced reflow on mount
            const rafId = requestAnimationFrame(() => {
                ScrollTrigger.refresh();
            });

            return () => {
                cancelAnimationFrame(rafId);
            };
        },
        { scope: containerRef, dependencies: [words, scrollDistance, totalRotation] }
    );

    return (
        <div
            ref={containerRef}
            className={`relative w-full bg-black text-white selection:bg-primary/30 selection:text-white -mb-12 md:-mb-16 ${className}`}
        >
            {/* Pinned Viewport Section */}
            <section
                ref={triggerRef}
                className="relative h-screen w-full flex items-center justify-center overflow-hidden"
            >
                {/* Ambient background glow matching Zenora theme */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[160px] pointer-events-none -z-10" />

                {/* 3D Rolling Text Viewport with Vertical Fade Mask */}
                <div
                    className="relative w-full max-w-5xl h-[340px] flex items-center justify-center"
                    style={{
                        perspective: `${perspective}px`,
                        WebkitMaskImage:
                            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 78%, transparent 100%)",
                        maskImage:
                            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 78%, transparent 100%)",
                    }}
                >
                    <ul
                        ref={drumRef}
                        className="relative w-full h-24 flex items-center justify-center list-none p-0 m-0 will-change-transform"
                        style={{
                            transformStyle: "preserve-3d",
                        }}
                    >
                        {words.map((text, i) => {
                            const itemAngle = -angleStep * i;
                            const isHighlight = text.includes("Zenora") || text.includes("Real source code");

                            return (
                                <li
                                    key={`${text}-${i}`}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-center whitespace-nowrap text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight select-none pointer-events-auto"
                                    style={{
                                        transform: `rotateX(${itemAngle}deg) translateZ(${radius}px)`,
                                        transformStyle: "preserve-3d",
                                        backfaceVisibility: "hidden",
                                        WebkitBackfaceVisibility: "hidden",
                                    }}
                                >
                                    <span
                                        className={`transition-all duration-300 ${isHighlight
                                                ? "bg-gradient-to-r from-white via-primary to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(99,103,255,0.4)]"
                                                : "text-white/90 hover:text-primary"
                                            }`}
                                    >
                                        {text}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default Rolling;
