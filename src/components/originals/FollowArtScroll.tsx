"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type FollowArtSection = {
  title?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  imageSide?: "left" | "right";
  background?: string;
  textColor?: string;
};

export type FollowArtScrollProps = {
  sections?: FollowArtSection[];
  className?: string;
};

const defaultSections: FollowArtSection[] = [
  {
    title: "Entry Point",
    body: "This space introduces an initial idea without defining its outcome. Forms exist in a state of balance, shaped by intention rather than urgency. Nothing here demands resolution yet, allowing interpretation, contrast, and continuity to emerge naturally over time.",
    background: "#f4793a",
  },
  {
    title: "Gesture",
    body: "Form and expression intersect without explanation. The subject exists between motion and stillness, marked by attitude rather than intent. What matters here is presence, silhouette, and the subtle tension created through contrast and placement.",
    image: "/projects-scroll/img13.jpg",
    imageAlt: "Editorial portrait",
    imageSide: "left",
    background: "#9c9c9c",
  },
  {
    title: "Variation",
    body: "This section explores difference through placement and proportion. Repetition gives way to subtle change, where form, spacing, and color work together to maintain cohesion without uniformity.",
    image: "/projects-scroll/img14.jpg",
    imageAlt: "Editorial portrait",
    imageSide: "right",
    background: "#8498ac",
  },
];

/** Scroll driven, overlapping editorial sections. Requires GSAP ScrollTrigger. */
export function FollowArtScroll({
  sections = defaultSections,
  className = "",
}: FollowArtScrollProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const panels = Array.from(
        root.current?.querySelectorAll<HTMLElement>("[data-follow-art-panel]") ?? [],
      );
      const scroller = root.current?.closest<HTMLElement>("[data-shell-scroll]") ?? undefined;

      panels.forEach((panel, index) => {
        const content = panel.querySelector<HTMLElement>("[data-follow-art-content]");
        if (!content) return;

        gsap.fromTo(
          content,
          { rotation: 30 },
          {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              scroller,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          },
        );

        if (index < panels.length - 1) {
          ScrollTrigger.create({
            trigger: panel,
            scroller,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
          });
        }
      });
    },
    { scope: root, dependencies: [sections] },
  );

  return (
    <main ref={root} className={`w-full ${className}`}>
      {sections.map((section, index) => {
        const image = section.image ? (
          <div className="flex flex-1 items-center justify-center">
            <img
              src={section.image}
              alt={section.imageAlt ?? ""}
              className="aspect-[4/5] w-[35%] object-cover"
            />
          </div>
        ) : null;
        const copy = (
          <div className="flex flex-1 flex-col justify-between">
            {section.title && (
              <h2 className="font-sans text-[clamp(3rem,10vw,15rem)] font-medium uppercase leading-none tracking-tight">
                {section.title}
              </h2>
            )}
            {section.body && (
              <p className="font-sans text-xl leading-tight tracking-tight sm:text-2xl lg:text-[1.75rem]">
                {section.body}
              </p>
            )}
          </div>
        );

        return (
          <section
            key={`${section.title ?? "panel"}-${index}`}
            data-follow-art-panel
            className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden"
          >
            <div
              data-follow-art-content
              style={{
                backgroundColor: section.background ?? "#f4793a",
                color: section.textColor ?? "#000",
                transform: "rotate(30deg)",
                transformOrigin: "bottom left",
              }}
              className="relative flex h-full w-full flex-col gap-6 p-6 will-change-transform md:flex-row md:p-8"
            >
              {image && section.imageSide !== "right" && image}
              {copy}
              {image && section.imageSide === "right" && image}
            </div>
          </section>
        );
      })}
    </main>
  );
}

export default FollowArtScroll;
