"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { ComponentEntry } from "@/lib/types";
import { ORIGINAL_COMPONENTS, ORIGINAL_LOADERS } from "@/components/originals";

/** Width full-page originals are laid out at before being scaled into a card. */
const STAGE_WIDTH = 1280;

const STILL_PREVIEWS: Record<string, string> = {};

type ObserverPool = {
  observer: IntersectionObserver;
  handlers: Map<Element, (entry: IntersectionObserverEntry) => void>;
};

const observerPools = new WeakMap<object, Map<string, ObserverPool>>();

/** Reuse observers for previews that share the same scroll container. */
function observeElement(
  target: Element,
  root: Element | null,
  rootMargin: string,
  handler: (entry: IntersectionObserverEntry) => void,
) {
  const rootKey = root ?? document;
  let byMargin = observerPools.get(rootKey);
  if (!byMargin) {
    byMargin = new Map();
    observerPools.set(rootKey, byMargin);
  }

  let pool = byMargin.get(rootMargin);
  if (!pool) {
    const handlers = new Map<Element, (entry: IntersectionObserverEntry) => void>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) handlers.get(entry.target)?.(entry);
      },
      { root, rootMargin },
    );
    pool = { observer, handlers };
    byMargin.set(rootMargin, pool);
  }

  pool.handlers.set(target, handler);
  pool.observer.observe(target);
  return () => {
    pool?.observer.unobserve(target);
    pool?.handlers.delete(target);
  };
}

function findScrollContainer(el: HTMLElement): Element | null {
  const shell = el.closest("[data-shell-scroll]");
  if (shell) return shell;
  for (let p = el.parentElement; p; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
  }
  return null;
}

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

    const root = findScrollContainer(el);

    // Start loading only shortly before a card enters the viewport.
    let stopPreload: () => void = () => {};
    stopPreload = observeElement(el, root, "180px 0px 180px 0px", (item) => {
      if (!item.isIntersecting) return;
      if (!STILL_PREVIEWS[entry.slug]) ORIGINAL_LOADERS[entry.slug]?.().catch(() => {});
      stopPreload();
    });

    // Mount previews only while they are on screen, keeping heavy canvases and
    // animation loops out of the page while the user scrolls elsewhere.
    const stopView = observeElement(el, root, "0px", (item) => {
      setVisible(item.isIntersecting);
    });

    return () => {
      stopPreload();
      stopView();
    };
  }, [entry.slug]);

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
  const previewOverrides =
    entry.slug === "scroll-animation"
      ? { pin: false }
      : entry.slug === "scroll-image-gallery"
        ? { preview: true }
        : entry.slug === "projects-scroll"
          ? { preview: true, rows: 2, projectsPerRow: 4 }
          : entry.slug === "sticky-cards"
            ? { preview: true }
            : entry.slug === "spotlight"
              ? { preview: true }
              : entry.slug === "block-reveal-transition"
                ? { preview: true }
                : entry.slug === "leonardo-ai"
                  ? { preview: true }
                  : entry.slug === "circular-states"
                    ? { preview: true }
                    : {};

  const node = Comp && visible && (
    <Suspense fallback={null}>
      <div className={`${interactive ? "" : "pointer-events-none "}h-full w-full`}>
        <Comp {...entry.defaults} autoPlay={!still} {...previewOverrides} />
      </div>
    </Suspense>
  );

  // Smooth GPU-composited hardware scale instead of non-standard CSS zoom
  const scale = cardSize && cardSize.w > 0 ? cardSize.w / STAGE_WIDTH : null;

  return (
    <div
      ref={wrapRef}
      className={`relative bg-[#171717] overflow-hidden ${className ?? ""}`}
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
