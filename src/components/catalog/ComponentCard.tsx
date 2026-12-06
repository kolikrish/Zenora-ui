"use client";

import { useState } from "react";
import Link from "next/link";
import MediaPreview from "./MediaPreview";
import type { ComponentEntry } from "@/lib/types";

export default function ComponentCard({
  entry,
  still = false,
  previewShape = "regular",
  className = "",
}: {
  entry: ComponentEntry;
  still?: boolean;
  previewShape?: "compact" | "regular" | "tall";
  className?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const href = `/components/${entry.slug}`;
  // When Still mode is explicitly enabled, only play on hover.
  // In normal Live mode (default), play automatically when visible on the page.
  const isPlaying = still ? isHovered : true;

  return (
    // A container with a link stretched over it, rather than one big <a>:
    // several previews render links of their own (menus, a "Sign up"), and a
    // link inside a link is invalid HTML that React flags as a hydration error.
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-[#171717] border border-black transition-[border-color,box-shadow] duration-200 hover:shadow-[0_2px_14px_-8px_rgba(0,0,0,0.24)] ${className}`}
    >
      <Link href={href} aria-label={entry.name} className="absolute inset-0 z-10" />
      <div
        className={`relative bg-[#0c0c0e] overflow-hidden flex items-center justify-center ${
          previewShape === "tall"
            ? "aspect-[5/4]"
            : previewShape === "compact"
              ? "aspect-[4/3]"
              : "aspect-[3/2]"
        }`}
      >
        <MediaPreview
          entry={entry}
          className="w-full h-full"
          still={!isPlaying}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-4 pb-4 pt-12 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="min-w-0 truncate text-sm font-medium text-white drop-shadow-md">
            {entry.name}
          </span>
          <span className="shrink-0 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] font-mono text-white/80 backdrop-blur-sm">
            {entry.category}
          </span>
        </div>
      </div>
    </div>
  );
}

