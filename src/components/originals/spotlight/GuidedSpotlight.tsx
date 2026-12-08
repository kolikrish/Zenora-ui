"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { AnimationItem } from "lottie-web";
import fireAnimation from "./Fire.json";

export interface GuidedSpotlightProps {
  children?: ReactNode;
  className?: string;
  animationData?: object;
  radius?: number;
  easing?: number;
  preview?: boolean;
}

/** Full-area spotlight with an eased Lottie cursor trail. */
export function GuidedSpotlight({
  children,
  className = "",
  animationData = fireAnimation,
  radius = 220,
  easing = 0.1,
  preview = false,
}: GuidedSpotlightProps) {
  const rootRef = useRef<HTMLElement>(null);
  const animationRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const trailRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const container = animationRef.current;
    if (!container) return;
    let instance: AnimationItem | undefined;
    let cancelled = false;
    import("lottie-web").then(({ default: lottie }) => {
      if (cancelled) return;
      instance = lottie.loadAnimation({
        container,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData,
      });
    }).catch((error) => {
      if (!cancelled) console.error("Unable to load spotlight Lottie animation", error);
    });
    return () => { cancelled = true; instance?.destroy(); };
  }, [animationData]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const container = animationRef.current;
    let frame = 0;
    let inside = false;
    const centerTrail = () => {
      const rect = root.getBoundingClientRect();
      trailRef.current.targetX = rect.width / 2;
      trailRef.current.targetY = rect.height / 2;
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      inside = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      setActive(inside);
      if (inside) {
        const scaleX = rect.width / (root.offsetWidth || rect.width || 1);
        const scaleY = rect.height / (root.offsetHeight || rect.height || 1);
        pointerRef.current.targetX = (event.clientX - rect.left) / scaleX;
        pointerRef.current.targetY = (event.clientY - rect.top) / scaleY;
      }
    };
    const animate = () => {
      const p = pointerRef.current;
      const t = trailRef.current;
      p.x += (p.targetX - p.x) * easing;
      p.y += (p.targetY - p.y) * easing;
      t.targetX = inside ? p.x : root.clientWidth / 2;
      t.targetY = inside ? p.y : root.clientHeight / 2;
      t.x += (t.targetX - t.x) * easing;
      t.y += (t.targetY - t.y) * easing;
      root.style.setProperty("--spot-x", `${p.x}px`);
      root.style.setProperty("--spot-y", `${p.y}px`);
      if (container) container.style.transform = `translate(${t.x - root.clientWidth / 2}px, ${t.y - root.clientHeight / 2}px)`;
      frame = requestAnimationFrame(animate);
    };
    centerTrail();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", centerTrail);
    const resizeObserver = new ResizeObserver(centerTrail);
    resizeObserver.observe(root);
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", centerTrail);
      resizeObserver.disconnect();
    };
  }, [easing]);

  return (
    <section
      ref={rootRef}
      className={`relative isolate flex ${preview ? "h-full min-h-0" : "min-h-[100svh]"} w-full flex-col items-center justify-center gap-6 overflow-hidden bg-bg px-8 py-12 text-center text-chalk ${className}`}
      style={{ "--spot-x": "50%", "--spot-y": "50%" } as CSSProperties}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div ref={animationRef} className="relative z-[1] h-full w-full [&_svg]:h-full [&_svg]:w-full [&_svg]:scale-[1.25]" style={{ filter: "hue-rotate(205deg) saturate(0.8) brightness(1.05)" }} />
        <div
          className="absolute inset-0 animate-[pulse_2s_ease-in-out_infinite] rounded-full opacity-40 blur-[25px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 60%, transparent), color-mix(in srgb, var(--color-pearl) 28%, transparent), transparent 70%)" }}
        />
      </div>
      <div className="relative z-0 flex flex-col items-center gap-6">
        {children ?? (
          <>
            <h1 className={`font-medium ${preview ? "text-2xl" : "text-5xl"}`}>Guided by Interaction</h1>
            <p className={`max-w-2xl ${preview ? "text-xs" : "text-lg"}`}>
              This space reacts with subtlety rather than instruction, responding to
              presence instead of force. Movement becomes a signal, gently shifting
              emphasis as light traces what matters in the moment. Nothing here
              competes for attention or demands a fixed outcome. Focus forms gradually,
              shaped by interaction, hesitation, and intent, allowing
              detail to surface only when it is approached.
            </p>
          </>
        )}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 bg-bg transition-opacity duration-300 ${active ? "opacity-[0.9]" : "opacity-0"}`}
        style={{
          maskImage: `radial-gradient(circle ${radius}px at var(--spot-x) var(--spot-y), transparent 0%, transparent 40%, black 80%)`,
          WebkitMaskImage: `radial-gradient(circle ${radius}px at var(--spot-x) var(--spot-y), transparent 0%, transparent 40%, black 80%)`,
        }}
      />
    </section>
  );
}

export default GuidedSpotlight;
