"use client";

import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import styles from './CircularStatsCarousel.module.css'

export interface StatSlide {
  id: number
  label: string
  headline: string
  line1: string
  line2: string
  color: string
  headlineFontSize: number
  headlineTextLength?: number
  line1FontSize: number
  line2FontSize: number
}

export interface CircularStatsCarouselProps {
  /** Automatically rotate to the next face on an interval. */
  autoPlay?: boolean
  /** Interval between automatic rotations in milliseconds. */
  intervalMs?: number
  /** Compact non-overflowing presentation for catalog preview cards. */
  preview?: boolean
  /** Optional class applied to the outer section. */
  className?: string
}

const STAT_SLIDES: StatSlide[] = [
  {
    id: 1,
    label: '4B+ Media Assets Generated',
    headline: '4B+',
    line1: 'MEDIA ASSETS',
    line2: 'GENERATED',
    color: '#33D0FF',
    headlineFontSize: 430,
    line1FontSize: 96,
    line2FontSize: 128,
  },
  {
    id: 2,
    label: '16 Industries Empowered',
    headline: '16',
    line1: 'INDUSTRIES',
    line2: 'EMPOWERED',
    color: '#FFC533',
    headlineFontSize: 410,
    headlineTextLength: 440,
    line1FontSize: 112,
    line2FontSize: 118,
  },
  {
    id: 3,
    label: '235 Countries and Territories',
    headline: '235',
    line1: 'COUNTRIES',
    line2: 'AND TERRITORIES',
    color: '#03E65B',
    headlineFontSize: 430,
    line1FontSize: 115,
    line2FontSize: 82,
  },
  {
    id: 4,
    label: '80+ Gen AI Models Integrated',
    headline: '80+',
    line1: 'GEN AI MODELS',
    line2: 'INTEGRATED',
    color: '#FF3386',
    headlineFontSize: 430,
    line1FontSize: 94,
    line2FontSize: 116,
  },
]

const FACE_COUNT = 6
const FACE_ANGLE = 360 / FACE_COUNT // 60deg per hexagonal face
const INITIAL_CENTER_SLIDE = 3 // Start on Slide 4 ("80+") flanked by "235" (left) and "4B+" (right)

function mod(n: number, m: number): number {
  return ((n % m) + m) % m
}

