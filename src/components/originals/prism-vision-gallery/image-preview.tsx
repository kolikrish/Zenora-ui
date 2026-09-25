"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ImagePreviewProps {
  activeSrc: string;
  alt?: string;
  className?: string;
}

/**
 * ImagePreview Component
 * Main viewport component rendering the active image with smooth Framer Motion crossfade.
 */
export function ImagePreview({
  activeSrc,
  alt = "Gallery Preview",
  className = "",
}: ImagePreviewProps) {
  return (
    <div
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-[75%] overflow-hidden max-[900px]:top-[45%] max-[900px]:w-[85%] max-[900px]:h-[55%] ${className}`}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={activeSrc}
          src={activeSrc}
          alt={alt}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full object-contain pointer-events-none select-none rounded-2xl shadow-2xl"
        />
      </AnimatePresence>
    </div>
  );
}

