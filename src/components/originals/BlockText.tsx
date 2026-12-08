"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export interface CopyProps {
  /** Text or block-level elements whose lines will be revealed. */
  children?: ReactNode;
  /** Start each line when this component enters the viewport. */
  animateOnScroll?: boolean;
  /** Delay before the first line begins, in seconds. */
  delay?: number;
  /** Color of the masking block. */
  blockColor?: string;
  /** Delay between lines, in seconds. */
  stagger?: number;
  /** Duration of each block pass, in seconds. */
  duration?: number;
  /** Optional Tailwind classes for the outer wrapper. */
  className?: string;
}

/** Reveals each rendered text line with an animated color block. */
export default function Copy({
  children,
  animateOnScroll = true,
  delay = 0,
  blockColor = "#666BFF",
  stagger = 0.15,
  duration = 0.75,
  className,
}: CopyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const elements = container.hasAttribute("data-copy-wrapper")
        ? Array.from(container.children)
        : [container];
      const scroller = container.closest<HTMLElement>("[data-shell-scroll]") ?? (() => {
        for (let parent = container.parentElement; parent; parent = parent.parentElement) {
          const overflowY = window.getComputedStyle(parent).overflowY;
          if (overflowY === "auto" || overflowY === "scroll") return parent;
        }
        return undefined;
      })();
      const splits: SplitText[] = [];
      const lines: HTMLElement[] = [];
      const blocks: HTMLDivElement[] = [];

      elements.forEach((element) => {
        if (!(element instanceof HTMLElement)) return;

        const split = SplitText.create(element, {
          type: "lines",
          linesClass: "block-line relative block",
        });
        splits.push(split);

        split.lines.forEach((line) => {
          const wrapper = document.createElement("div");
          wrapper.className =
            "block-reveal-line-wrapper relative block w-max max-w-full";
          line.parentNode?.insertBefore(wrapper, line);
          wrapper.appendChild(line);

          const block = document.createElement("div");
          block.className =
            "block-revealer pointer-events-none absolute left-0 top-0 z-[1] h-[101%] w-[101%] [will-change:transform]";
          block.style.backgroundColor = blockColor;
          wrapper.appendChild(block);

          lines.push(line as HTMLElement);
          blocks.push(block);
        });
      });

      gsap.set(lines, { opacity: 0 });
      gsap.set(blocks, { scaleX: 0, transformOrigin: "left center" });

      blocks.forEach((block, index) => {
        const timeline = gsap.timeline({
          delay: delay + index * stagger,
          paused: animateOnScroll,
        });

        timeline
          .to(block, { scaleX: 1, duration, ease: "power4.inOut" })
          .set(lines[index], { opacity: 1 })
          .set(block, { transformOrigin: "right center" })
          .to(block, { scaleX: 0, duration, ease: "power4.inOut" });

        if (animateOnScroll) {
          ScrollTrigger.create({
            trigger: container,
            scroller,
            start: "top 90%",
            once: true,
            onEnter: () => timeline.play(),
          });
        }
      });

      return () => {
        // Unwrap the lines before SplitText restores the original element contents.
        container.querySelectorAll(".block-reveal-line-wrapper").forEach((wrapper) => {
          const parent = wrapper.parentNode;
          if (!parent) return;
          while (wrapper.firstChild) {
            const child = wrapper.firstChild;
            if (child instanceof HTMLElement && child.classList.contains("block-revealer")) {
              child.remove();
            } else {
              parent.insertBefore(child, wrapper);
            }
          }
          wrapper.remove();
        });
        splits.forEach((split) => split.revert());
      };
    },
    {
      scope: containerRef,
      dependencies: [animateOnScroll, delay, blockColor, stagger, duration],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} data-copy-wrapper="true" className={className}>
      {children ?? (
        <div className="flex min-h-[100svh] w-full flex-col justify-center gap-6 bg-bg px-8 py-12 text-chalk sm:px-16">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">Block text reveal</p>
          <h1 className="max-w-5xl text-4xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Ideas arrive one line at a time.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-pearl sm:text-lg">
          Each line is revealed by a moving color block as the text enters the view. This is cinematography in its raw form
          with practical lamps, soft
          falloff and the presence of grain that 
          fills each corner of the 
          frame. Every room functions as a set and
          every posture becoms a composition. Light moves across furniture 
          and scenes 
          with a natural sense of depth. 
          Catlofes and the presence of grain that 
          fills each corner of the 
          </p>
        </div>
      )}
    </div>
  );
}
