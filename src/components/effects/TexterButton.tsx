"use client";

import React, { useRef, useEffect } from 'react';

const SCRAMBLE_CHARS = "$#&*@!_-./|<>0123456789";

const getRandomChar = () => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];

export interface ScrambleTextProps {
  text: string;
  active: boolean;
  flashColor?: string;
  preColor?: string;
  className?: string;
  duration?: number;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  active,
  flashColor = '#666BFF',
  preColor = '#888888',
  className = '',
  duration = 350,
}) => {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const characters = Array.from(text);
    const charRefsForText = charRefs.current.slice(0, characters.length);
    if (!charRefsForText.length || charRefsForText.some((span) => span === null)) return;
    const chars = charRefsForText as HTMLSpanElement[];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const reset = () => {
      chars.forEach((span, i) => {
        span.textContent = characters[i];
        span.style.color = '';
        span.style.opacity = '1';
        span.style.width = '';
        span.style.textAlign = '';
        span.style.overflow = '';
      });
    };

    if (!active || prefersReducedMotion) {
      reset();
      return;
    }

    // Lock rendered character widths to prevent horizontal jitter during random glyph changes
    const charWidths = chars.map((span) => span.offsetWidth);
    chars.forEach((span, i) => {
      span.textContent = characters[i];
      span.style.width = `${charWidths[i]}px`;
      span.style.textAlign = 'center';
      span.style.overflow = 'hidden';
      span.style.opacity = '0';
    });

    // Window duration for the active scramble zone
    const windowDuration =
      (Math.max(1, Math.min(6, Math.ceil(characters.length / 2))) / characters.length) * duration;
    // 0 = pending, 1 = scrambling, 2 = settled
    const stage = new Array(chars.length).fill(0);

    const startTime = performance.now();
    let lastTime = startTime;
    let animId = 0;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const step = (now - lastTime) / 50;
      lastTime = now;
      let hasRunning = false;

      chars.forEach((span, i) => {
        const charTargetTime = 40 + ((i + 1) / characters.length) * duration;
        const targetChar = characters[i];

        // 1. Not yet reached this character's scramble window
        if (elapsed < charTargetTime - windowDuration) {
          hasRunning = true;
          return;
        }

        // 2. Inside the scramble window
        if (elapsed < charTargetTime) {
          hasRunning = true;
          if (stage[i] === 0) {
            stage[i] = 1;
            span.style.opacity = '1';
            span.style.color = preColor;
            if (targetChar !== ' ') {
              span.textContent = getRandomChar();
            }
            return;
          }

          if (targetChar !== ' ' && Math.random() < step) {
            span.textContent = getRandomChar();
          }
          return;
        }

        // 3. Settled phase
        if (stage[i] !== 2) {
          stage[i] = 2;
          span.style.opacity = '1';
          span.textContent = targetChar;
        }

        // Flash highlight moment (persists for 90ms after settling)
        if (elapsed - charTargetTime < 90) {
          hasRunning = true;
          span.style.color = flashColor;
        } else {
          span.style.color = '';
        }
      });

      if (hasRunning) {
        animId = requestAnimationFrame(frame);
      } else {
        reset();
      }
    };

    animId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(animId);
      reset();
    };
  }, [active, text, duration, flashColor, preColor]);

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Invisible placeholder maintains the exact natural DOM dimensions */}
      <span aria-hidden="true" className="invisible whitespace-pre select-none">
        {text}
      </span>
      {/* Absolute overlay rendered character by character */}
      <span aria-hidden="true" className="absolute inset-0 whitespace-pre">
        {Array.from(text).map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              charRefs.current[i] = el;
            }}
            className="inline-block transition-colors duration-200 ease-out motion-reduce:transition-none"
          >
            {char}
          </span>
        ))}
      </span>
      {/* Screen-reader accessible version */}
      <span className="sr-only">{text}</span>
    </span>
  );
};
