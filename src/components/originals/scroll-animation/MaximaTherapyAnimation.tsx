"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: "Find Your Calm",
    icon: "\u2713",
    description:
      "A little space to pause, reset, and notice what you need.",
  },
  {
    title: "Build Gently",
    icon: "\u25a4",
    description:
      "Small, steady steps can create room for meaningful change.",
  },
  {
    title: "Move at Your Pace",
    icon: "\u25c7",
    description:
      "Support that meets you where you are, without rushing the process.",
  },
  {
    title: "Keep Growing",
    icon: "\u221e",
    description:
      "Take what you learn with you, one day and one choice at a time.",
  },
];

const ENTER_END = 100;
const FLIP_TRIGGER = 200;
const DISMISS_START = 300;
const DISMISS_DURATION = 100;
const flipTiltAngles = [-10, -20, -5, 10];
const dismissTiltAngles = [-50, -60, -45, 50];

export interface MaximaTherapyAnimationProps {
  headline?: string;
  closingText?: string;
  pin?: boolean;
}

/** A scroll driven, sticky 3D card sequence. Import its CSS separately if desired. */
export default function MaximaTherapyAnimation({
  headline = "Make space for a more grounded you",
  closingText = "Therapy offers room to pause, understand what matters, and move forward in a way that feels like your own.",
  pin = true,
}: MaximaTherapyAnimationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const frontCardRef = useRef<HTMLDivElement>(null);
  const backCardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    const headlineElement = headlineRef.current;
    const frontCard = frontCardRef.current;
    const backCards = backCardsRef.current;
    if (!root || !hero || !headlineElement || !frontCard || !backCards.length) return;

    const scroller = root.closest<HTMLElement>("[data-shell-scroll]") ?? (() => {
      for (let parent = root.parentElement; parent; parent = parent.parentElement) {
        const overflowY = window.getComputedStyle(parent).overflowY;
        if (overflowY === "auto" || overflowY === "scroll") return parent;
      }
      return null;
    })();

    let isFlipped = false;
    const totalScrollSvh = DISMISS_START + backCards.length * DISMISS_DURATION;
    const svhToProgress = (svh: number) => svh / totalScrollSvh;
    const dismissRanges = backCards.map((_, index) => {
      const order = backCards.length - 1 - index;
      return [
        svhToProgress(DISMISS_START + order * DISMISS_DURATION),
        svhToProgress(DISMISS_START + (order + 1) * DISMISS_DURATION),
      ];
    });

    gsap.set(frontCard, { rotationY: 0 });
    gsap.set(backCards, { rotationY: -180 });

    const revealCards = () => {
      gsap.to(frontCard, {
        rotationY: 180,
        duration: 1,
        ease: "elastic.out(1,0.5)",
        overwrite: true,
      });
      backCards.forEach((card, index) =>
        gsap.to(card, {
          rotationY: 0,
          rotationZ: flipTiltAngles[index % flipTiltAngles.length],
          duration: 1,
          ease: "elastic.out(1,0.5)",
          overwrite: true,
        }),
      );
    };
    const concealCards = () => {
      gsap.to(frontCard, {
        rotationY: 0,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
        overwrite: true,
      });
      backCards.forEach((card) =>
        gsap.to(card, {
          rotationY: -180,
          rotationZ: 0,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
          overwrite: true,
        }),
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: hero,
      scroller: scroller ?? undefined,
      start: pin ? "top top" : "top bottom",
      end: () => {
        const viewportSize = scroller?.clientHeight ?? window.innerHeight;
        return `+=${viewportSize * (pin ? totalScrollSvh / 100 : 1)}`;
      },
      pin: pin ? hero : false,
      pinSpacing: pin,
      scrub: true,
      onUpdate: ({ progress }) => {
        const enterProgress = gsap.utils.clamp(
          0,
          1,
          gsap.utils.mapRange(0, svhToProgress(ENTER_END), 0, 1, progress),
        );

        gsap.set([frontCard, ...backCards], {
          y: `${gsap.utils.mapRange(0, 1, 50, -50, enterProgress)}%`,
        });
        gsap.set(headlineElement, {
          y: `${gsap.utils.mapRange(0, 1, 0, -100, enterProgress)}%`,
        });

        if (progress > svhToProgress(FLIP_TRIGGER) && !isFlipped) {
          revealCards();
          isFlipped = true;
        } else if (progress <= svhToProgress(FLIP_TRIGGER) && isFlipped) {
          concealCards();
          isFlipped = false;
        }

        backCards.forEach((card, index) => {
          const [dismissStart, dismissEnd] = dismissRanges[index];
          const dismissProgress = gsap.utils.clamp(
            0,
            1,
            gsap.utils.mapRange(dismissStart, dismissEnd, 0, 1, progress),
          );
          gsap.set(card, {
            y: `${gsap.utils.mapRange(0, 1, -50, -250, dismissProgress)}%`,
            rotation: gsap.utils.mapRange(
              0,
              1,
              flipTiltAngles[index % flipTiltAngles.length],
              dismissTiltAngles[index % dismissTiltAngles.length],
              dismissProgress,
            ),
          });
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf([frontCard, ...backCards]);
    };
  }, [pin]);

  return (
    <div className="maxima-animation" ref={rootRef}>
      <section className="hero" ref={heroRef}>
        <div className="hero-content" ref={headlineRef}>
          <h1>{headline}</h1>
        </div>
        <div className="sticky-cards">
          <div className="card card-front" ref={frontCardRef}>
            <h3>Start Where You Are</h3>
            <span>Begin gently</span>
            <p>Every journey starts with a moment to breathe and be heard.</p>
            <div className="icon" aria-hidden="true">{"\u2193"}</div>
          </div>
          {cards.map((card, index) => (
            <div
              className={`card card-back card-back-${index + 1}`}
              key={card.title}
              ref={(element) => {
                if (element) backCardsRef.current[index] = element;
              }}
            >
              <h3>{card.title}</h3>
              <div className="icon" aria-hidden="true">{card.icon}</div>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="about">
        <h3>{closingText}</h3>
      </section>
    </div>
  );
}

