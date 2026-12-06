"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";

export type MaskPattern = "horizontal-blinds" | "random-grid" | "vertical-blinds" | "column-grid";

const DEFAULT_IMAGES = [
  "/mask-page-transition/one.jpg",
  "/mask-page-transition/Two.jpg",
  "/mask-page-transition/Three.jpg",
  "/mask-page-transition/four.jpg",
];
const DEFAULT_TITLES = [
  "Your Smile,\nOur Commitment\nto Excellence",
  "Modern Care,\nTimeless Beauty\nfor Everyone",
  "Gentle Touch,\nLasting Health\n& Confidence",
  "Crafted Smiles,\nPersonal Touch\nin Every Visit",
];
const DEFAULT_DESCRIPTIONS = [
  "Professional dental care that ensures your comfort and well-being. Schedule an appointment with us today!",
  "Experience modern clinical excellence designed to give you the bright, healthy smile you deserve.",
  "From routine checkups to comprehensive aesthetics, our team prioritizes your peace of mind.",
  "A welcoming atmosphere and cutting-edge craft combined for an unforgettable experience.",
];
const DEFAULT_CTA = "( Book an Appointment )";
const SVG_NS = "http://www.w3.org/2000/svg";

function renderTitleLines(title: string, accentFont: string) {
  const lines = title.split("\n");
  if (lines.length <= 1) {
    return <span className="block font-medium">{title}</span>;
  }
  return lines.map((line, idx) => {
    const isLast = idx === lines.length - 1;
    const hasAsterisk = /^\*.*\*$/.test(line.trim());
    const cleanLine = line.replace(/^\*|\*$/g, "").trim();

    if (isLast || hasAsterisk) {
      return (
        <span
          key={idx}
          className="block font-normal italic"
          style={{ fontFamily: accentFont }}
        >
          {cleanLine}
        </span>
      );
    }
    return (
      <span key={idx} className="block font-medium">
        {cleanLine}
      </span>
    );
  });
}

type Layer = {
  svg: SVGSVGElement;
  /** Builds the pattern's reveal, from fully masked to fully open. */
  open: () => gsap.core.Timeline;
};

/** Grid density from the reference's breakpoints, read off the frame instead of the window. */
function gridCols(width: number) {
  if (width <= 599) return 6;
  if (width <= 1024) return 10;
  return 14;
}

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/**
 * One full-frame picture behind an SVG mask whose white shapes are what the
 * pattern animates. Mirrors each reference script's createBlinds/openBlinds.
 */
