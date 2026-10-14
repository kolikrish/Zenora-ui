'use client';

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BASE_SLIDE_WIDTH = 300;
const BASE_SLIDE_HEIGHT = 400;
const ARC_DEPTH = 200;
const CENTER_LIFT = 100;
const SCROLL_LERP = 0.05;

interface ImgGalleryProps {
  images?: string[];
  titles?: string[];
  accentColor?: string;
  background?: string;
  isPreview?: boolean;
}

const defaultImages = [
  "/hover-name-gallery/img1.jpg",
  "/hover-name-gallery/img2.jpg",
  "/hover-name-gallery/img3.jpg",
  "/hover-name-gallery/img4.jpg",
  "/hover-name-gallery/img5.jpg",
  "/hover-name-gallery/img6.jpg",
  "/hover-name-gallery/img7.jpg",
  "/grid-shutter/img1.jpg",
];

const defaultTitles = [
  "Seaside Journey",
  "Upward Slope",
  "Meadow Kiosk",
  "Afternoon Nap",
  "Carp Streamers",
  "Village Encounter",
  "Summer Stroll",
  "Kyudo Practice",
];

export const ImgGallery: React.FC<ImgGalleryProps> = ({
  images = defaultImages,
  titles = defaultTitles,
  accentColor = "#111111",
  background = "#ffffff",
  isPreview = false,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeTitle, setActiveTitle] = useState("");
  
  const scrollTarget = useRef(0);
  const scrollCurrent = useRef(0);
  const windowSize = useRef({ 
    width: 1200, 
    height: 800 
  });
  const touchStartX = useRef(0);

  useEffect(() => {
    const slideCount = images.length;
    let animationFrameId: number;

    const computeSlideTransform = (slideIndex: number, scrollOffset: number) => {
      const { width: windowWidth, height: windowHeight } = windowSize.current;
      const windowCenterX = windowWidth / 2;
      
      const dynamicSlideGap = isPreview ? 120 : Math.max(windowWidth / 5, 250);
      const trackWidth = slideCount * dynamicSlideGap;
      
      // Adjusted vertical baseline for better centering
      const arcBaselineY = isPreview ? windowHeight * 0.4 : windowHeight * 0.45;
      
      const arcDepth = isPreview ? ARC_DEPTH * 0.5 : ARC_DEPTH;
      const centerLift = isPreview ? CENTER_LIFT * 0.5 : CENTER_LIFT;

      let wrappedOffsetX =
        (((slideIndex * dynamicSlideGap - scrollOffset) % trackWidth) + trackWidth) % trackWidth;
      if (wrappedOffsetX > trackWidth / 2) wrappedOffsetX -= trackWidth;

      const slideCenterX = windowCenterX + wrappedOffsetX;
      
      // Normalized distance from center (-1 to 1)
      const normalizedDist = (slideCenterX - windowCenterX) / (windowWidth * 0.5 || 1);
      const absDist = Math.min(Math.abs(normalizedDist), 1.5);

      const scaleFactor = Math.max(1 - absDist * 0.8, 0.2);
      
      // Base dimensions scaled for preview
      const baseWidth = isPreview ? BASE_SLIDE_WIDTH * 0.5 : BASE_SLIDE_WIDTH;
      const baseHeight = isPreview ? BASE_SLIDE_HEIGHT * 0.5 : BASE_SLIDE_HEIGHT;
      
      const scaledWidth = baseWidth * scaleFactor;
      const scaledHeight = baseHeight * scaleFactor;

      const clampDist = Math.min(absDist, 1);
      const arcDropY = (1 - Math.cos(clampDist * Math.PI)) * 0.5 * arcDepth;
      const centerLiftY = Math.max(1 - absDist * 2, 0) * centerLift;

      return {
        x: slideCenterX - scaledWidth / 2,
        y: arcBaselineY - scaledHeight / 2 + arcDropY - centerLiftY,
        width: scaledWidth,
        height: scaledHeight,
        zIndex: Math.round((1 - absDist) * 100),
        distanceFromCenter: Math.abs(wrappedOffsetX),
        opacity: Math.max(1 - absDist * 0.8, 0.1),
      };
    };

    const layoutSlides = (scrollOffset: number) => {
      slidesRef.current.forEach((slideEl, i) => {
        if (!slideEl || i >= images.length) return;
        const { x, y, width, height, zIndex, opacity } = computeSlideTransform(i, scrollOffset);
        gsap.set(slideEl, { 
            x, 
            y, 
            width, 
            height, 
            zIndex,
            opacity,
            visibility: opacity < 0.05 ? 'hidden' : 'visible'
        });
      });
    };

    const syncActiveTitle = (scrollOffset: number) => {
      let closestIndex = 0;
      let closestDist = Infinity;

      images.forEach((_, i) => {
        const { distanceFromCenter } = computeSlideTransform(i, scrollOffset);
        if (distanceFromCenter < closestDist) {
          closestDist = distanceFromCenter;
          closestIndex = i;
        }
      });

      if (titles[closestIndex] !== activeTitle) {
          setActiveTitle(titles[closestIndex] || "");
      }
    };

    const animate = () => {
      scrollCurrent.current += (scrollTarget.current - scrollCurrent.current) * SCROLL_LERP;
      layoutSlides(scrollCurrent.current);
      syncActiveTitle(scrollCurrent.current);
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleWheel = (e: WheelEvent) => {
      if (!isPreview) e.preventDefault();
      scrollTarget.current += e.deltaY * 0.5;
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isPreview) e.preventDefault();
      const touchCurrentX = e.touches[0].clientX;
      scrollTarget.current += (touchStartX.current - touchCurrentX) * 1.2;
      touchStartX.current = touchCurrentX;
    };

    const handleResize = () => {
      if (sliderRef.current) {
        const w = isPreview ? sliderRef.current.clientWidth : window.innerWidth;
        const h = isPreview ? sliderRef.current.clientHeight : window.innerHeight;
        if (w > 0 && h > 0) {
            windowSize.current = { width: w, height: h };
        }
      }
    };

    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("wheel", handleWheel, { passive: false });
      slider.addEventListener("touchstart", handleTouchStart);
      slider.addEventListener("touchmove", handleTouchMove, { passive: false });
      
      const ro = new ResizeObserver(() => {
          handleResize();
          // Force a frame to update positions immediately after resize
          layoutSlides(scrollCurrent.current);
      });
      ro.observe(slider);
      
      handleResize();
      animate();

      return () => {
        ro.disconnect();
        cancelAnimationFrame(animationFrameId);
        slider.removeEventListener("wheel", handleWheel);
        slider.removeEventListener("touchstart", handleTouchStart);
        slider.removeEventListener("touchmove", handleTouchMove);
      };
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [images.length, isPreview, titles]);

  return (
    <div
      className={`${isPreview ? 'absolute inset-0' : 'relative w-full h-screen'} overflow-hidden font-sans selection:bg-black/10 text-black`}
      style={{ backgroundColor: background }}
      ref={sliderRef}
    >
      <style>{`
        @import url("https://fonts.cdnfonts.com/css/pp-neue-montreal");
        
        .slider-font {
          font-family: "PP Neue Montreal", system-ui, sans-serif;
        }

        .slide {
          position: absolute;
          will-change: transform, width, height, opacity;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 12px 35px rgba(0,0,0,0.12);
          border: 1px solid rgba(0,0,0,0.06);
          background: #f5f5f5;
          pointer-events: none;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        .slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .slide-title {
          position: absolute;
          bottom: ${isPreview ? '12%' : '18%'};
          left: 50%;
          transform: translateX(-50%);
          font-weight: 500;
          font-size: ${isPreview ? '0.8rem' : '1.25rem'};
          letter-spacing: 0.2em;
          text-transform: uppercase;
          pointer-events: none;
          z-index: 1000;
          opacity: 0.85;
          color: ${accentColor};
          text-align: center;
          width: 100%;
        }

        .hint {
            position: absolute;
            top: 2rem;
            left: 50%;
            transform: translateX(-50%);
            font-size: 0.6rem;
            text-transform: uppercase;
            letter-spacing: 0.4em;
            opacity: 0.35;
            color: #000000;
            pointer-events: none;
        }
      `}</style>

      {!isPreview && <div className="hint slider-font tracking-[0.5em]">Scroll or Drag to Explore</div>}

      {images.map((src, i) => (
        <div
          key={i}
          className="slide"
          ref={(el) => { slidesRef.current[i] = el; }}
        >
          <img src={src} alt={titles[i] || `Slide ${i}`} />
        </div>
      ))}
      <p className="slide-title slider-font">{activeTitle}</p>
    </div>
  );
};
