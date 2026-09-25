'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface WaveConfig {
  amp: number;
  freq: number;
  speed: number;
  phase: number;
}

interface Config {
  waves: {
    base: WaveConfig;
    flow: WaveConfig;
    detail: WaveConfig;
  };
  clipMax: number;
  clipPower: number;
}

interface SavourScrollProps {
    clipMax?: number;
    clipPower?: number;
    totalImages?: number;
    imageBaseHeight?: number;
    isStandalone?: boolean;
}

export const SavourScroll: React.FC<SavourScrollProps> = ({
    clipMax = 20,
    clipPower = 2,
    totalImages = 12,
    imageBaseHeight = 250,
    isStandalone = false,
}) => {
  const isPreview = !isStandalone;
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightImagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lenis Smooth Scroll (only activate if standalone)
    let lenis: any = null;
    let rafId: number;
    
    if (isStandalone) {
      lenis = new Lenis();
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    // Animation Config
    const CONFIG: Config = {
      waves: {
        base: { amp: 0.1, freq: 1.0, speed: 1.0, phase: 5.0 },
        flow: { amp: 0.15, freq: 5.0, speed: 5.0, phase: 10.0 },
        detail: { amp: 0.025, freq: 5.0, speed: 1.5, phase: 2.5 },
      },
      clipMax,
      clipPower,
    };

    const TOTAL_IMAGES = totalImages;
    const IMAGE_BASE_HEIGHT = imageBaseHeight;
    const ASPECT_RATIOS = ['3/2', '4/3', '5/4', '16/9'];

    // Spotlight Images Setup
    const imageItems: HTMLDivElement[] = [];
    if (spotlightImagesRef.current) {
      spotlightImagesRef.current.innerHTML = '';
      for (let i = 0; i < TOTAL_IMAGES; i++) {
        const imageItem = document.createElement('div');
        imageItem.classList.add('spotlight-image');
        
        const imageAspectRatio = ASPECT_RATIOS[i % ASPECT_RATIOS.length];
        imageItem.style.aspectRatio = imageAspectRatio;

        // Dynamic height calculation
        const shrinkStartIndex = Math.floor(TOTAL_IMAGES * 0.75);
        const shrinkFactor = i >= shrinkStartIndex ? (i - shrinkStartIndex + 1) / (TOTAL_IMAGES - shrinkStartIndex) : 0;
        const imageHeight = IMAGE_BASE_HEIGHT * (1 - shrinkFactor * 0.4);
        imageItem.style.height = `${Math.round(imageHeight)}px`;
        imageItem.style.marginBottom = '15vh';

        const img = document.createElement('img');
        // Use local images from public/hover-name-gallery
        img.src = `/hover-name-gallery/img${((i) % 7) + 1}.jpg`;
        img.alt = `Gallery Image ${i + 1}`;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.display = 'block';

        imageItem.appendChild(img);
        spotlightImagesRef.current.appendChild(imageItem);
        imageItems.push(imageItem);
      }
    }

    const updateImageSizes = () => {
      const sizeFactor = Math.min(window.innerWidth / 1000, 1);
      imageItems.forEach((imageItem, i) => {
        const shrinkStartIndex = Math.floor(TOTAL_IMAGES * 0.75);
        const shrinkFactor = i >= shrinkStartIndex ? (i - shrinkStartIndex + 1) / (TOTAL_IMAGES - shrinkStartIndex) : 0;
        const imageHeight = IMAGE_BASE_HEIGHT * sizeFactor * (1 - shrinkFactor * 0.4);
        imageItem.style.height = `${Math.round(imageHeight)}px`;
      });
    };

    updateImageSizes();

    // Image Wave Animations
    imageItems.forEach((imageItem, index) => {
      const normalizedIndex = index / (TOTAL_IMAGES - 1);

      ScrollTrigger.create({
        trigger: imageItem,
        scroller: isStandalone ? window : containerRef.current?.parentElement || undefined,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const progress = self.progress;
          const { base, flow, detail } = CONFIG.waves;
          const vw = window.innerWidth;

          // Wave logic
          const baseWave = Math.sin(normalizedIndex * base.freq + (1 - progress) * base.speed + base.phase);
          const flowWave = 0.5 + Math.sin(normalizedIndex * flow.freq + flow.phase + progress * flow.speed);
          const detailWave = 0.5 + Math.sin(normalizedIndex * detail.freq + detail.phase + progress * detail.speed);

          // Horizontal translation
          const translateX = vw * 0.1 + baseWave * vw * base.amp + flowWave * vw * flow.amp + detailWave * vw * detail.amp;
          
          // Clipping effect based on distance from center
          const centerOffset = Math.abs(progress - 0.5) * 2;
          const clipAmount = Math.pow(centerOffset, CONFIG.clipPower) * CONFIG.clipMax;

          imageItem.style.transform = `translateX(${translateX}px)`;
          imageItem.style.clipPath = `inset(0 ${clipAmount}% 0 ${clipAmount}%)`;
        },
      });
    });

    const handleResize = () => {
      updateImageSizes();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (lenis) {
        lenis.destroy();
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [clipMax, clipPower, totalImages, imageBaseHeight, isStandalone]);

  return (
    <div className={isPreview ? "absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#0a0a0a]" : "w-full min-h-screen bg-[#0a0a0a]"}>
      <div ref={containerRef} className="savour-scroll-container">
        <style>{`
          .savour-scroll-container {
            width: 100%;
            min-height: 200vh;
            padding: ${isPreview ? '10vh' : '20vh'} 0;
            background: transparent;
            color: #ffffff;
            overflow-x: hidden;
          }

          .spotlight-images {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10vh;
        }

        .spotlight-image {
          position: relative;
          will-change: transform, clip-path;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
        }

        /* Hide Scrollbar */
        .savour-scroll-container::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div ref={spotlightImagesRef} className="spotlight-images">
        {/* Images are injected via useEffect for precise GSAP control */}
      </div>
      
      {/* Spacer for scroll depth */}
      <div style={{ height: '50vh' }}></div>
      </div>
    </div>
  );
};