"use client"

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TunnelEffectProps {
  /**
   * Total number of images to display in the tunnel
   * @default 12
   */
  totalImages?: number;
  /**
   * Speed of the scroll movement
   * @default 2
   */
  scrollSpeed?: number;
  /**
   * Distance between each image layer in 3D space
   * @default 2500
   */
  layerGap?: number;
  /**
   * Linear interpolation factor for smooth scrolling (0 to 1)
   * @default 0.07
   */
  lerp?: number;
  /**
   * Whether the component is standalone or embedded in the preview
   * @default false
   */
  isStandalone?: boolean;
  /**
   * Background color of the tunnel canvas
   * @default "#ffffff"
   */
  background?: string;
}

const TunnelEffect = ({
  totalImages = 12,
  scrollSpeed = 2,
  layerGap = 2500,
  lerp = 0.07,
  isStandalone = false,
  background = "#ffffff",
}: TunnelEffectProps) => {
  const isPreview = !isStandalone;
  const spotlightRef = useRef<HTMLElement>(null);
  const tunnelRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const contentLayerCount = Math.ceil(totalImages / 4);
  const totalLayerCount = Math.max(contentLayerCount, 6);
  const tunnelDepth = totalLayerCount * layerGap;
  const visibleDepth = 3 * layerGap;
  const exitPoint = 1500;
  const initialScroll = 750;

  useEffect(() => {
    let targetScroll = initialScroll;
    let currentScroll = initialScroll;

    const handleWheel = (e: WheelEvent) => {
      targetScroll += e.deltaY * scrollSpeed;
    };

    window.addEventListener('wheel', handleWheel);

    const calculateOverlay = (z: number) => {
      if (z > exitPoint) return 1;
      if (z > 0) return z / exitPoint;
      if (z > -visibleDepth) {
        const progress = Math.abs(z) / visibleDepth;
        return progress * progress;
      }
      return 1;
    };

    const ticker = () => {
      currentScroll += (targetScroll - currentScroll) * lerp;

      layerRefs.current.forEach((layer, i) => {
        if (!layer) return;
        const baseZ = -i * layerGap;
        let z = baseZ + currentScroll;
        z = ((z % tunnelDepth) + tunnelDepth) % tunnelDepth;
        z = z - tunnelDepth + exitPoint;

        const overlay = calculateOverlay(z);

        gsap.set(layer, {
          z: z,
          '--overlay': Math.min(1, Math.max(0, overlay)),
          visibility: overlay >= 1 ? 'hidden' : 'visible',
        });
      });
    };

    gsap.ticker.add(ticker);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      gsap.ticker.remove(ticker);
    };
  }, [tunnelDepth, visibleDepth, scrollSpeed, lerp, layerGap, totalImages]);

  const layers = [];
  for (let i = 0; i < totalLayerCount; i++) {
    const items = [];
    const imageStartIndex = (i % contentLayerCount) * 4;

    for (let j = 0; j < 4; j++) {
      const imageNumber = imageStartIndex + j + 1;
      if (imageNumber > totalImages) break;

      const angle = (j / 4) * Math.PI * 2 - Math.PI / 2;
      const radiusX = 400;
      const radiusY = 280;
      const itemX = Math.cos(angle) * radiusX - 90;
      const itemY = Math.sin(angle) * radiusY - 110;

      items.push(
        <div
          key={j}
          className="absolute w-[180px] h-[220px] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-black/5"
          style={{
            left: `${itemX}px`,
            top: `${itemY}px`,
          }}
        >
          <img 
            src={`/hover-name-gallery/img${((imageNumber - 1) % 7) + 1}.jpg`} 
            alt={`Image ${imageNumber}`} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: background, opacity: 'var(--overlay, 1)' }} />
        </div>
      );
    }
    layers.push(
      <div
        key={i}
        ref={(el) => { layerRefs.current[i] = el; }}
        className="absolute"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items}
      </div>
    );
  }

  const positionClass = isPreview ? "absolute" : "fixed";

  return (
    <section className={`${positionClass} inset-0 overflow-hidden select-none`} style={{ perspective: '1000px', backgroundColor: background }} ref={spotlightRef}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ transformStyle: 'preserve-3d' }} ref={tunnelRef}>
        {layers}
      </div>
      
      {/* Demo text */}
      <div className="absolute top-8 left-8 text-black z-10 font-sans tracking-widest text-xs opacity-40 uppercase">
        Scroll To Descend
      </div>
    </section>
  );
};

export default TunnelEffect;
