"use client";

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GooeyButton } from './GooeyButton'
import styles from './HeroTunnel.module.css'

gsap.registerPlugin(ScrollTrigger)

export interface HeroTunnelProps {
  /** First line of the centered hero headline. */
  headingTop?: string
  /** Second line of the centered hero headline. */
  headingBottom?: string
  /** Label for the primary liquid gooey CTA button. */
  primaryLabel?: string
  /** Destination URL/hash for the primary CTA button. */
  primaryHref?: string
  /** Label for the secondary liquid gooey CTA button. */
  secondaryLabel?: string
  /** Destination URL/hash for the secondary CTA button. */
  secondaryHref?: string
  /** Accent fill color of the 3D tunnel wall typography. */
  wallColor?: string
  /** Render a compact non-scrolling frame inside catalog thumbnails. */
  preview?: boolean
  /** Optional class applied to the outer wrapper. */
  className?: string
}

function TopWallSvg({ color }: { color: string }) {
  return (
    <svg className={styles.wallSvg} viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
      <text
        x="500"
        y="196"
        textAnchor="middle"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="230"
        letterSpacing="-10"
      >
        LEONARDO
      </text>
      <text
        x="500"
        y="478"
        textAnchor="middle"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="365"
        letterSpacing="-14"
      >
        .AI
      </text>
    </svg>
  )
}

function BottomWallSvg({ color }: { color: string }) {
  return (
    <svg className={styles.wallSvg} viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
      <text
        x="500"
        y="148"
        textAnchor="middle"
        textLength="760"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="175"
        letterSpacing="-4"
      >
        YOURS
      </text>
      <text
        x="500"
        y="470"
        textAnchor="middle"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="330"
        letterSpacing="-12"
      >
        TO CREATE
      </text>
    </svg>
  )
}

function LeftWallSvg({ color }: { color: string }) {
  return (
    <svg className={styles.wallSvg} viewBox="0 0 500 1000" preserveAspectRatio="none" aria-hidden="true">
      <text
        x="250"
        y="300"
        textAnchor="middle"
        textLength="480"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="280"
        letterSpacing="-6"
      >
        YOUR
      </text>
      <text
        x="250"
        y="935"
        textAnchor="middle"
        textLength="500"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="700"
        letterSpacing="-18"
      >
        IDEAS
      </text>
    </svg>
  )
}

function RightWallSvg({ color }: { color: string }) {
  return (
    <svg className={styles.wallSvg} viewBox="0 0 500 1000" preserveAspectRatio="none" aria-hidden="true">
      <text
        x="250"
        y="300"
        textAnchor="middle"
        textLength="480"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="280"
        letterSpacing="-6"
      >
        YOUR
      </text>
      <text
        x="250"
        y="935"
        textAnchor="middle"
        textLength="480"
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize="680"
        letterSpacing="-12"
      >
        TOOLS
      </text>
    </svg>
  )
}

function MobileStackedWords({ color }: { color: string }) {
  return (
    <div className={styles.mobileWords} aria-hidden="true">
      <svg className={styles.mobileWordSvg} viewBox="0 0 400 110">
        <g transform="skewX(-8) translate(16, 0)">
          <text
            x="185"
            y="34"
            textAnchor="middle"
            fill={color}
            fontFamily="var(--font-leo-sans)"
            fontWeight="900"
            fontSize="30"
          >
            YOUR
          </text>
          <text
            x="185"
            y="102"
            textAnchor="middle"
            textLength="340"
            lengthAdjust="spacingAndGlyphs"
            fill={color}
            fontFamily="var(--font-leo-sans)"
            fontWeight="900"
            fontSize="78"
          >
            IDEAS
          </text>
        </g>
      </svg>

      <svg className={styles.mobileWordSvg} viewBox="0 0 400 110">
        <g transform="skewX(8) translate(-16, 0)">
          <text
            x="215"
            y="34"
            textAnchor="middle"
            fill={color}
            fontFamily="var(--font-leo-sans)"
            fontWeight="900"
            fontSize="30"
          >
            YOUR
          </text>
          <text
            x="215"
            y="102"
            textAnchor="middle"
            textLength="340"
            lengthAdjust="spacingAndGlyphs"
            fill={color}
            fontFamily="var(--font-leo-sans)"
            fontWeight="900"
            fontSize="78"
          >
            TOOLS
          </text>
        </g>
      </svg>

      <svg className={styles.mobileWordSvg} viewBox="0 0 400 115">
        <text
          x="200"
          y="34"
          textAnchor="middle"
          fill={color}
          fontFamily="var(--font-leo-sans)"
          fontWeight="900"
          fontSize="30"
        >
          YOURS
        </text>
        <text
          x="200"
          y="104"
          textAnchor="middle"
          textLength="370"
          lengthAdjust="spacingAndGlyphs"
          fill={color}
          fontFamily="var(--font-leo-sans)"
          fontWeight="900"
          fontSize="72"
        >
          TO CREATE
        </text>
      </svg>
    </div>
  )
}