function createLayer(pattern: MaskPattern, src: string, width: number, height: number, maskId: string, brightness: number): Layer {
  const w = width > 0 ? width : (typeof window !== "undefined" ? window.innerWidth : 1920);
  const h = height > 0 ? height : (typeof window !== "undefined" ? window.innerHeight : 1080);
  // Vertical blinds work in a 100-tall viewBox; the others in a 100-wide one.
  const vbW = pattern === "vertical-blinds" ? (w / h) * 100 : 100;
  const vbH = pattern === "vertical-blinds" ? 100 : (h / w) * 100;

  const svg = el("svg", { viewBox: `0 0 ${vbW} ${vbH}`, preserveAspectRatio: "none" });
  Object.assign(svg.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });

  const defs = el("defs", {});
  const mask = el("mask", { id: maskId, maskUnits: "userSpaceOnUse" });
  mask.appendChild(el("rect", { x: 0, y: 0, width: vbW, height: vbH, fill: "black" }));
  const g = el("g", {});
  mask.appendChild(g);
  defs.appendChild(mask);
  svg.appendChild(defs);

  const image = el("image", { href: src, x: 0, y: 0, width: vbW, height: vbH, preserveAspectRatio: "xMidYMid slice", mask: `url(#${maskId})` });
  image.style.filter = `brightness(${brightness})`;
  svg.appendChild(image);

  if (pattern === "horizontal-blinds") {
    const COUNT = 30;
    const h = vbH / COUNT;
    const blinds: { top: SVGRectElement; bottom: SVGRectElement; y: number; h: number }[] = [];
    let currentY = 0;
    for (let i = 0; i < COUNT; i++) {
      const centerY = vbH - (currentY + h / 2);
      const top = el("rect", { x: 0, y: centerY, width: 100, height: 0, fill: "white", "shape-rendering": "crispEdges" });
      const bottom = el("rect", { x: 0, y: centerY, width: 100, height: 0, fill: "white", "shape-rendering": "crispEdges" });
      g.append(top, bottom);
      blinds.push({ top, bottom, y: centerY, h: h / 2 });
      currentY += h;
    }
    return {
      svg,
      open: () =>
        gsap.timeline().to(
          blinds.flatMap((b) => [b.top, b.bottom]),
          {
            attr: {
              y: (i: number) => {
                const b = blinds[Math.floor(i / 2)];
                return i % 2 === 0 ? b.y - b.h : b.y;
              },
              height: (i: number) => blinds[Math.floor(i / 2)].h + 0.01,
            },
            ease: "power3.out",
            stagger: { each: 0.02, from: "start" },
          },
        ),
    };
  }

  if (pattern === "vertical-blinds") {
    const COUNT = 12;
    const w = vbW / COUNT;
    const blinds: { left: SVGRectElement; right: SVGRectElement; x: number; w: number }[] = [];
    let currentX = 0;
    for (let i = 0; i < COUNT; i++) {
      const centerX = currentX + w / 2;
      const left = el("rect", { x: centerX, y: 0, width: 0, height: 100, fill: "white", "shape-rendering": "crispEdges" });
      const right = el("rect", { x: centerX, y: 0, width: 0, height: 100, fill: "white", "shape-rendering": "crispEdges" });
      g.append(left, right);
      blinds.push({ left, right, x: centerX, w: w / 2 });
      currentX += w;
    }
    return {
      svg,
      open: () =>
        gsap.timeline().to(
          blinds.flatMap((b) => [b.left, b.right]),
          {
            attr: {
              x: (i: number) => {
                const b = blinds[Math.floor(i / 2)];
                return i % 2 === 0 ? b.x - b.w : b.x;
              },
              width: (i: number) => blinds[Math.floor(i / 2)].w + 0.05,
            },
            ease: "none",
            stagger: { each: 0.02, from: "start" },
          },
        ),
    };
  }

  // Random grid and column grid share their cells; only the reveal order differs.
  const cols = gridCols(width);
  const rows = Math.max(1, Math.round(cols * (vbH / vbW)));
  const cellW = vbW / cols;
  const cellH = vbH / rows;
  const cells: SVGRectElement[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const rect = el("rect", { x: x * cellW, y: y * cellH, width: cellW, height: cellH, fill: "white", "shape-rendering": "crispEdges", opacity: 0 });
      g.appendChild(rect);
      cells.push(rect);
    }
  }
  return {
    svg,
    open: () => {
      let ordered: SVGRectElement[];
      if (pattern === "random-grid") {
        ordered = gsap.utils.shuffle([...cells]);
      } else {
        // Left to right, random order within each column.
        ordered = [];
        for (let x = 0; x < cols; x++) {
          const column: SVGRectElement[] = [];
          for (let y = 0; y < rows; y++) column.push(cells[y * cols + x]);
          ordered.push(...gsap.utils.shuffle(column));
        }
      }
      return gsap.timeline().to(ordered, { opacity: 1, duration: 1, ease: "power3.out", stagger: { each: 0.02 } });
    },
  };
}

