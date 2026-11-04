"use client";

import { useState } from "react";
import Link from "next/link";
import MediaPreview from "./MediaPreview";
import type { ComponentEntry } from "@/lib/types";

export default function ComponentCard({
  entry,
  still = false,
}: {
  entry: ComponentEntry;
  still?: boolean;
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
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#121214] border border-white/[0.08] hover:border-white/25 transition-[border-color,box-shadow] duration-200 hover:shadow-xl hover:shadow-black/50"
    >
      <Link href={href} aria-label={entry.name} className="absolute inset-0 z-10" />
      <div className="relative aspect-[16/10] bg-[#0c0c0e] overflow-hidden flex items-center justify-center">
        <MediaPreview
          entry={entry}
          className="w-full h-full"
          still={!isPlaying}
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
