/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=80",
];

export interface MagneticCardsProps {
  images?: string[];
  background?: string;
  cardSize?: number;
  cardSpacing?: number;
  rotationSpread?: number;
  proximityRadius?: number;
  pushForce?: number;
  tiltAmount?: number;
  neighborInfluence?: number;
  springStiffness?: number;
  bounceFriction?: number;
  className?: string;
}

export function MagneticCards({
  images = DEFAULT_IMAGES,
  background = "transparent",
  cardSize = 260,
  cardSpacing,
  rotationSpread = 6,
  proximityRadius = 500,
  pushForce = 10,
  tiltAmount = 10,
  neighborInfluence = 20,
  springStiffness = 5,
  bounceFriction = 85,
  className = "",
}: MagneticCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Calculate symmetrical spacing so cards are evenly aligned around the center
  const spacing = cardSpacing ?? Math.round(cardSize * 0.72);

  useEffect(() => {
    const root = rootRef.current;
    const container = containerRef.current;
    if (!root || !container) return;

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!cards.length) return;

    const total = cards.length;
    const TILT = tiltAmount / 100;
    const NEIGHBOR = neighborInfluence / 100;
    const STIFFNESS = springStiffness / 100;
    const FRICTION = bounceFriction / 100;
    const CURSOR_SMOOTHING = 0.75;

    const cursor = { x: 0, y: 0, vx: 0, vy: 0 };
    let prevX = 0;
    let prevY = 0;

    // Perfectly symmetrical alignment centered at (0, 0)
    const physics = cards.map((el, i) => {
      // Even horizontal spread centered at 0
      const centerOffset = i - (total - 1) / 2;
      const restX = Math.round(centerOffset * spacing);
      const restY = 0; // Perfectly level horizontal alignment

      // Symmetrical fan rotation
      const restR =
        total > 1
          ? Number(((centerOffset / ((total - 1) / 2)) * rotationSpread).toFixed(2))
          : 0;

      gsap.set(el, {
        x: restX,
        y: restY,
        rotation: restR,
        zIndex: i,
        xPercent: -50,
        yPercent: -50,
      });

      return { el, restX, restY, restR, x: restX, y: restY, r: restR, vx: 0, vy: 0, vr: 0 };
    });

    function onMove(e: MouseEvent) {
      cursor.vx = cursor.vx * CURSOR_SMOOTHING + (e.clientX - prevX) * (1 - CURSOR_SMOOTHING);
      cursor.vy = cursor.vy * CURSOR_SMOOTHING + (e.clientY - prevY) * (1 - CURSOR_SMOOTHING);
      prevX = cursor.x = e.clientX;
      prevY = cursor.y = e.clientY;
    }

    function onLeave() {
      cursor.vx = 0;
      cursor.vy = 0;
    }

    root.addEventListener("mousemove", onMove);
    root.addEventListener("mouseleave", onLeave);

    function withNeighbors(forces: { fx: number; fy: number }[], index: number) {
      let { fx, fy } = forces[index];
      forces.forEach((f, j) => {
        if (j === index) return;
        const falloff = NEIGHBOR ** Math.abs(j - index);
        fx += f.fx * falloff;
        fy += f.fy * falloff * 0.6;
      });
      return { fx, fy };
    }

    const tick = () => {
      const speed = Math.sqrt(cursor.vx ** 2 + cursor.vy ** 2);
      const rect = speed >= 0.5 && container ? container.getBoundingClientRect() : null;

      const forces = physics.map((card) => {
        if (!rect || speed < 0.5) return { fx: 0, fy: 0 };
        const cx = rect.left + rect.width / 2 + card.restX;
        const cy = rect.top + rect.height / 2 + card.restY;
        const dist = Math.sqrt((cursor.x - cx) ** 2 + (cursor.y - cy) ** 2);
        if (dist > proximityRadius) return { fx: 0, fy: 0 };

        const weight = (1 - dist / proximityRadius) ** 3;
        return { fx: cursor.vx * pushForce * weight, fy: cursor.vy * pushForce * weight };
      });

      physics.forEach((card, i) => {
        const { fx, fy } = withNeighbors(forces, i);
        card.vx = (card.vx + (card.restX + fx - card.x) * STIFFNESS) * FRICTION;
        card.vy = (card.vy + (card.restY + fy - card.y) * STIFFNESS) * FRICTION;
        card.vr = (card.vr + (card.restR + fx * TILT - card.r) * STIFFNESS) * FRICTION;
        card.x += card.vx;
        card.y += card.vy;
        card.r += card.vr;
        gsap.set(card.el, { x: card.x, y: card.y, rotation: card.r });
      });

      // Gradually decay cursor velocity when mouse is static
      cursor.vx *= 0.88;
      cursor.vy *= 0.88;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [
    images,
    spacing,
    rotationSpread,
    proximityRadius,
    pushForce,
    tiltAmount,
    neighborInfluence,
    springStiffness,
    bounceFriction,
  ]);

  return (
    <div
      ref={rootRef}
      className={cn("magnetic-cards-root relative w-full h-full min-h-[450px] overflow-hidden flex items-center justify-center", className)}
      style={{
        backgroundColor: background,
      }}
    >
      {/* Centered Anchor for Cards */}
      <div
        ref={containerRef}
        className="magnetic-cards-container relative flex items-center justify-center"
        style={{
          width: 0,
          height: 0,
        }}
      >
        {images.map((src, i) => (
          <div
            key={`${src}-${i}`}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="magnetic-card-item absolute rounded-2xl overflow-hidden will-change-transform select-none"
            style={{
              width: cardSize,
              height: cardSize,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.75)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backgroundColor: "#18181b",
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                pointerEvents: "none",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export const MagneticCard = MagneticCards;
export type MagneticCardProps = MagneticCardsProps;
export default MagneticCards;
