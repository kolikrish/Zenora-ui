"use client";

import { useEffect, useId, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import './styles.css';

export interface SmudgeRevealerProps {
  /** Content shown beneath the pointer-revealed layer. */
  children?: ReactNode;
  /** Content shown as the always-visible top layer. */
  overlay?: ReactNode;
  className?: string;
  smoothing?: number;
  sizeFromSpeed?: number;
}

/** Pointer-driven gooey SVG reveal. Give the root a height (or use fullHeight). */
export function SmudgeRevealer({
  children = <h1>Dig in</h1>,
  overlay = <h3>Discover a fresh perspective, one hidden detail at a time. They in the parts almost scrolled.</h3>,
  className = '',
  smoothing = 0.1,
  sizeFromSpeed = 0.2,
}: SmudgeRevealerProps) {
  const rootRef = useRef<HTMLElement>(null);
  const blobsRef = useRef<SVGGElement>(null);
  const id = useId().replace(/:/g, '');

  useEffect(() => {
    const root = rootRef.current;
    const blobs = blobsRef.current;
    if (!root || !blobs) return;

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    let started = false;
    let frame = 0;

    const setPointer = (x: number, y: number) => {
      const bounds = root.getBoundingClientRect();
      const px = x - bounds.left;
      const py = y - bounds.top;
      if (!started) {
        pointer.x = smooth.x = px;
        pointer.y = smooth.y = py;
        started = true;
      } else {
        pointer.x = px;
        pointer.y = py;
      }
    };
    const onPointerMove = (event: PointerEvent) => setPointer(event.clientX, event.clientY);

    const tick = () => {
      if (started) {
        smooth.x += (pointer.x - smooth.x) * smoothing;
        smooth.y += (pointer.y - smooth.y) * smoothing;
        const speed = Math.hypot(pointer.x - smooth.x, pointer.y - smooth.y);
        if (speed > 0.01) {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', String(smooth.x));
          circle.setAttribute('cy', String(smooth.y));
          circle.setAttribute('r', String(speed * sizeFromSpeed));
          circle.setAttribute('fill', '#fff');
          blobs.prepend(circle);
          const radius = { value: speed * sizeFromSpeed };
          gsap.timeline({ onUpdate: () => circle.setAttribute('r', String(Math.max(0, radius.value))), onComplete: () => circle.remove() })
            .to(radius, { value: radius.value * 2, duration: 2, ease: 'power1.inOut' })
            .to(radius, { value: 0, duration: 3, ease: 'power3.in' }, 2);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    root.addEventListener('pointermove', onPointerMove);
    frame = requestAnimationFrame(tick);
    return () => {
      root.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(frame);
      gsap.killTweensOf(blobs.children);
      blobs.replaceChildren();
    };
  }, [smoothing, sizeFromSpeed]);

  return (
    <section ref={rootRef} className={`smudge-revealer ${className}`.trim()}>
      <div className="smudge-revealer__foreground">{children}</div>
      <div className="smudge-revealer__background" style={{ mask: `url(#smudge-mask-${id})`, WebkitMask: `url(#smudge-mask-${id})` }}>{overlay}</div>
      <svg className="smudge-revealer__svg" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <filter id={`smudge-goo-${id}`}><feGaussianBlur in="SourceGraphic" stdDeviation="25" /><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 60 -14" /></filter>
          <mask id={`smudge-mask-${id}`}><rect width="100%" height="100%" fill="black" /><g ref={blobsRef} filter={`url(#smudge-goo-${id})`} /></mask>
        </defs>
      </svg>
    </section>
  );
}

export default SmudgeRevealer;
