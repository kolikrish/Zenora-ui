/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const DEFAULT_IMAGES = [
  "/grid-shutter/img1.jpg",
  "/grid-shutter/img2.jpg",
  "/grid-shutter/img3.jpg",
];

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*+=?!<>{}[]";

/** Deterministic per-cell noise, so the scatter is stable across renders. */
function hashFromPosition(row: number, col: number, seed: number) {
  const raw = Math.sin(row * seed + col * (seed * 2.45)) * 43758.5453;
  return raw - Math.floor(raw);
}

export interface DissolveImageRevealProps {
  images?: string[];
  dissolveColor?: string;
  textColor?: string;
  cellSize?: number;
  spreadAbove?: number;
  spreadBelow?: number;
  scatterIntensity?: number;
  visibilityThreshold?: number;
  fontFamily?: string;
  speed?: number;
  autoPlay?: boolean;
  className?: string;
}

export function DissolveImageReveal({
  images = DEFAULT_IMAGES,
  dissolveColor = "#666BFF",
  textColor = "#ffffff",
  cellSize = 16,
  spreadAbove = 25,
  spreadBelow = 25,
  scatterIntensity = 15,
  visibilityThreshold = 65,
  fontFamily = "'DM Mono', monospace",
  speed = 100,
  autoPlay = false,
  className = "",
}: DissolveImageRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const totalTransitions = Math.max(1, images.length - 1);
  const rate = Math.max(0.2, speed / 100);

  const scrollToSlide = useCallback(
    (index: number) => {
      targetRef.current = gsap.utils.clamp(0, 1, index / totalTransitions);
    },
    [totalTransitions]
  );

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const stacked = imgRefs.current.filter(Boolean) as HTMLDivElement[];

    const size = Math.max(4, Math.round(cellSize));
    const above = spreadAbove / 100;
    const below = spreadBelow / 100;
    const scatter = scatterIntensity / 100;
    const threshold = visibilityThreshold / 100;
    const solidCoreRadius = 0.025;
    const minScatterAtCentre = 0.3;
    const travelRange = 1 + above + below;

    stacked.forEach((el, i) => {
      el.style.zIndex = String(stacked.length - i);
    });

    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = root!.clientWidth || window.innerWidth;
      height = root!.clientHeight || window.innerHeight;

      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;

      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.scale(dpr, dpr);

      columns = Math.ceil(width / size);
      rows = Math.ceil(height / size);
    }

    resizeCanvas();

    function updateClipPaths(progress: number) {
      for (let i = 0; i < totalTransitions; i++) {
        const segmentStart = i / totalTransitions;
        const segmentEnd = (i + 1) / totalTransitions;
        const segment = gsap.utils.clamp(
          0,
          1,
          (progress - segmentStart) / (segmentEnd - segmentStart)
        );
        const clipPercent = gsap.utils.clamp(
          0,
          100,
          (-above + segment * travelRange) * 100
        );
        if (stacked[i]) {
          stacked[i].style.clipPath = `polygon(0% ${clipPercent}%, 100% ${clipPercent}%, 100% 100%, 0% 100%)`;
        }
      }
    }

    function renderBand(bandCentreY: number) {
      ctx!.clearRect(0, 0, width, height);

      const minRow = Math.max(0, Math.floor((bandCentreY - above) * rows));
      const maxRow = Math.min(rows - 1, Math.ceil((bandCentreY + below) * rows));

      const fontSize = Math.round(size * 0.72);
      ctx!.font = `600 ${fontSize}px ${fontFamily}`;
      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";

      for (let row = minRow; row <= maxRow; row++) {
        const normalizedY = (row + 0.5) / rows;
        const raw = Math.abs(normalizedY - bandCentreY);
        const strength = gsap.utils.clamp(
          minScatterAtCentre,
          1,
          raw / solidCoreRadius
        );

        for (let col = 0; col < columns; col++) {
          const scatterVal = (hashFromPosition(row, col, 269.3) - 0.5) * scatter;
          const scattered =
            normalizedY - bandCentreY + scatterVal * strength;
          const normalized =
            scattered >= 0 ? scattered / below : Math.abs(scattered) / above;

          if (normalized >= 1) continue;

          const density = (1 - normalized) * (1 - normalized);
          const rand = hashFromPosition(row, col, 127.1);

          if (density > rand * threshold) {
            const x = col * size;
            const y = row * size;

            // Character background block in the specified color
            ctx!.fillStyle = dissolveColor;
            ctx!.fillRect(x, y, size, size);

            // High-contrast glyph inside
            ctx!.fillStyle = textColor;
            const charIdx =
              Math.abs(
                Math.floor(hashFromPosition(row, col, 88.7) * CHARACTERS.length)
              ) % CHARACTERS.length;
            ctx!.fillText(
              CHARACTERS[charIdx],
              x + size / 2,
              y + size / 2 + 0.5
            );
          }
        }
      }
    }

    function apply(prog: number) {
      const rawPosition = prog * totalTransitions;
      const current = Math.min(Math.floor(rawPosition), totalTransitions - 1);
      const segment = gsap.utils.clamp(0, 1, rawPosition - current);
      const bandCentreY = -above + segment * travelRange;

      updateClipPaths(prog);

      if (segment <= 0 || segment >= 1) {
        ctx!.clearRect(0, 0, width, height);
      } else {
        renderBand(bandCentreY);
      }

      const activeIdx = Math.round(prog * totalTransitions);
      setActiveSlide(activeIdx);
    }

    apply(0);

    let progress = 0;
    let userDriven = false;

    // Wheel scrub interaction
    function onWheel(e: WheelEvent) {
      const travel = (root!.clientHeight || window.innerHeight) * totalTransitions;
      const next = gsap.utils.clamp(
        0,
        1,
        targetRef.current + (e.deltaY / travel) * rate
      );
      if (next === targetRef.current) return;
      e.preventDefault();
      userDriven = true;
      targetRef.current = next;
    }
    root.addEventListener("wheel", onWheel, { passive: false });

    // Pointer / Drag interaction for desktop and touch screens
    let isPointerDown = false;
    let startY = 0;
    let startTarget = 0;

    function onPointerDown(e: PointerEvent) {
      isPointerDown = true;
      startY = e.clientY;
      startTarget = targetRef.current;
      userDriven = true;
      try {
        root!.setPointerCapture(e.pointerId);
      } catch {
        // pointer capture already captured or unavailable
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!isPointerDown) return;
      const deltaY = e.clientY - startY;
      const travel = (root!.clientHeight || window.innerHeight) * 0.8 * totalTransitions;
      targetRef.current = gsap.utils.clamp(
        0,
        1,
        startTarget + (deltaY / travel) * rate * 1.4
      );
    }

    function onPointerUp(e: PointerEvent) {
      if (isPointerDown) {
        isPointerDown = false;
        try {
          root!.releasePointerCapture(e.pointerId);
        } catch {
          // pointer capture already released
        }
      }
    }

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerUp);

    // Animation Loop
    let raf = 0;
    let dir = 1;
    let last = performance.now();

    function loop(now: number) {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (autoPlay && !userDriven) {
        targetRef.current += dir * dt * 0.12 * rate;
        if (targetRef.current >= 1) {
          targetRef.current = 1;
          dir = -1;
        } else if (targetRef.current <= 0) {
          targetRef.current = 0;
          dir = 1;
        }
      }

      progress += (targetRef.current - progress) * Math.min(1, dt / 0.28);
      apply(progress);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      resizeCanvas();
      apply(progress);
    });
    ro.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerUp);
    };
  }, [
    images,
    dissolveColor,
    textColor,
    cellSize,
    spreadAbove,
    spreadBelow,
    scatterIntensity,
    visibilityThreshold,
    fontFamily,
    speed,
    autoPlay,
    totalTransitions,
    rate,
  ]);

  return (
    <div
      ref={rootRef}
      className={cn("dissolve-image-reveal-root relative w-full h-full min-h-[450px] overflow-hidden select-none", className)}
      style={{
        backgroundColor: "#0d0d0f",
        isolation: "isolate",
        fontFamily,
        cursor: "ns-resize",
        touchAction: "none",
      }}
    >
      {/* Image Layer Stack */}
      {images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          ref={(el) => {
            imgRefs.current[i] = el;
          }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            willChange: "clip-path",
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              userSelect: "none",
              pointerEvents: "none",
            }}
          />
        </div>
      ))}

      {/* GPU Hardware-Accelerated Dissolve Canvas Overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: images.length + 10,
          pointerEvents: "none",
        }}
      />

      {/* Navigation Indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: images.length + 20,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "8px 16px",
          borderRadius: "9999px",
          backgroundColor: "rgba(15, 15, 18, 0.65)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
        }}
      >
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: activeSlide === i ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              border: "none",
              padding: 0,
              cursor: "pointer",
              backgroundColor: activeSlide === i ? dissolveColor : "rgba(255, 255, 255, 0.3)",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        ))}
      </div>

      {/* Subtle Scroll / Drag Hint */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          right: "24px",
          zIndex: images.length + 20,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 14px",
          borderRadius: "9999px",
          backgroundColor: "rgba(15, 15, 18, 0.55)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          color: "rgba(255, 255, 255, 0.75)",
          fontSize: "12px",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: dissolveColor,
            boxShadow: `0 0 8px ${dissolveColor}`,
          }}
        />
        <span>Scroll or drag</span>
      </div>
    </div>
  );
}

export const ImageReveal = DissolveImageReveal;
export type ImageRevealProps = DissolveImageRevealProps;
export default DissolveImageReveal;