/** Each reference script's own text in/out, keyed by pattern. */
function textTweens(pattern: MaskPattern) {
  switch (pattern) {
    case "horizontal-blinds":
      return {
        hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 40, opacity: 1 },
        in: { overwrite: "auto" as const, clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.5, ease: "expo.out" },
        out: { overwrite: "auto" as const, clipPath: "inset(0% 0% 100% 0%)", y: -30, duration: 1.2, ease: "power2.inOut" },
      };
    case "random-grid":
      return {
        hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 40, opacity: 1 },
        in: { overwrite: "auto" as const, clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 2.6, ease: "expo.out" },
        out: { overwrite: "auto" as const, clipPath: "inset(0% 0% 100% 0%)", y: 0, duration: 2.0, ease: "power2.inOut" },
      };
    case "vertical-blinds":
      return {
        hidden: { clipPath: "inset(0% 0% 100% 0%)", y: 40, opacity: 0 },
        in: { overwrite: "auto" as const, clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 0.8 },
        out: { overwrite: "auto" as const, clipPath: "inset(0% 0% 100% 0%)", y: -40, opacity: 0, duration: 0.8 },
      };
    case "column-grid":
      return {
        hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 40, opacity: 1 },
        in: { overwrite: "auto" as const, clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 2.2, ease: "expo.out" },
        out: { overwrite: "auto" as const, clipPath: "inset(0% 0% 100% 0%)", y: 0, duration: 1.6, ease: "power2.inOut" },
      };
  }
}

/**
 * A small site whose pages change through SVG mask transitions: full-frame pictures
 * open through blinds or a grid of cells while headlines wipe in.
 */
