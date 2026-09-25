"use client"

import React, { useState, useRef, useCallback } from 'react';
import { ImagePreview } from './image-preview';
import { Minimap } from './minimap';

export interface PrismVisionGalleryProps {
  images?: string[];
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  title?: string;
  subtitle?: string;
  showInfo?: boolean;
  className?: string;
  activeItemOpacity?: number;
  isStandalone?: boolean;
}

/**
 * PrismVisionGallery Component
 * An interactive open-source image gallery featuring smooth physics-driven minimap navigation,
 * custom lerp animation, touch gesture support, and mobile responsive layout.
 */
export function PrismVisionGallery({
  images = [],
  defaultIndex = 0,
  onIndexChange,
  title = 'PRISM VISION',
  subtitle = 'Interactive Minimap',
  showInfo = true,
  className = '',
  activeItemOpacity = 0.3,
  isStandalone = false,
}: PrismVisionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelectIndex = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (onIndexChange) {
        onIndexChange(index);
      }
    },
    [onIndexChange]
  );

  const containerClasses = isStandalone
    ? `relative w-full h-screen min-h-screen overflow-hidden bg-neutral-950 select-none max-[900px]:touch-none ${className}`
    : `relative w-full h-full min-h-[600px] overflow-hidden bg-neutral-950 rounded-2xl border border-white/10 select-none max-[900px]:touch-none ${className}`;

  return (
    <div
      ref={containerRef}
      className={containerClasses}
    >
      {/* Title & Info Overlay */}
      {showInfo && (
        <div className="absolute top-1/2 -translate-y-1/2 left-8 z-10 flex flex-col gap-1 font-heading text-sm select-none max-[900px]:top-6 max-[900px]:translate-y-0 max-[900px]:left-1/2 max-[900px]:-translate-x-1/2 max-[900px]:items-center">
          <p className="text-white font-bold tracking-widest text-base">{title}</p>
          <p className="text-neutral-400 text-xs font-mono tracking-wider uppercase">{subtitle}</p>
        </div>
      )}

      {/* Main Image Viewport */}
      {images.length > 0 && (
        <ImagePreview activeSrc={images[activeIndex] || images[0]} />
      )}

      {/* Interactive Minimap */}
      {images.length > 0 && (
        <Minimap
          images={images}
          activeIndex={activeIndex}
          onSelectIndex={handleSelectIndex}
          containerRef={containerRef}
          activeItemOpacity={activeItemOpacity}
          isStandalone={isStandalone}
        />
      )}
    </div>
  );
}

export default PrismVisionGallery;
