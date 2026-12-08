"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";

export type BlockRevealTransitionProps = {
  children?: ReactNode;
  /** Size of each square in CSS pixels. Defaults to 60. */
  blockSize?: number;
  /** Overlay color. Defaults to the library background. */
  color?: string;
  /** Total randomized stagger time in seconds. Defaults to 0.5. */
  stagger?: number;
  /** Duration of each block's fade in seconds. Defaults to 0.05. */
  blockDuration?: number;
  /** Delay before blocks clear on mount in seconds. Defaults to 0.3. */
  initialDelay?: number;
  className?: string;
  /** Constrain the reveal overlay to its catalog or detail preview frame. */
  preview?: boolean;
  /** Runs after the enter animation has completed. */
  onEntered?: () => void;
};

/**
 * Full-viewport block reveal overlay. Call `ref.current?.play(onCovered)`;
 * `onCovered` runs while the overlay hides the page, so a route/content change
 * can happen there. The overlay clears itself after mount for the initial reveal.
 */
export type BlockRevealTransitionHandle = { play: (onCovered?: () => void) => Promise<void> };

const demoImages = [
  "/projects-scroll/img15.jpg",
  "/projects-scroll/img13.jpg",
  "/projects-scroll/img14.jpg",
];

const BlockRevealTransition = forwardRef<BlockRevealTransitionHandle, BlockRevealTransitionProps>(function BlockRevealTransition({
  children,
  blockSize = 60,
  color = "#09090b",
  stagger = 0.5,
  blockDuration = 0.05,
  initialDelay = 0.3,
  className,
  preview = false,
  onEntered,
}: BlockRevealTransitionProps, ref) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);
  const navigatingRef = useRef(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const isDemo = children == null;

  const rebuild = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay || typeof window === "undefined") return;

    const width = preview ? overlay.clientWidth : window.innerWidth;
    const height = preview ? overlay.clientHeight : window.innerHeight;
    const cols = Math.ceil(width / blockSize);
    const rows = Math.ceil(height / blockSize);
    const fragment = document.createDocumentFragment();
    const blocks: HTMLDivElement[] = [];

    for (let i = 0; i < rows * cols; i += 1) {
      const block = document.createElement("div");
      block.setAttribute("aria-hidden", "true");
      block.style.cssText = `width:${blockSize}px;height:${blockSize}px;background:${color}`;
      fragment.appendChild(block);
      blocks.push(block);
    }

    overlay.replaceChildren(fragment);
    blocksRef.current = blocks;
    gsap.set(blocks, { opacity: 0 });
  }, [blockSize, color, preview]);

  const reveal = useCallback((visible: boolean, delay = 0) => new Promise<void>((resolve) => {
    const blocks = blocksRef.current;
    if (!blocks.length) { resolve(); return; }

    gsap.killTweensOf(blocks);
    if (visible) gsap.set(blocks, { opacity: 0 });
    gsap.to(blocks, {
      opacity: visible ? 1 : 0,
      duration: blockDuration,
      delay,
      ease: "power2.inOut",
      stagger: { amount: stagger, from: "random" },
      onComplete: () => {
        if (!visible) onEntered?.();
        resolve();
      },
    });
  }), [blockDuration, onEntered, stagger]);

  useEffect(() => {
    rebuild();
    gsap.set(blocksRef.current, { opacity: 1 });
    const onResize = () => rebuild();
    window.addEventListener("resize", onResize);
    const resizeObserver = preview && overlayRef.current?.parentElement
      ? new ResizeObserver(onResize)
      : undefined;
    if (resizeObserver && overlayRef.current?.parentElement) resizeObserver.observe(overlayRef.current.parentElement);
    void reveal(false, initialDelay);
    return () => {
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      gsap.killTweensOf(blocksRef.current);
    };
  }, [initialDelay, preview, rebuild, reveal]);

  const play = useCallback(async (onCovered?: () => void) => {
    await reveal(true);
    onCovered?.();
    await reveal(false, initialDelay);
  }, [initialDelay, reveal]);

  useImperativeHandle(ref, () => ({ play }), [play]);

  const navigate = useCallback(async (direction: -1 | 1) => {
    if (!isDemo || navigatingRef.current) return;
    navigatingRef.current = true;
    try {
      await play(() => {
        setDemoIndex((index) => (index + direction + demoImages.length) % demoImages.length);
      });
    } finally {
      navigatingRef.current = false;
    }
  }, [isDemo, play]);

  const demo = (
    <div className={`${preview ? "h-full min-h-0" : "h-[100svh] min-h-[320px]"} relative w-full overflow-hidden bg-bg`}>
      <img
        key={demoIndex}
        src={demoImages[demoIndex]}
        alt={`Transition image ${demoIndex + 1} of ${demoImages.length}`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className={`absolute left-6 top-1/2 z-10 -translate-y-1/2 text-left sm:left-12 ${preview ? "max-w-[55%]" : "max-w-xl"}`}>
        <h1 className={`${preview ? "text-5xl" : "text-5xl sm:text-7xl"} font-semibold tracking-tight text-chalk`}>
          Reveal the next scene
        </h1>
        <p className={`${preview ? "mt-2 text-lg" : "mt-4 text-base sm:text-lg"} max-w-lg text-pearl`}>
          Move through a sequence of images, revealed one frame at a time by a field of shifting blocks.
        </p>
      </div>
      <button
        type="button"
        aria-label="Previous image"
        onClick={() => { void navigate(-1); }}
        className="absolute left-4 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-2xl text-chalk backdrop-blur-sm transition-colors hover:border-primary/70 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span aria-hidden="true">←</span>
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => { void navigate(1); }}
        className="absolute right-4 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-2xl text-chalk backdrop-blur-sm transition-colors hover:border-primary/70 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span aria-hidden="true">→</span>
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden="true">
        {demoImages.map((_, index) => (
          <span key={index} className={`size-1.5 rounded-full ${index === demoIndex ? "bg-chalk" : "bg-chalk/40"}`} />
        ))}
      </div>
    </div>
  );

  return (
    <div
      className={className}
      style={{
        position: "relative",
        height: preview ? "100%" : undefined,
        minHeight: preview ? 0 : "100%",
        overflow: preview ? "hidden" : undefined,
        isolation: "isolate",
      }}
    >
      <div className={preview ? "h-full w-full" : "w-full"}>{children ?? demo}</div>
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{
          position: preview ? "absolute" : "fixed", inset: 0, zIndex: preview ? 50 : 9999, display: "grid",
          gridTemplateColumns: `repeat(auto-fill, ${blockSize}px)`,
          gridAutoRows: `${blockSize}px`, placeContent: "center",
          overflow: "hidden", pointerEvents: "none",
        }}
      />
    </div>
  );
});

export default BlockRevealTransition;