/**
 * Leonardo.ai homepage hero: 4-wall 3D perspective tunnel with scroll-driven vortex fly-through,
 * pinned center typography and liquid gooey CTA buttons.
 */
export function HeroTunnel({
  headingTop = 'THE CREATOR-FIRST',
  headingBottom = 'GENERATIVE AI PLATFORM',
  primaryLabel = 'Start now',
  primaryHref = '#start',
  secondaryLabel = 'Developer API',
  secondaryHref = '#api',
  wallColor = '#6E60EE',
  preview = false,
  className = '',
}: HeroTunnelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const tunnelFadeRef = useRef<HTMLDivElement>(null)
  const wallsRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (preview) return
    const wrapper = wrapperRef.current
    const tunnelFade = tunnelFadeRef.current
    const walls = wallsRef.current
    const content = contentRef.current
    if (!wrapper || !tunnelFade || !walls || !content) return

    const scroller = wrapper.closest<HTMLElement>('[data-shell-scroll]') ?? undefined
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          scroller,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      })

      // Phase 1: 3D purple tunnel scales toward viewer & spins counter-clockwise on preserve-3d stage,
      // while opacity fades on outer wrapper so preserve-3d is never flattened by Blink grouping.
      tl.fromTo(
        walls,
        { scale: 1, rotateZ: 0 },
        { scale: 5.2, rotateZ: -50, ease: 'power2.in', duration: 0.42 },
        0,
      )

      tl.fromTo(
        tunnelFade,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in', duration: 0.42 },
        0,
      )

      // Phase 2: Center pinned headline & CTA buttons fade down as user exits hero
      tl.to(
        content,
        { opacity: 0, scale: 0.94, duration: 0.22, ease: 'power2.inOut' },
        0.74,
      )
    })

    ScrollTrigger.refresh()

    return () => {
      mm.revert()
    }
  }, [preview])

  return (
    <div
      ref={wrapperRef}
      className={`${styles.heroWrapper} ${preview ? styles.previewWrapper : ''} ${className}`.trim()}
      data-surface="hero"
      id="top"
    >
      <div className={styles.stickyFrame}>
        <section className={styles.section} aria-label="Hero">
          <MobileStackedWords color={wallColor} />

          <div ref={tunnelFadeRef} className={styles.tunnelFade}>
            <div className={styles.perspectiveContainer}>
              <div ref={wallsRef} className={styles.walls}>
                <div className={`${styles.wall} ${styles.wallTop}`}>
                  <TopWallSvg color={wallColor} />
                </div>
                <div className={`${styles.wall} ${styles.wallBottom}`}>
                  <BottomWallSvg color={wallColor} />
                </div>
                <div className={`${styles.wall} ${styles.wallLeft}`}>
                  <LeftWallSvg color={wallColor} />
                </div>
                <div className={`${styles.wall} ${styles.wallRight}`}>
                  <RightWallSvg color={wallColor} />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contentSharedWrapper}>
            <div ref={contentRef} className={styles.contentShared}>
              <p className={styles.inspiredFrom}>Inspired from the Leonardo-ai</p>
              <h1 className={styles.heading}>
                <span className={styles.headingLine}>{headingTop}</span>
                <br />
                <span className={styles.headingLine}>{headingBottom}</span>
              </h1>


              <div className={styles.buttons}>
                <GooeyButton variant="primary" size="md" href={primaryHref}>
                  {primaryLabel}
                </GooeyButton>

                <span className={styles.desktopSecondaryBtn}>
                  <GooeyButton variant="secondary" size="md" href={secondaryHref}>
                    {secondaryLabel}
                  </GooeyButton>
                </span>
              </div>

              <a href={secondaryHref} className={styles.mobileDevLink}>
                {secondaryLabel}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default HeroTunnel