export default function MaskPageTransition({
  pattern = "horizontal-blinds",
  images = DEFAULT_IMAGES,
  titles = DEFAULT_TITLES,
  descriptions = DEFAULT_DESCRIPTIONS,
  ctaText = DEFAULT_CTA,
  onCtaClick,
  duration = 1.8,
  brightness = 80,
  background = "#171717",
  textColor = "#ffffff",
  showProgress = true,
  fontFamily = "var(--font-host-grotesk), var(--font-inter), sans-serif",
  accentFont = "var(--font-instrument-serif), Georgia, serif",
  textScale = 100,
  autoPlay = true,
  navLabels,
  brand,
  eyebrow,
}: {
  pattern?: MaskPattern;
  /** One full-frame picture per page. */
  images?: string[];
  /** Headline per page; line breaks split into multi-line title. */
  titles?: string[];
  /** Description paragraph per page. */
  descriptions?: string[];
  /** Call-to-action button text under description. */
  ctaText?: string;
  onCtaClick?: (pageIndex: number) => void;
  /** Seconds the mask takes to open fully. */
  duration?: number;
  /** Picture brightness, as a %. */
  brightness?: number;
  background?: string;
  textColor?: string;
  showProgress?: boolean;
  fontFamily?: string;
  accentFont?: string;
  textScale?: number;
  /** Cycles through the pages on its own. */
  autoPlay?: boolean;
  /** Legacy props (deprecated; navbar is removed). */
  navLabels?: string[];
  brand?: string;
  eyebrow?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const pageCount = Math.max(
    1,
    images.length,
    titles.length,
    descriptions.length,
    navLabels ? navLabels.length : 0,
  );
  const pages = Array.from({ length: pageCount });

  const rootRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const imagesKey = images.join("|");

  const state = useRef({ current: -1, animating: false, userDriven: false, layerSeq: 0 });
  const config = useRef({ pattern, images, duration, brightness, autoPlay, count: pageCount });
  const userPauseRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    config.current = { pattern, images, duration, brightness, autoPlay, count: pageCount };
  });

  const goTo = useCallback(
    (next: number) => {
      const root = rootRef.current;
      const host = layersRef.current;
      const s = state.current;
      if (!root || !host || s.animating || next === s.current) return;
      const cfg = config.current;
      const src = cfg.images[next % Math.max(1, cfg.images.length)] ?? DEFAULT_IMAGES[0];
      const prev = s.current;
      const tweens = textTweens(cfg.pattern);

      s.animating = true;
      s.current = next;
      setActive(next);

      const w = root.clientWidth || (typeof window !== "undefined" ? window.innerWidth : 1920);
      const h = root.clientHeight || (typeof window !== "undefined" ? window.innerHeight : 1080);
      const layer = createLayer(cfg.pattern, src, w, h, `${uid}-mask-${s.layerSeq++}`, cfg.brightness / 100);
      host.appendChild(layer.svg);

      const open = layer.open();
      const openLength = open.duration();
      const scale = openLength / Math.max(0.2, cfg.duration);

      const tl = gsap.timeline();
      const prevText = prev >= 0 ? textRefs.current[prev] : null;
      const nextText = textRefs.current[next];

      textRefs.current.forEach((t) => {
        if (!t) return;
        gsap.killTweensOf(t);
        if (t !== prevText) gsap.set(t, tweens.hidden);
      });

      if (cfg.pattern === "vertical-blinds") {
        if (prevText) tl.to(prevText, tweens.out, ">");
        tl.add(open, prevText ? "-=0.3" : 0);
        if (nextText) tl.to(nextText, tweens.in, "-=0.5");
      } else {
        if (prevText) tl.to(prevText, tweens.out, 0);
        tl.add(open, 0);
        if (nextText) tl.to(nextText, tweens.in, "-=0.3");
      }
      const openEnd = open.startTime() + openLength;
      tl.timeScale(scale);

      fillRefs.current.forEach((fill, i) => {
        if (!fill) return;
        gsap.killTweensOf(fill);
        if (i !== next) gsap.set(fill, { width: i < next ? "100%" : "0%" });
      });
      const fill = fillRefs.current[next];
      if (fill) {
        gsap.set(fill, { width: "0%" });
        tl.to(fill, { width: "100%", duration: openLength, ease: "none" }, open.startTime());
      }

      tl.call(
        () => {
          while (host.firstChild && host.firstChild !== layer.svg) host.removeChild(host.firstChild);
          s.animating = false;
        },
        [],
        openEnd,
      );
    },
    [uid],
  );

  const handleUserNav = useCallback(
    (action: () => void) => {
      state.current.userDriven = true;
      action();
      if (userPauseRef.current) clearTimeout(userPauseRef.current);
      userPauseRef.current = setTimeout(() => {
        state.current.userDriven = false;
      }, 7000);
    },
    [],
  );

  // Hide every headline, then play the first page in on load once its picture is ready.
  useEffect(() => {
    const tweens = textTweens(pattern);
    const texts = textRefs.current.filter(Boolean);
    texts.forEach((t) => gsap.set(t, tweens.hidden));
    const host = layersRef.current;
    if (host) host.innerHTML = "";
    const s = state.current;
    s.current = -1;
    s.animating = false;
    fillRefs.current.forEach((f) => f && gsap.set(f, { width: "0%" }));

    let cancelled = false;
    const first = new Image();
    first.src = config.current.images[0] ?? DEFAULT_IMAGES[0];
    const start = () => !cancelled && goTo(0);
    const timer = setTimeout(start, 1200);
    first
      .decode()
      .then(() => {
        clearTimeout(timer);
        start();
      })
      .catch(() => {
        clearTimeout(timer);
        start();
      });
    config.current.images.slice(1).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      gsap.killTweensOf(texts);
    };
  }, [pattern, pageCount, imagesKey, goTo]);

  // Auto-play: step through the pages until user interacts or interval fires
  useEffect(() => {
    const id = setInterval(() => {
      const s = state.current;
      const cfg = config.current;
      if (!cfg.autoPlay || s.userDriven || s.animating || s.current < 0) return;
      goTo((s.current + 1) % cfg.count);
    }, Math.max(2.5, duration + 2.2) * 1000);
    return () => clearInterval(id);
  }, [duration, goTo]);

  // Clean up user pause timer on unmount
  useEffect(() => {
    return () => {
      if (userPauseRef.current) clearTimeout(userPauseRef.current);
    };
  }, []);

  // On resize, settle on the current page fully revealed at the new size.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let timer: ReturnType<typeof setTimeout>;
    let lastW = root.clientWidth;
    let lastH = root.clientHeight;
    const ro = new ResizeObserver(() => {
      if (root.clientWidth === lastW && root.clientHeight === lastH) return;
      lastW = root.clientWidth;
      lastH = root.clientHeight;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const s = state.current;
        const host = layersRef.current;
        if (!host || s.animating || s.current < 0) return;
        const cfg = config.current;
        const w = root.clientWidth || (typeof window !== "undefined" ? window.innerWidth : 1920);
        const h = root.clientHeight || (typeof window !== "undefined" ? window.innerHeight : 1080);
        const layer = createLayer(cfg.pattern, cfg.images[s.current % Math.max(1, cfg.images.length)], w, h, `${uid}-mask-${s.layerSeq++}`, cfg.brightness / 100);
        layer.open().progress(1);
        host.innerHTML = "";
        host.appendChild(layer.svg);
      }, 250);
    });
    ro.observe(root);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [uid]);

  const scale = textScale / 100;

  return (
    <div
      ref={rootRef}
      className="relative h-full w-full select-none overflow-hidden"
      style={{ background, color: textColor, containerType: "size" }}
    >
      <div ref={layersRef} className="absolute inset-0" />

      {/* Pages Content Layer */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" style={{ color: textColor }}>
        {pages.map((_, i) => {
          const title = titles[i % Math.max(1, titles.length)] ?? "";
          const desc = descriptions[i % Math.max(1, descriptions.length)] ?? "";
          const cta = ctaText || (eyebrow ? `( ${eyebrow} )` : undefined);

          return (
            <div
              key={i}
              ref={(node) => {
                textRefs.current[i] = node;
              }}
              className="absolute inset-0 flex flex-col justify-between"
              style={{
                padding: "clamp(24px, 4.5cqw, 64px)",
                clipPath: "inset(100% 0 0 0)",
              }}
            >
              {/* Headline - positioned top-left / mid-left */}
              <div className="pt-[10cqh] sm:pt-[14cqh] max-w-[94%] sm:max-w-[70cqw] md:max-w-[55cqw] text-left">
                <h2
                  className="text-left font-normal"
                  style={{
                    fontFamily,
                    fontSize: `calc(clamp(32px, 5.5cqw, 92px) * ${scale})`,
                    letterSpacing: "-0.03em",
                    lineHeight: 0.94,
                  }}
                >
                  {renderTitleLines(title, accentFont)}
                </h2>
              </div>

              {/* Description & CTA - positioned bottom-center-left */}
              <div
                className="pb-[5cqh] sm:pb-[7cqh] ml-0 sm:ml-[22cqw] md:ml-[26cqw] max-w-[92%] sm:max-w-[45cqw] md:max-w-[34cqw] text-left"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                {desc && (
                  <p
                    className="text-left font-normal"
                    style={{
                      fontSize: `calc(clamp(12px, 1.05cqw, 15px) * ${scale})`,
                      lineHeight: 1.65,
                      opacity: 0.9,
                    }}
                  >
                    {desc}
                  </p>
                )}

                {cta && (
                  <div className="mt-3 sm:mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        handleUserNav(() => {
                          if (onCtaClick) {
                            onCtaClick(i);
                          } else {
                            goTo((i + 1) % pageCount);
                          }
                        });
                      }}
                      className="pointer-events-auto inline-block cursor-pointer font-medium tracking-wide transition-opacity hover:opacity-100"
                      style={{
                        fontSize: `calc(clamp(11px, 0.95cqw, 14px) * ${scale})`,
                        opacity: 0.85,
                      }}
                    >
                      {cta}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Bars (Bottom Navigation) */}
      {showProgress && (
        <div
          className="absolute inset-x-0 bottom-0 z-30 flex items-center"
          style={{ padding: "clamp(12px, 2.5cqw, 28px)", gap: "clamp(6px, 1cqw, 12px)" }}
        >
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => {
                handleUserNav(() => goTo(i));
              }}
              className="group relative h-[10px] flex-1 cursor-pointer overflow-hidden py-[4px] transition-all"
            >
              <span
                className="block h-[2px] w-full transition-opacity group-hover:opacity-60"
                style={{ background: "rgba(255,255,255,0.22)" }}
              >
                <span
                  ref={(node) => {
                    fillRefs.current[i] = node;
                  }}
                  className="block h-full w-0"
                  style={{ background: textColor }}
                />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