function StatCardSvg({ slide }: { slide: StatSlide }) {
  return (
    <svg
      className={styles.slideSvg}
      viewBox="0 0 628 580"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={slide.label}
    >
      <text
        x="314"
        y="366"
        textAnchor="middle"
        textLength={slide.headlineTextLength ?? 600}
        lengthAdjust="spacingAndGlyphs"
        fill={slide.color}
        fontFamily="var(--font-condensed)"
        fontWeight="900"
        fontSize={slide.headlineFontSize}
        letterSpacing="10"
      >
        {slide.headline}
      </text>
      <text
        x="314"
        y="462"
        textAnchor="middle"
        textLength="584"
        lengthAdjust="spacingAndGlyphs"
        fill={slide.color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize={slide.line1FontSize}
        letterSpacing="-3"
      >
        {slide.line1}
      </text>
      <text
        x="314"
        y="558"
        textAnchor="middle"
        textLength="584"
        lengthAdjust="spacingAndGlyphs"
        fill={slide.color}
        fontFamily="var(--font-leo-sans)"
        fontWeight="900"
        fontSize={slide.line2FontSize}
        letterSpacing="-3"
      >
        {slide.line2}
      </text>
    </svg>
  )
}

/**
 * Inside-out CSS 3D hexagonal prism stats carousel matching Leonardo.ai's
 * concave rotational stats showcase (`235`, `80+`, `4B+`, `16`).
 */
export function CircularStatsCarousel({
  autoPlay = true,
  intervalMs = 3000,
  preview = false,
  className = '',
}: CircularStatsCarouselProps) {
  const hexagonRef = useRef<HTMLDivElement>(null)
  const rotStateRef = useRef({ deg: 0 })
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const dragRef = useRef({
    active: false,
    startX: 0,
    startDeg: 0,
    lastX: 0,
    velocityX: 0,
  })

  const [currentStep, setCurrentStep] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const applyRotation = useCallback((deg: number) => {
    rotStateRef.current.deg = deg
    if (hexagonRef.current) {
      hexagonRef.current.style.transform = `rotateY(${deg}deg)`
    }
    const nextStep = Math.round(deg / FACE_ANGLE)
    setCurrentStep((prev) => (prev === nextStep ? prev : nextStep))
  }, [])

  const animateToStep = useCallback(
    (targetStep: number, duration = 0.95) => {
      tweenRef.current?.kill()
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const targetDeg = targetStep * FACE_ANGLE

      if (reducedMotion) {
        applyRotation(targetDeg)
        return
      }

      tweenRef.current = gsap.to(rotStateRef.current, {
        deg: targetDeg,
        duration,
        ease: 'power3.out',
        onUpdate: () => {
          applyRotation(rotStateRef.current.deg)
        },
      })
    },
    [applyRotation],
  )

  // Stepped auto-rotation (paused while dragging, disabled, or under reduced motion)
  useEffect(() => {
    if (!autoPlay || isDragging) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    const timer = window.setInterval(() => {
      const nextStep = Math.round(rotStateRef.current.deg / FACE_ANGLE) + 1
      animateToStep(nextStep)
    }, Math.max(800, intervalMs))

    return () => window.clearInterval(timer)
  }, [autoPlay, intervalMs, isDragging, animateToStep])

  useEffect(() => {
    return () => {
      tweenRef.current?.kill()
    }
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    tweenRef.current?.kill()
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startDeg: rotStateRef.current.deg,
      lastX: e.clientX,
      velocityX: 0,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    dragRef.current.velocityX = e.clientX - dragRef.current.lastX
    dragRef.current.lastX = e.clientX

    const containerWidth = e.currentTarget.clientWidth || window.innerWidth
    // Dragging left (negative dx) rotates clockwise (+deg) so right slide moves into center
    const sensitivity = FACE_ANGLE / Math.max(220, containerWidth * 0.35)
    applyRotation(dragRef.current.startDeg - dx * sensitivity)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDragging(false)

    const dx = e.clientX - dragRef.current.startX
    const startStep = Math.round(dragRef.current.startDeg / FACE_ANGLE)
    const containerWidth = e.currentTarget.clientWidth || window.innerWidth
    const threshold = Math.max(35, containerWidth * 0.06)

    let targetStep = Math.round(rotStateRef.current.deg / FACE_ANGLE)
    if (targetStep === startStep) {
      if (dx < -threshold || dragRef.current.velocityX < -4) {
        targetStep = startStep + 1
      } else if (dx > threshold || dragRef.current.velocityX > 4) {
        targetStep = startStep - 1
      }
    }

    animateToStep(targetStep, 0.75)
  }

  const activeSlideIndex = mod(INITIAL_CENTER_SLIDE + currentStep, STAT_SLIDES.length)

  const goToSlide = (targetSlideIndex: number) => {
    const delta = mod(targetSlideIndex - activeSlideIndex, STAT_SLIDES.length)
    // Choose shortest angular path (-1, 0, +1, +2)
    const signedDelta = delta > 2 ? delta - STAT_SLIDES.length : delta
    animateToStep(currentStep + signedDelta, 0.85)
  }

  return (
    <section
      id="stats"
      className={`${styles.section} ${preview ? styles.previewSection : ''} ${className}`.trim()}
      aria-label="Platform scale statistics"
    >
      <div className={styles.carouselInner}>
        <div
          className={styles.root}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div ref={hexagonRef} className={styles.hexagon}>
            {Array.from({ length: FACE_COUNT }, (_, faceIdx) => {
              // Face 3 sits at 180deg (center) at step 0; map relative offset [-2..+3] continuously
              let rel = mod(3 - faceIdx - currentStep, FACE_COUNT)
              if (rel > 3) rel -= FACE_COUNT

              const slideIndex = mod(INITIAL_CENTER_SLIDE + currentStep + rel, STAT_SLIDES.length)
              const slide = STAT_SLIDES[slideIndex]
              const angle = faceIdx * FACE_ANGLE

              return (
                <div
                  key={faceIdx}
                  className={styles.side}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(var(--apothem)) rotateY(180deg)`,
                  }}
                >
                  <div className={styles.slideFrame}>
                    <StatCardSvg slide={slide} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className={styles.paginationBullets} role="tablist" aria-label="Stats carousel slides">
        {STAT_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlideIndex
          const dist = Math.min(
            mod(idx - activeSlideIndex, STAT_SLIDES.length),
            mod(activeSlideIndex - idx, STAT_SLIDES.length),
          )
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${idx + 1}`}
              data-distance={dist}
              className={`${styles.paginationBullet} ${isActive ? styles.paginationBulletActive : ''}`}
              onClick={() => goToSlide(idx)}
            />
          )
        })}
      </div>
    </section>
  )
}

export default CircularStatsCarousel
