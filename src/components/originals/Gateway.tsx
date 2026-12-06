"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const SWEPT = "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)";

export interface AccessGatwayProps {
  headline?: string;
  buttonLabel?: string;
  grantedLabel?: string;
  background?: string;
  foreground?: string;
  trackColor?: string;
  fontFamily?: string;
  monoFont?: string;
  textScale?: number;
  speed?: number;
  replayKey?: number;
  className?: string;
  isStandalone?: boolean;
}

export function AccessGateReveal({
  headline = "The system is visible",
  buttonLabel = "Click to Enter",
  grantedLabel = "Access Granted",
  background = "#171717",
  foreground = "#ffffff",
  trackColor = "#2b2b2b",
  fontFamily = "system-ui, sans-serif",
  monoFont = "'Courier New', monospace",
  textScale = 100,
  speed = 100,
  replayKey = 0,
  className,
}: AccessGatwayProps) {
  const scale = textScale / 100;
  const preloaderRef = useRef<HTMLDivElement>(null);
  const revealerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGCircleElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);
  const zRef = useRef<HTMLSpanElement>(null);

  const labelRef = useRef<HTMLSpanElement>(null);
  const outroRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const ready = useRef(false);
  const [armed, setArmed] = useState(false);

  const HOP = "power2.inOut";
  const GLIDE = "power3.inOut";

  useEffect(() => {
    const rate = Math.max(0.2, speed / 100);
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!track || !progress) return;

    const length = (track.getTotalLength && track.getTotalLength()) || (2 * Math.PI * 155);
    gsap.set([track, progress], { strokeDasharray: length, strokeDashoffset: length });

    const words = wordRefs.current.filter(Boolean);
    gsap.set([labelRef.current, outroRef.current, ...words], { yPercent: 100, visibility: "visible" });
    gsap.set(preloaderRef.current, { scale: 1, clipPath: FULL, display: "flex" });
    gsap.set(revealerRef.current, { clipPath: FULL });
    gsap.set(heroRef.current, { scale: 0.75 });
    gsap.set(zRef.current, { opacity: 1 });
    gsap.killTweensOf(labelRef.current);
    gsap.set(labelRef.current, { opacity: 1 });
    gsap.set(btnRef.current, { scale: 1 });
    gsap.set(ringRef.current, { rotation: 0, transformOrigin: "50% 50%" });
    ready.current = false;
    setArmed(false);

    const tl = gsap.timeline({ delay: 0.4 / rate });

    // Ring draws itself and turns three quarters.
    tl.to(track, { strokeDashoffset: 0, duration: 2 / rate, ease: HOP });
    tl.to(ringRef.current, { rotation: 270, duration: 2 / rate, ease: HOP }, "<");

    // Progress advances in uneven jumps with randomised pauses.
    const stops = [0.2, 0.25, 0.85, 1].map((base, i) =>
      i === 3 ? 1 : base + (Math.random() - 0.5) * 0.1,
    );
    stops.forEach((stop, i) => {
      tl.to(progress, {
        strokeDashoffset: length - length * stop,
        duration: 0.75 / rate,
        ease: GLIDE,
        delay: (i === 0 ? 0.3 : 0.3 + Math.random() * 0.2) / rate,
      });
    });

    tl.to(zRef.current, { opacity: 0, duration: 0.35 / rate, ease: "power1.out" }, `-=${0.25 / rate}`);
    tl.to(btnRef.current, { scale: 0.9, duration: 1.5 / rate, ease: HOP }, `-=${0.5 / rate}`);
    tl.to(
      labelRef.current,
      {
        yPercent: 0,
        duration: 0.75 / rate,
        ease: "power3.out",
        onComplete: () => {
          ready.current = true;
          setArmed(true);
          gsap.to(labelRef.current, {
            opacity: 0.45,
            duration: 0.9 / rate,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        },
      },
      `-=${0.75 / rate}`,
    );

    return () => {
      tl.kill();
      if (labelRef.current) gsap.killTweensOf(labelRef.current);
    };
  }, [speed, replayKey, headline]);

  function enter() {
    if (!ready.current) return;
    ready.current = false;
    setArmed(false);

    const rate = Math.max(0.2, speed / 100);
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!track || !progress) return;
    const length = (track.getTotalLength && track.getTotalLength()) || (2 * Math.PI * 155);

    gsap.killTweensOf(labelRef.current);
    gsap.set(labelRef.current, { opacity: 1 });

    const tl = gsap.timeline();
    tl.to(preloaderRef.current, { scale: 0.75, duration: 1.25 / rate, ease: HOP });
    tl.to([track, progress], { strokeDashoffset: -length, duration: 1.25 / rate, ease: HOP }, "<");
    tl.to(labelRef.current, { yPercent: -100, duration: 0.75 / rate, ease: "power3.out" }, `-=${1.25 / rate}`);
    tl.to(outroRef.current, { yPercent: 0, duration: 0.75 / rate, ease: "power3.out" }, `-=${0.75 / rate}`);
    tl.to(preloaderRef.current, { clipPath: SWEPT, duration: 1.5 / rate, ease: HOP });
    tl.to(
      revealerRef.current,
      {
        clipPath: SWEPT,
        duration: 1.5 / rate,
        ease: HOP,
        onComplete: () => {
          gsap.set(preloaderRef.current, { display: "none" });
        },
      },
      `-=${1.45 / rate}`,
    );
    tl.to(heroRef.current, { scale: 1, duration: 1.25 / rate, ease: HOP });
    tl.to(
      wordRefs.current.filter(Boolean),
      { yPercent: 0, duration: 1 / rate, ease: GLIDE, stagger: 0.05 / rate },
      `-=${1.75 / rate}`,
    );
  }

  return (
    <div
      className={cn(
        "relative w-full h-full overflow-hidden isolate",
        className ? className : "min-h-screen h-screen"
      )}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: className?.includes("h-[") ? undefined : "100vh",
        overflow: "hidden",
        isolation: "isolate",
        fontFamily,
        containerType: "inline-size",
      }}
    >
      {/* Page revealed after the gate clears */}
      <div
        ref={heroRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "1.5rem",
          color: foreground,
          willChange: "transform",
        }}
      >
        <div style={{ position: "absolute", inset: 0, zIndex: 0, background }} />
        <div ref={revealerRef} style={{ position: "absolute", inset: 0, zIndex: 1, background: foreground }} />
        <h1
          style={{
            position: "relative",
            zIndex: 2,
            textTransform: "uppercase",
            fontWeight: 800,
            lineHeight: 0.8,
            letterSpacing: "-0.02em",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0 0.2em",
            width: "90%",
            fontSize: `clamp(calc(1.75rem * ${scale}),calc(15cqw * ${scale}),calc(15rem * ${scale}))`,
            margin: 0,
          }}
        >
          {headline.split(" ").map((word, i) => (
            <span key={`${word}-${i}`} style={{ display: "inline-block", overflow: "hidden" }}>
              <span
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                style={{ display: "inline-block", willChange: "transform", visibility: "hidden" }}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* The gate — circle loader + Z text */}
      <div
        ref={preloaderRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          background,
          color: foreground,
          willChange: "transform, clip-path",
        }}
      >
        <div
          ref={btnRef}
          onClick={enter}
          style={{
            position: "relative",
            width: "min(20rem, 60cqw)",
            aspectRatio: "1",
            cursor: armed ? "pointer" : "default",
          }}
        >
          <svg ref={ringRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 320 320" fill="none">
            <circle ref={trackRef} cx="160" cy="160" r="155" stroke={trackColor} strokeWidth="2" />
            <circle ref={progressRef} cx="160" cy="160" r="155" stroke={foreground} strokeWidth="2" />
          </svg>

          {/* Z text in the center — fades out as "Click to Enter" rises */}
          <span
            ref={zRef}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: `calc(2.5rem * ${scale})`,
              fontWeight: 700,
              fontFamily,
              letterSpacing: "0.05em",
              pointerEvents: "none",
              color: foreground,
            }}
          >
            Z
          </span>

          {/* "Click to Enter" label */}
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              display: "block",
              overflow: "hidden",
              textTransform: "uppercase",
              pointerEvents: "none",
              zIndex: 2,
              fontFamily: monoFont,
              fontSize: `calc(0.9rem * ${scale})`,
            }}
          >
            <span
              ref={labelRef}
              style={{
                display: "block",
                willChange: "transform",
                visibility: "hidden",
              }}
            >
              {buttonLabel}
            </span>
          </span>

          {/* "Access Granted" label */}
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              display: "block",
              overflow: "hidden",
              textTransform: "uppercase",
              pointerEvents: "none",
              zIndex: 1,
              fontFamily: monoFont,
              fontSize: `calc(0.9rem * ${scale})`,
            }}
          >
            <span ref={outroRef} style={{ display: "block", willChange: "transform", visibility: "hidden" }}>
              {grantedLabel}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export const AccessGatway = AccessGateReveal;
export default AccessGateReveal;

