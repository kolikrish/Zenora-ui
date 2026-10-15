"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { ComponentEntry } from "@/lib/types";
import { ORIGINAL_COMPONENTS, ORIGINAL_LOADERS } from "@/components/originals";

/** Width full-page originals are laid out at before being scaled into a card. */
const STAGE_WIDTH = 1280;

const MOUNT_MARGIN = 400;
const UNMOUNT_MARGIN = 800;

const STILL_PREVIEWS: Record<string, string> = {};

function scrollParent(el: HTMLElement): Element | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

const PRELOAD_MARGIN = 1200;

export default function MediaPreview({
  entry,
  className,
  still = false,
  interactive = false,
}: {
  entry: ComponentEntry;
  className?: string;
  still?: boolean;
  /** Let the pointer reach the live component so it can be used in the card. */
  interactive?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [cardSize, setCardSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 0;
    const vw = window.innerWidth || 0;
    const m = MOUNT_MARGIN;
    setVisible(rect.bottom > -m && rect.top < vh + m && rect.right > -m && rect.left < vw + m);

    const root = scrollParent(el);
    const mountIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setVisible(true);
      },
      { root, rootMargin: `${MOUNT_MARGIN}px` }
    );
    const unmountIo = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) setVisible(false);
      },
      { root, rootMargin: `${UNMOUNT_MARGIN}px` }
    );
    const preloadIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (!STILL_PREVIEWS[entry.slug]) ORIGINAL_LOADERS[entry.slug]?.().catch(() => {});
          preloadIo.disconnect();
        }
      },
      { root, rootMargin: `${PRELOAD_MARGIN}px` }
    );
    mountIo.observe(el);
    unmountIo.observe(el);
    preloadIo.observe(el);
    return () => {
      mountIo.disconnect();
      unmountIo.disconnect();
      preloadIo.disconnect();
    };
  }, [entry.slug, entry.category]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        setCardSize((prev) => {
          if (prev && prev.w === w && prev.h === h) return prev;
          return { w, h };
        });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stillSrc = STILL_PREVIEWS[entry.slug];
  const Comp = stillSrc ? undefined : ORIGINAL_COMPONENTS[entry.slug];

  const node = Comp && visible && (
    <Suspense fallback={null}>
      <div className={`${interactive ? "" : "pointer-events-none "}h-full w-full`}>
        <Comp {...entry.defaults} autoPlay={!still} />
      </div>
    </Suspense>
  );

  // Smooth GPU-composited hardware scale instead of non-standard CSS zoom
  const scale = cardSize && cardSize.w > 0 ? cardSize.w / STAGE_WIDTH : null;

  return (
    <div
      ref={wrapRef}
      className={`relative bg-black overflow-hidden ${className ?? ""}`}
    >
      {scale && (
        <div
          className="absolute left-0 top-0"
          style={{
            width: STAGE_WIDTH,
            height: cardSize ? cardSize.h / scale : 800,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
            willChange: "transform",
          }}
        >
          {node}
        </div>
      )}
    </div>
  );
}
