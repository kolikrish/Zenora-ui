import { useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type StickyCardItem = {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt?: string;
  /** Tailwind background class, e.g. "bg-violet-800". */
  colorClass?: string;
};

export type StickyCardsProps = {
  cards?: StickyCardItem[];
  className?: string;
  /** Scroll distance as a multiple of viewport height. */
  scrollLength?: number;
  cardYOffset?: number;
  cardScaleStep?: number;
  /** Render a single static card inside catalog thumbnails. */
  preview?: boolean;
};

const defaultCards: StickyCardItem[] = [
  {
    eyebrow: "Wired Thought",
    title: "Synthetic Memory",
    image: "/sticky-cards/card-img-3.jpg",
    colorClass: "bg-[#ff3d33]",
  },
  {
    eyebrow: "Quiet Control",
    title: "Horizon Mapping",
    image: "/sticky-cards/card-img-1.jpg",
    colorClass: "bg-[#3d2fa9]",
  },
  {
    eyebrow: "Fluid Structure",
    title: "Material Pulse",
    image: "/sticky-cards/card-img-2.jpg",
    colorClass: "bg-[#ff7722]",
  },
  {
    eyebrow: "Silent Repetition",
    title: "Adaptive Ritual",
    image: "/sticky-cards/card-img-4.jpg",
    colorClass: "bg-[#6ff788]",
  },
];

/** Scroll-pinned, stacked cards. GSAP ScrollTrigger is the only runtime dependency. */
export function StickyCards({
  cards = defaultCards,
  className = "",
  scrollLength = 8,
  cardYOffset = 5,
  cardScaleStep = 0.075,
  preview = false,
}: StickyCardsProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (preview) return;
      const elements = gsap.utils.toArray<HTMLElement>("[data-sticky-card]", root.current);
      if (!elements.length) return;

      const segmentSize = 1 / elements.length;

      elements.forEach((card, index) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50 + index * cardYOffset,
          scale: 1 - index * cardScaleStep,
        });
      });

      const scrollContainer = root.current?.closest<HTMLElement>("[data-shell-scroll]");
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        scroller: scrollContainer ?? undefined,
        start: "top top",
        end: () => `+=${(scrollContainer?.clientHeight || window.innerHeight) * scrollLength}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          const activeIndex = Math.min(Math.floor(progress / segmentSize), elements.length - 1);
          const segmentProgress = (progress - activeIndex * segmentSize) / segmentSize;

          elements.forEach((card, index) => {
            if (index < activeIndex) {
              gsap.set(card, { yPercent: -250, rotationX: 35 });
            } else if (index === activeIndex) {
              gsap.set(card, {
                yPercent: gsap.utils.interpolate(-50, -200, segmentProgress),
                rotationX: gsap.utils.interpolate(0, 35, segmentProgress),
                scale: 1,
              });
            } else {
              const behindIndex = index - activeIndex;
              const offset = (behindIndex - segmentProgress) * cardYOffset;
              const scale = 1 - (behindIndex - segmentProgress) * cardScaleStep;
              gsap.set(card, { yPercent: -50 + offset, rotationX: 0, scale });
            }
          });
        },
      });

      return () => trigger.kill();
    },
    { scope: root, dependencies: [cards, scrollLength, cardYOffset, cardScaleStep, preview], revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      aria-label="Featured stories"
      className={`${preview ? "relative h-full w-full" : "relative h-[100svh] w-full [perspective:850px]"} overflow-hidden bg-[#e3e3db] ${className}`}
    >
      {(preview ? cards.slice(0, 1) : cards).map((card, index) => (
        <article
          key={`${card.title}-${index}`}
          data-sticky-card
          className={`${preview ? "relative flex h-full w-full items-center gap-3 rounded-xl p-4" : "absolute left-1/2 top-1/2 z-[var(--card-z)] flex h-[60%] w-[65%] items-center gap-4 rounded-2xl p-10 [transform-origin:center_bottom] [will-change:transform] max-[1000px]:h-[75%] max-[1000px]:w-[calc(100%-2rem)] max-[1000px]:flex-col"} text-white ${card.colorClass ?? "bg-violet-800"}`}
          style={{ "--card-z": cards.length - index } as CSSProperties}
        >
          <div className="flex h-full min-w-0 flex-1 flex-col justify-between p-2 max-[1000px]:w-full">
            <p className={`font-mono uppercase ${preview ? "text-[9px]" : "text-sm"}`}>{card.eyebrow}</p>
            <h2 className={`font-sans font-extrabold uppercase leading-none ${preview ? "text-xl" : "text-4xl sm:text-5xl"}`}>
              {card.title}
            </h2>
          </div>
          <div className={`h-full min-w-0 flex-1 overflow-hidden rounded-xl ${preview ? "" : "max-[1000px]:w-full"}`}>
            <img
              src={card.image}
              alt={card.imageAlt ?? ""}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        </article>
      ))}
    </section>
  );
}

export default StickyCards;
