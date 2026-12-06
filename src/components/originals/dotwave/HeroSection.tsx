import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { HeroCanvas } from './HeroCanvas';
import styles from './HeroSection.module.css';

export type HeroSectionProps = {
  autoPlay?: boolean;
};

export const HeroSection: React.FC<HeroSectionProps> = ({ autoPlay = true }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (!autoPlay || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(`.${styles.heroTitle} .${styles.lineInner}`, { yPercent: 140 });
      gsap.set(`.${styles.heroEyebrow}, .${styles.heroSub}`, {
        opacity: 0,
        y: 20,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.to(`.${styles.heroEyebrow}`, { opacity: 1, y: 0, duration: 0.7 })
        .to(
          `.${styles.heroTitle} .${styles.lineInner}`,
          {
            yPercent: 0,
            duration: 1.15,
            ease: 'power4.out',
            stagger: 0.09,
          },
          0.05
        )
        .to(`.${styles.heroSub}`, { opacity: 1, y: 0, duration: 0.8 }, 0.45);
    }, sectionRef);

    return () => ctx.revert();
  }, [autoPlay, reducedMotion]);

  return (
    <section className={styles.hero} id="top" ref={sectionRef} aria-label="Introduction">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={`${styles.monoLabel} ${styles.heroEyebrow}`}>Creative studio</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.line}>
              <span className={styles.lineInner}>Ideas in motion.</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner}>Built to inspire.</span>
            </span>
          </h1>
          <p className={styles.heroSub}>
            We design and build memorable digital experiences that turn ambitious ideas
            into brands, products, and experiences people love to use.
          </p>
        </div>
      </div>
      <HeroCanvas autoPlay={autoPlay} />
    </section>
  );
};

