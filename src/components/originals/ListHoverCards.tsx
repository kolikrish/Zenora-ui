/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export interface HoverCardItem {
  label: string;
  altLabel?: string;
  images?: string[];
}

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600&auto=format&fit=crop&q=80",
];

const DEFAULT_ITEMS: HoverCardItem[] = [
  {
    label: "Vibrant Spectrum",
    altLabel: "Color In Motion",
    images: [DEFAULT_IMAGES[0], DEFAULT_IMAGES[1], DEFAULT_IMAGES[2], DEFAULT_IMAGES[3]],
  },
  {
    label: "Prismatic Dreams",
    altLabel: "Luminescent Art",
    images: [DEFAULT_IMAGES[4], DEFAULT_IMAGES[5], DEFAULT_IMAGES[6], DEFAULT_IMAGES[7]],
  },
  {
    label: "Chromatic Harmony",
    altLabel: "Symphony Of Light",
    images: [DEFAULT_IMAGES[8], DEFAULT_IMAGES[9], DEFAULT_IMAGES[10], DEFAULT_IMAGES[11]],
  },
  {
    label: "Neon Euphoria",
    altLabel: "Electric Aesthetic",
    images: [DEFAULT_IMAGES[2], DEFAULT_IMAGES[6], DEFAULT_IMAGES[1], DEFAULT_IMAGES[8]],
  },
  {
    label: "Kaleidoscope Muse",
    altLabel: "Infinite Radiance",
    images: [DEFAULT_IMAGES[3], DEFAULT_IMAGES[7], DEFAULT_IMAGES[11], DEFAULT_IMAGES[5]],
  },
  {
    label: "Velvet Mirage",
    altLabel: "Pure Expression",
    images: [DEFAULT_IMAGES[9], DEFAULT_IMAGES[0], DEFAULT_IMAGES[4], DEFAULT_IMAGES[10]],
  },
];

const CARD_LAYOUTS = [
  { top: "11%", left: "9%", rotation: -9 },
  { top: "9%", right: "9%", rotation: 8 },
  { bottom: "11%", left: "11%", rotation: 6 },
  { bottom: "13%", right: "10%", rotation: -8 },
];

export interface ListHoverCardsProps {
  items?: (string | HoverCardItem)[];
  bgColor?: string;
  textColor?: string;
  growth?: number;
  fontFamily?: string;
  textScale?: number;
  speed?: number;
  autoPlay?: boolean;
  className?: string;
}

