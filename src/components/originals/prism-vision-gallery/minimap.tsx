"use client"

import React, { useEffect, useRef } from 'react';

export interface MinimapProps {
  images?: string[];
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  activeItemOpacity?: number;
  isStandalone?: boolean;
}

/**
 * Minimap Component
 * Interactive minimap thumbnail strip featuring smooth physics lerp scrolling,
 * indicator overlap calculations, wheel & touch gesture handling, and thumbnail selection.
 */
export function Minimap({
  images = [],
  activeIndex = 0,
  onSelectIndex,
  containerRef,
  className = '',
  activeItemOpacity = 0.3,
  isStandalone = false,
}: MinimapProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const currentTranslateRef = useRef<number>(0);
  const targetTranslateRef = useRef<number>(0);
  const isClickMoveRef = useRef<boolean>(false);
  const currentImageIndexRef = useRef<number>(activeIndex);
  const animFrameIdRef = useRef<number | null>(null);

  function lerp(start: number, end: number, factor: number) {
    return start + (end - start) * factor;
  }

  const getDimensions = () => {
    const isHorizontal = typeof window !== 'undefined' && window.innerWidth <= 900;
    const firstItem = itemRefs.current[0];
    const itemsEl = itemsRef.current;
    const indicatorEl = indicatorRef.current;

    if (!firstItem || !itemsEl || !indicatorEl) {
      return { itemSize: 60, containerSize: 60 * images.length, indicatorSize: 60, isHorizontal };
    }

    if (isHorizontal) {
      return {
        itemSize: firstItem.getBoundingClientRect().width,
        containerSize: itemsEl.scrollWidth,
        indicatorSize: indicatorEl.getBoundingClientRect().width,
        isHorizontal
      };
    } else {
      return {
        itemSize: firstItem.getBoundingClientRect().height,
        containerSize: itemsEl.getBoundingClientRect().height,
        indicatorSize: indicatorEl.getBoundingClientRect().height,
        isHorizontal
      };
    }
  };

  const getItemInIndicator = (currentTrans: number, dims: ReturnType<typeof getDimensions>) => {
    const indicatorStart = -currentTrans;
    const indicatorEnd = indicatorStart + dims.indicatorSize;

    let maxOverlap = 0;
    let selectedIndex = 0;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const itemStart = index * dims.itemSize;
      const itemEnd = itemStart + dims.itemSize;

      const overlapStart = Math.max(indicatorStart, itemStart);
      const overlapEnd = Math.min(indicatorEnd, itemEnd);
      const overlap = Math.max(0, overlapEnd - overlapStart);

      if (overlap > maxOverlap) {
        maxOverlap = overlap;
        selectedIndex = index;
      }
    });

    return selectedIndex;
  };

  useEffect(() => {
    const targetEl: HTMLElement | Window = isStandalone ? window : (containerRef?.current || document.body);
    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      if (isStandalone || (containerRef?.current && containerRef.current.contains(e.target as Node))) {
        e.preventDefault();
      }
      isClickMoveRef.current = false;

      const dims = getDimensions();
      const maxTrans = dims.containerSize - dims.indicatorSize;
      const delta = e.deltaY;
      const scrollVelocity = Math.min(Math.max(delta * 0.5, -20), 20);

      targetTranslateRef.current = Math.min(
        Math.max(targetTranslateRef.current - scrollVelocity, -maxTrans),
        0
      );
    };

    const handleTouchStart = (e: TouchEvent) => {
      const isHorizontal = window.innerWidth <= 900;
      if (isHorizontal && e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const isHorizontal = window.innerWidth <= 900;
      if (isHorizontal && e.touches.length > 0) {
        const dims = getDimensions();
        const maxTrans = dims.containerSize - dims.indicatorSize;

        const touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;
        const scrollVelocity = Math.min(Math.max(deltaY * 0.5, -20), 20);

        targetTranslateRef.current = Math.min(
          Math.max(targetTranslateRef.current - scrollVelocity, -maxTrans),
          0
        );

        touchStartY = touchY;
        e.preventDefault();
      }
    };

    const handleResize = () => {
      const dims = getDimensions();
      const newMaxTrans = dims.containerSize - dims.indicatorSize;

      targetTranslateRef.current = Math.min(Math.max(targetTranslateRef.current, -newMaxTrans), 0);
      currentTranslateRef.current = targetTranslateRef.current;

      if (itemsRef.current) {
        const transform = dims.isHorizontal
          ? `translateX(${currentTranslateRef.current}px)`
          : `translateY(${currentTranslateRef.current}px)`;
        itemsRef.current.style.transform = transform;
      }
    };

    targetEl.addEventListener('wheel', handleWheel as EventListener, { passive: false });
    targetEl.addEventListener('touchstart', handleTouchStart as EventListener, { passive: false });
    targetEl.addEventListener('touchmove', handleTouchMove as EventListener, { passive: false });
    window.addEventListener('resize', handleResize);

    const animate = () => {
      const lerpFactor = isClickMoveRef.current ? 0.05 : 0.075;
      const dims = getDimensions();

      currentTranslateRef.current = lerp(
        currentTranslateRef.current,
        targetTranslateRef.current,
        lerpFactor
      );

      if (Math.abs(currentTranslateRef.current - targetTranslateRef.current) > 0.01) {
        if (itemsRef.current) {
          const transform = dims.isHorizontal
            ? `translateX(${currentTranslateRef.current}px)`
            : `translateY(${currentTranslateRef.current}px)`;
          itemsRef.current.style.transform = transform;
        }

        const newActiveIdx = getItemInIndicator(currentTranslateRef.current, dims);
        if (currentImageIndexRef.current !== newActiveIdx) {
          currentImageIndexRef.current = newActiveIdx;
          if (onSelectIndex) onSelectIndex(newActiveIdx);
        }
      } else {
        isClickMoveRef.current = false;
      }

      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      targetEl.removeEventListener('wheel', handleWheel as EventListener);
      targetEl.removeEventListener('touchstart', handleTouchStart as EventListener);
      targetEl.removeEventListener('touchmove', handleTouchMove as EventListener);
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [containerRef, onSelectIndex, images.length, isStandalone]);

  const handleItemClick = (index: number) => {
    const dims = getDimensions();
    const maxTrans = dims.containerSize - dims.indicatorSize;

    isClickMoveRef.current = true;
    let target = -index * dims.itemSize + (dims.indicatorSize - dims.itemSize) / 2;
    targetTranslateRef.current = Math.max(Math.min(target, 0), -maxTrans);
  };

  return (
    <div
      className={`absolute top-1/2 right-8 sm:right-16 -translate-y-1/2 w-[80px] max-[900px]:top-auto max-[900px]:right-auto max-[900px]:bottom-12 max-[900px]:left-1/2 max-[900px]:-translate-x-1/2 max-[900px]:translate-y-0 max-[900px]:w-auto max-[900px]:h-[80px] max-[900px]:touch-none ${className}`}
    >
      {/* Target indicator box */}
      <div
        ref={indicatorRef}
        className="absolute top-0 left-0 w-full h-[60px] border-2 border-indigo-400/80 rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.4)] z-10 pointer-events-none max-[900px]:w-[60px] max-[900px]:h-full"
      />

      {/* Item strip */}
      <div
        ref={itemsRef}
        className="relative w-full h-full flex flex-col gap-0 will-change-transform max-[900px]:flex-row max-[900px]:w-max max-[900px]:h-full max-[900px]:touch-none"
      >
        {images.map((src, idx) => (
          <div
            key={idx}
            ref={(el) => { itemRefs.current[idx] = el; }}
            onClick={() => handleItemClick(idx)}
            className="w-full h-[60px] p-[5px] cursor-pointer max-[900px]:w-[60px] max-[900px]:h-full"
          >
            <img
              src={src}
              alt={`Thumbnail ${idx + 1}`}
              className="w-full h-full object-cover rounded transition-all duration-200 select-none hover:scale-105"
              style={{ opacity: activeIndex === idx ? activeItemOpacity : 1 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
