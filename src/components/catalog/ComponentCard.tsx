"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MediaPreview from "./MediaPreview";
import type { ComponentEntry } from "@/lib/types";

/** Anything a chart preview uses as its own control. Clicks on these stay in the grid. */
const CONTROL_SELECTOR =
  'button, a, input, select, textarea, label, [role="button"], [role="tab"], [role="slider"], [role="switch"], [role="checkbox"], [role="radio"], [data-card-control]';

export default function ComponentCard({
  entry,
  still = false,
}: {
  entry: ComponentEntry;
  still?: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const interactive = entry.category === "Charts" && !still;
  const router = useRouter();
  const href = `/components/${entry.slug}`;
  const down = useRef<{ x: number; y: number } | null>(null);

  function openFromPreview(e: React.MouseEvent<HTMLDivElement>) {
    const start = down.current;
    down.current = null;
    if (e.defaultPrevented || e.button !== 0) return;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) return;
    const target = e.target as Element;
    if (target.closest(CONTROL_SELECTOR)) return;
    // Clickable chart marks (a sunburst slice, a legend dot) set a pointer cursor
    // of their own. The preview itself shows a pointer too, and children inherit
    // it, so only an element that switches the cursor to pointer counts.
    for (let el: Element | null = target; el && el !== e.currentTarget; el = el.parentElement) {
      const parent = el.parentElement;
      if (parent && getComputedStyle(el).cursor === "pointer" && getComputedStyle(parent).cursor !== "pointer") return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey) {
      window.open(href, "_blank", "noopener");
      return;
    }
    router.push(href);
  }

  // Previews play smoothly when hovered (or when chart is interactive).
  // At rest, they stay cleanly paused, avoiding dropped frames and glittering.
  const isPlaying = !still && (isHovered || interactive);

  return (
    // A container with a link stretched over it, rather than one big <a>:
    // several previews render links of their own (menus, a "Sign up"), and a
    // link inside a link is invalid HTML that React flags as a hydration error.
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#121214] border border-white/[0.08] hover:border-white/25 transition-[border-color,box-shadow] duration-200 hover:shadow-xl hover:shadow-black/50"
    >
      <Link href={href} aria-label={entry.name} className="absolute inset-0 z-10" />
      <div
        className={`relative aspect-[16/10] bg-[#0c0c0e] overflow-hidden flex items-center justify-center ${
          interactive ? "z-20 cursor-pointer" : ""
        }`}
        onPointerDown={interactive ? (e) => (down.current = { x: e.clientX, y: e.clientY }) : undefined}
        onClick={interactive ? openFromPreview : undefined}
      >
        <MediaPreview
          entry={entry}
          className="w-full h-full"
          still={!isPlaying}
          interactive={interactive}
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3.5 border-t border-white/[0.06] bg-[#121214]">
        <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors truncate">
          {entry.name}
        </span>
        <span className="text-[11px] font-mono text-zinc-400 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06] shrink-0 ml-2">
          {entry.category}
        </span>
      </div>
    </div>
  );
}

