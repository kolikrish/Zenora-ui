"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { parse, type Font } from "opentype.js";
import { cn } from "@/lib/utils";

export interface TextAnimationProps {
  /** Text to generate signature animation for */
  text?: string;
  /** Small description or tagline displayed beneath the animated text */
  description?: string;
  /** Color of the signature path */
  color?: string;
  /** Font size of the signature */
  fontSize?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay before animation starts in seconds */
  delay?: number;
  /** Additional CSS classes for the SVG */
  className?: string;
  /** Container CSS classes */
  containerClassName?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
  /** Show subtle replay hint */
  showReplayHint?: boolean;
}

export type SignatureProps = TextAnimationProps;

export function TextAnimation({
  text = "Zenora UI",
  description = "Dynamic calligraphy vectors brought to life with stroke-by-stroke SVG masks.",
  color = "#ffffff",
  fontSize = 54,
  duration = 1.6,
  delay = 0.1,
  className,
  containerClassName,
  inView = false,
  once = false,
  fontUrl,
  showReplayHint = true,
}: TextAnimationProps) {
  const [paths, setPaths] = useState<string[]>([]);
  const [width, setWidth] = useState<number>(360);
  const [isLoading, setIsLoading] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  const height = fontSize * 3;
  const horizontalPadding = fontSize * 0.15;
  const topMargin = fontSize * 1.5;
  const baseline = topMargin;
  const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `signature-reveal-${uniqueId}-${replayKey}`;

  useEffect(() => {
    let isCancelled = false;

    async function loadFont() {
      setIsLoading(true);
      try {
        let font: Font | null = null;
        const fontPaths = fontUrl
          ? [fontUrl]
          : [
              "/fonts/LastoriaBoldRegular.otf",
              "/LastoriaBoldRegular.otf",
            ];

        for (const path of fontPaths) {
          try {
            const res = await fetch(path);
            if (!res.ok) continue;
            const buffer = await res.arrayBuffer();
            font = parse(buffer);
            if (font) break;
          } catch {
            // Try next font path
          }
        }

        if (!font) {
          throw new Error("Font could not be loaded from provided paths");
        }

        if (isCancelled) return;

        let x = horizontalPadding;
        const newPaths: string[] = [];

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const path = glyph.getPath(x, baseline, fontSize);
          newPaths.push(path.toPathData(3));

          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * (fontSize / font.unitsPerEm);
        }

        if (!isCancelled) {
          setPaths(newPaths);
          setWidth(x + horizontalPadding);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("TextAnimation component font load error:", error);
        if (!isCancelled) {
          setPaths([]);
          setWidth(Math.max(200, text.length * fontSize * 0.6));
          setIsLoading(false);
        }
      }
    }

    loadFont();

    return () => {
      isCancelled = true;
    };
  }, [text, fontSize, baseline, horizontalPadding, fontUrl]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center w-full h-full min-h-[320px] p-6 select-none cursor-pointer group",
        containerClassName
      )}
      onClick={handleReplay}
      role="button"
      tabIndex={0}
      title="Click to replay signature animation"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleReplay();
        }
      }}
    >
      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-white/40 animate-pulse font-mono">
          <span className="w-2 h-2 rounded-full bg-white/40 animate-ping" />
          Rendering calligraphy...
        </div>
      ) : paths.length === 0 ? (
        <div className="text-sm text-white/50">Could not render font vectors.</div>
      ) : (
        <motion.svg
          key={`${paths.length}-${replayKey}`}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          fill="none"
          className={cn("max-w-full h-auto overflow-visible transition-transform duration-300 group-hover:scale-[1.02]", className)}
          initial="hidden"
          whileInView={inView ? "visible" : undefined}
          animate={inView ? undefined : "visible"}
          viewport={{ once }}
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              {paths.map((d, i) => (
                <motion.path
                  key={`mask-${i}`}
                  d={d}
                  stroke="white"
                  strokeWidth={fontSize * 0.22}
                  fill="none"
                  variants={variants}
                  transition={{
                    pathLength: {
                      delay: delay + i * 0.2,
                      duration,
                      ease: "easeInOut",
                    },
                    opacity: {
                      delay: delay + i * 0.2 + 0.01,
                      duration: 0.01,
                    },
                  }}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </mask>
          </defs>

          {/* Stroke outline animation */}
          {paths.map((d, i) => (
            <motion.path
              key={`stroke-${i}`}
              d={d}
              stroke={color}
              strokeWidth={2}
              fill="none"
              variants={variants}
              transition={{
                pathLength: {
                  delay: delay + i * 0.2,
                  duration,
                  ease: "easeInOut",
                },
                opacity: {
                  delay: delay + i * 0.2 + 0.01,
                  duration: 0.01,
                },
              }}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
              strokeLinejoin="round"
            />
          ))}

          {/* Fill revealed by animated mask */}
          <g mask={`url(#${maskId})`}>
            {paths.map((d, i) => (
              <path key={`fill-${i}`} d={d} fill={color} />
            ))}
          </g>
        </motion.svg>
      )}

      {description && !isLoading && paths.length > 0 && (
        <motion.p
          key={`desc-${replayKey}`}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + Math.min(paths.length * 0.2, 1.6) + 0.2,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-2 max-w-md px-4 text-center text-sm font-light leading-relaxed tracking-wide text-white/60 sm:text-base pointer-events-none"
        >
          {description}
        </motion.p>
      )}

      {showReplayHint && !isLoading && paths.length > 0 && (
        <span className="mt-3 text-[11px] uppercase tracking-wider text-white/30 font-mono transition-opacity duration-200 group-hover:text-white/60 pointer-events-none">
          Click anywhere to replay
        </span>
      )}
    </div>
  );
}

export const Signature = TextAnimation;

export default TextAnimation;