export function ListHoverCards({
  items: userItems,
  bgColor = "transparent",
  textColor = "#ffffff",
  growth = 50,
  fontFamily = "'Host Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  textScale = 100,
  speed = 100,
  autoPlay = false,
  className = "",
}: ListHoverCardsProps) {
  const scale = textScale / 100;
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const defaultRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const altRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLImageElement | null)[]>([]);
  const baseHeight = useRef(0);
  const activeIdxRef = useRef<number | null>(null);
  const interactedRef = useRef(false);
  const rate = Math.max(0.2, speed / 100);

  const parsedItems = useMemo<HoverCardItem[]>(() => {
    const rawList = userItems && userItems.length > 0 ? userItems : DEFAULT_ITEMS;
    return rawList.map((item, idx) => {
      if (typeof item === "string") {
        return {
          label: item,
          altLabel: item,
          images: [0, 1, 2, 3].map(
            (c) => DEFAULT_IMAGES[(idx * 4 + c) % DEFAULT_IMAGES.length]
          ),
        };
      }
      return {
        label: item.label,
        altLabel: item.altLabel || item.label,
        images:
          item.images && item.images.length >= 4
            ? item.images
            : [0, 1, 2, 3].map(
                (c) =>
                  item.images?.[c] ||
                  DEFAULT_IMAGES[(idx * 4 + c) % DEFAULT_IMAGES.length]
              ),
      };
    });
  }, [userItems]);

  // Preload and decode images for zero-lag display
  useEffect(() => {
    parsedItems.forEach((item) => {
      item.images?.forEach((src) => {
        if (typeof window !== "undefined") {
          const img = new Image();
          img.src = src;
          if ("decode" in img) {
            img.decode().catch(() => {});
          }
        }
      });
    });
  }, [parsedItems]);

  useEffect(() => {
    const calculateHeight = () => {
      const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
      if (items.length === 0) return;
      items.forEach((el) => {
        el.style.height = "auto";
      });
      const maxMeasured = Math.max(
        ...items.map((el) => el.getBoundingClientRect().height)
      );
      baseHeight.current = Math.max(48, Math.round(maxMeasured + 10));
      gsap.set(items, { height: baseHeight.current });
    };

    const ctx = gsap.context(() => {
      calculateHeight();

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(calculateHeight);
      }

      window.addEventListener("resize", calculateHeight);

      const cards = cardRefs.current.filter(Boolean) as HTMLImageElement[];
      cards.forEach((card, i) => {
        const layout = CARD_LAYOUTS[i % CARD_LAYOUTS.length];
        card.dataset.rotation = String(layout.rotation);
        const initialSrc = parsedItems[0]?.images?.[i] || DEFAULT_IMAGES[i % DEFAULT_IMAGES.length];
        if (card.src !== initialSrc && !card.src.endsWith(initialSrc)) {
          card.src = initialSrc;
        }
        gsap.set(card, { rotation: layout.rotation, scale: 0, opacity: 1 });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", calculateHeight);
    };
  }, [parsedItems]);

  useEffect(() => {
    if (!autoPlay) return;
    let idx = 0;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    function cycle() {
      if (cancelled || interactedRef.current) return;
      handleListEnter();
      handleItemEnter(idx);
      timers.push(
        setTimeout(() => {
          if (cancelled || interactedRef.current) return;
          handleItemLeave(idx);
          handleListLeave();
          idx = (idx + 1) % parsedItems.length;
          timers.push(setTimeout(cycle, 500));
        }, 1600)
      );
    }
    const start = setTimeout(cycle, 500);

    return () => {
      cancelled = true;
      clearTimeout(start);
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, parsedItems]);

  // High-performance GPU-composited label animation
  function animateLabel(
    el: HTMLSpanElement | null,
    opts: { opacity: number; scaleX: number; scaleY: number }
  ) {
    if (!el) return;
    gsap.to(el, {
      opacity: opts.opacity,
      scaleX: opts.scaleX,
      scaleY: opts.scaleY,
      duration: 0.22 / rate,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  function positionCards(itemEl: HTMLDivElement, itemIndex: number) {
    const list = listRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLImageElement[];
    if (!list) return;
    const listRect = list.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    const followY =
      (itemRect.top + itemRect.height / 2 - listRect.top - listRect.height / 2) * 0.65;
    const currentItem = parsedItems[itemIndex];

    cards.forEach((card, i) => {
      const targetSrc =
        currentItem?.images?.[i] ||
        DEFAULT_IMAGES[(itemIndex * 4 + i) % DEFAULT_IMAGES.length];

      card.style.display = "block";
      if (!card.src.endsWith(targetSrc)) {
        card.src = targetSrc;
      }

      const baseRotation = Number(card.dataset.rotation ?? 0);
      const yMultiplier = i < 2 ? 0.85 : 1.15;
      gsap.to(card, {
        x: gsap.utils.random(-50, 50),
        y: followY * yMultiplier + gsap.utils.random(-25, 25),
        rotation: baseRotation + gsap.utils.random(-12, 12),
        duration: 0.75 / rate,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }

  function handleListEnter() {
    const cards = cardRefs.current.filter(Boolean) as HTMLImageElement[];
    gsap.to(cards, {
      scale: 1,
      opacity: 1,
      duration: 0.6 / rate,
      ease: "back.out(1.4)",
      overwrite: "auto",
    });
  }

  function handleListLeave() {
    const cards = cardRefs.current.filter(Boolean) as HTMLImageElement[];
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    gsap.to(cards, {
      scale: 0,
      duration: 0.35 / rate,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to(items, {
      height: baseHeight.current,
      duration: 0.3 / rate,
      ease: "power3.out",
      overwrite: "auto",
    });

    if (activeIdxRef.current !== null) {
      handleItemLeave(activeIdxRef.current);
      activeIdxRef.current = null;
    }
  }

  function handleItemEnter(index: number) {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    const itemEl = itemRefs.current[index];
    if (!itemEl) return;

    if (activeIdxRef.current !== null && activeIdxRef.current !== index) {
      handleItemLeave(activeIdxRef.current);
    }
    activeIdxRef.current = index;

    animateLabel(defaultRefs.current[index], {
      opacity: 0,
      scaleX: 0.8,
      scaleY: 1.2,
    });
    animateLabel(altRefs.current[index], {
      opacity: 1,
      scaleX: 1,
      scaleY: 1,
    });
    positionCards(itemEl, index);

    const growthPx = (growth / 100) * baseHeight.current * 0.5;
    const weights = items.map((_, i) => (i === index ? 0 : 1 / Math.abs(i - index)));
    const totalWeight = weights.reduce((s, w) => s + w, 0);

    items.forEach((el, i) => {
      const targetHeight =
        i === index
          ? baseHeight.current + growthPx
          : Math.round(
              baseHeight.current - (growthPx * weights[i]) / (totalWeight || 1)
            );
      gsap.to(el, {
        height: targetHeight,
        duration: 0.4 / rate,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }

  function handleItemLeave(index: number) {
    animateLabel(defaultRefs.current[index], {
      opacity: 1,
      scaleX: 1,
      scaleY: 1,
    });
    animateLabel(altRefs.current[index], {
      opacity: 0,
      scaleX: 0.8,
      scaleY: 1.2,
    });
  }

  return (
    <div
      ref={containerRef}
      className={cn("lhc-wrapper relative w-full h-full min-h-[450px] overflow-hidden flex items-center justify-center px-6 box-border", className)}
      style={{
        fontFamily,
        backgroundColor: bgColor,
      }}
    >
      {/* Floating Cards Background Layer */}
      <div
        className="lhc-cards-layer absolute inset-0 pointer-events-none overflow-hidden z-[1]"
      >
        {CARD_LAYOUTS.map((layout, i) => (
          <img
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            src={parsedItems[0]?.images?.[i] || DEFAULT_IMAGES[i % DEFAULT_IMAGES.length]}
            alt=""
            draggable={false}
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = "none";
            }}
            style={{
              position: "absolute",
              width: "clamp(130px, 15vw, 220px)",
              aspectRatio: "2 / 3",
              objectFit: "cover",
              borderRadius: "0.75rem",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 25px 45px -10px rgba(0, 0, 0, 0.75)",
              willChange: "transform",
              transform: "translate3d(0, 0, 0)",
              backfaceVisibility: "hidden",
              backgroundColor: "#18181b",
              top: layout.top,
              bottom: layout.bottom,
              left: layout.left,
              right: layout.right,
            }}
          />
        ))}
      </div>

      {/* Main Interactive Items List */}
      <div
        ref={listRef}
        onMouseEnter={() => {
          interactedRef.current = true;
          handleListEnter();
        }}
        onMouseLeave={handleListLeave}
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          maxWidth: "34rem",
        }}
      >
        {parsedItems.map((item, i) => (
          <div
            key={item.label + i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            onMouseEnter={() => handleItemEnter(i)}
            onMouseLeave={() => handleItemLeave(i)}
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              willChange: "height",
              transform: "translate3d(0, 0, 0)",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <span
              style={{
                position: "relative",
                display: "grid",
                placeItems: "center",
                width: "100%",
              }}
            >
              {/* Default Bold Heading */}
              <span
                ref={(el) => {
                  defaultRefs.current[i] = el;
                }}
                style={{
                  gridArea: "1 / 1",
                  display: "inline-block",
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "-0.025em",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  willChange: "transform, opacity",
                  transform: "translate3d(0, 0, 0)",
                  color: textColor,
                  fontSize: `clamp(calc(1.1rem * ${scale}), calc(3.2vw * ${scale}), calc(2.4rem * ${scale}))`,
                }}
              >
                {item.label}
              </span>

              {/* Alt Italic Serif Heading */}
              <span
                ref={(el) => {
                  altRefs.current[i] = el;
                }}
                style={{
                  gridArea: "1 / 1",
                  display: "inline-block",
                  fontStyle: "italic",
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  opacity: 0,
                  transform: "translate3d(0, 15%, 0)",
                  willChange: "transform, opacity",
                  color: textColor,
                  fontSize: `clamp(calc(1.2rem * ${scale}), calc(3.6vw * ${scale}), calc(2.6rem * ${scale}))`,
                }}
              >
                {item.altLabel || item.label}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const ListHoverCard = ListHoverCards;
export type ListHoverCardProps = ListHoverCardsProps;
export default ListHoverCards;