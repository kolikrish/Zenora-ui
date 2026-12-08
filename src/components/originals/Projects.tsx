"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export type ProjectItem = {
  name: string;
  year: string | number;
  img: string;
  alt?: string;
};

export type ProjectsProps = {
  /** Items repeat to fill the configured number of rows. */
  projects?: ProjectItem[];
  rows?: number;
  projectsPerRow?: number;
  /** Render a compact static card inside the catalog. */
  preview?: boolean;
  className?: string;
};

const styles = `
.scroll-projects { position: relative; width: 100%; padding: .5rem 0; display: flex; flex-direction: column; align-items: center; gap: .5rem; overflow: hidden; }
.scroll-projects__row { width: 125%; display: flex; gap: 1rem; }
.scroll-projects__card { flex: 1; min-width: 0; height: 100%; aspect-ratio: 7 / 5; display: flex; flex-direction: column; overflow: hidden; }
.scroll-projects__image { flex: 1; min-height: 0; overflow: hidden; }
.scroll-projects__image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.scroll-projects__info { display: flex; justify-content: space-between; gap: .5rem; padding: .25rem 0; text-transform: uppercase; font-size: .75rem; font-weight: 500; letter-spacing: -.02rem; line-height: 1; }
@media (max-width: 999px) { .scroll-projects__row { width: 250%; } }
.scroll-projects--preview { height: 100%; justify-content: center; gap: .5rem; padding: .5rem; }
.scroll-projects--preview .scroll-projects__row { width: 100%; height: auto !important; }
.scroll-projects--preview .scroll-projects__card { height: auto; aspect-ratio: 7 / 5; }
`;

const sampleProjects: ProjectItem[] = [
  { name: "Fieldnotes", year: 2020, img: "/projects-scroll/img1.jpg" },
  { name: "Redline", year: 2021, img: "/projects-scroll/img2.jpg" },
  { name: "Gallery walk", year: 2019, img: "/projects-scroll/img3.jpg" },
  { name: "Side Profile", year: 2022, img: "/projects-scroll/img4.jpg" },
  { name: "Open Mic", year: 2023, img: "/projects-scroll/img5.jpg" },
  { name: "Backboard", year: 2024, img: "/projects-scroll/img6.jpg" },
  { name: "Afterglow", year: 2021, img: "/projects-scroll/img7.jpg" },
  { name: "Hill House", year: 2020, img: "/projects-scroll/img8.jpg" },
  { name: "Low Tide", year: 2018, img: "/projects-scroll/img9.jpg" },
  { name: "Timepiece", year: 2019, img: "/projects-scroll/img10.jpg" },
  { name: "Close Focus", year: 2022, img: "/projects-scroll/img11.jpg" },
  { name: "AirFrame", year: 2023, img: "/projects-scroll/img12.jpg" },
  { name: "Hardcase", year: 2024, img: "/projects-scroll/img13.jpg" },
  { name: "Deep Red", year: 2021, img: "/projects-scroll/img14.jpg" },
  { name: "Fast Track", year: 2025, img: "/projects-scroll/img15.jpg" },
  { name: "Night Shift", year: 2026, img: "/projects-scroll/img16.jpg" },
];

/** Scroll responsive project grid. Pass image URLs that are available to the host app. */
export default function Projects({
  projects = sampleProjects,
  rows = 10,
  projectsPerRow = 9,
  preview = false,
  className = "",
}: ProjectsProps) {
  const items = projects.length ? projects : sampleProjects;
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (preview) return;
    const section = sectionRef.current;
    const rowElements = rowRefs.current.filter((row): row is HTMLDivElement => row !== null);
    if (!section || rowElements.length === 0) return;

    const resize = () => {
      const mobile = window.innerWidth < 1000;
      const startWidth = mobile ? 250 : 125;
      const endWidth = mobile ? 750 : 500;
      const firstRow = rowElements[0];
      const previousWidth = firstRow.style.width;
      const previousHeight = firstRow.style.height;
      firstRow.style.height = "";
      firstRow.style.width = `${endWidth}%`;
      const rowHeight = firstRow.offsetHeight;
      firstRow.style.width = previousWidth;
      firstRow.style.height = previousHeight;

      const computed = getComputedStyle(section);
      const gap = parseFloat(computed.rowGap) || parseFloat(computed.gap) || 0;
      const padding = (parseFloat(computed.paddingTop) || 0) + (parseFloat(computed.paddingBottom) || 0);
      section.style.height = `${rowHeight * rowElements.length + gap * (rowElements.length - 1) + padding}px`;
      rowElements.forEach((row) => { row.style.height = `${rowHeight}px`; });
      return { startWidth, endWidth };
    };

    let widths = resize();
    const scrollContainer = section.closest<HTMLElement>("[data-shell-scroll]");
    const getScrollTop = () => scrollContainer?.scrollTop ?? window.scrollY;
    const getViewportHeight = () => scrollContainer?.clientHeight || window.innerHeight;
    const update = () => {
      const scrollY = getScrollTop();
      const viewportHeight = getViewportHeight();
      const containerTop = scrollContainer?.getBoundingClientRect().top ?? 0;
      rowElements.forEach((row) => {
        const rect = row.getBoundingClientRect();
        const top = rect.top - containerTop + scrollY;
        const start = top - viewportHeight;
        const end = top + rect.height;
        const progress = Math.max(0, Math.min(1, (scrollY - start) / (end - start || 1)));
        row.style.width = `${widths.startWidth + (widths.endWidth - widths.startWidth) * progress}%`;
      });
    };
    const onResize = () => { widths = resize(); update(); };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(section);

    gsap.ticker.add(update);
    window.addEventListener("resize", onResize);
    update();
    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();
      section.style.height = "";
      rowElements.forEach((row) => { row.style.width = ""; row.style.height = ""; });
    };
  }, [rows, projectsPerRow, preview]);

  const cards = Array.from({ length: rows * projectsPerRow }, (_, index) => items[index % items.length]);

  return (
    <>
      <style>{styles}</style>
      <section ref={sectionRef} className={`scroll-projects ${preview ? "scroll-projects--preview" : ""} ${className}`.trim()}>
        {Array.from({ length: rows }, (_, rowIndex) => (
          <div className="scroll-projects__row" key={rowIndex} ref={(node) => { rowRefs.current[rowIndex] = node; }}>
            {cards.slice(rowIndex * projectsPerRow, (rowIndex + 1) * projectsPerRow).map((project, index) => (
              <article className="scroll-projects__card" key={`${rowIndex}-${index}`}>
                <div className="scroll-projects__image">
                  <img src={project.img} alt={project.alt ?? project.name} loading="lazy" />
                </div>
                <div className="scroll-projects__info"><span>{project.name}</span><span>{project.year}</span></div>
              </article>
            ))}
          </div>
        ))}
      </section>
    </>
  );
}
