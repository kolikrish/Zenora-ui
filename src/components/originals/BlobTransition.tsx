"use client"

import React, { useState, useRef, useEffect } from "react"
import gsap from "gsap"

/**
 * BlobTransition Component
 * 
 * Recreates Barba.js + GSAP multi-layered overlay transition in a single self-contained React component.
 * Features:
 * - GSAP timeline staggered wipe transitions
 * - Dynamic page state switching during transition overlay cover
 * - Embedded scoped styles matching original design system
 */

const PAGES = {
  home: {
    title: "Home",
    heading: "Inventive Agency",
    description: "Why an inventive agency? · Why not a creative agency?",
    bgColor: "#FBE8CE",
  },
  about: {
    title: "About",
    heading: "Inventive Agency",
    description: "Why an inventive agency? · Why not a creative agency?",
    bgColor: "#F7DB91",
  },
  contact: {
    title: "Contact",
    heading: "Inventive Agency",
    description: "Why an inventive agency? · Why not a creative agency?",
    bgColor: "#B7BDF7",
  },
} as const

type PageKey = keyof typeof PAGES

const DEFAULT_WIPE_COLORS = [
  "#1c1d45", // wrapper-1 (z-index 10)
  "#373a8a", // wrapper-2 (z-index 9)
  "#5C61E6", // wrapper-3 (z-index 8) - requested color
  "#9094f0", // wrapper-4 (z-index 7)
  "#cdd0f9", // wrapper-5 (z-index 6)
]

export interface BlobTransitionProps {
  colors?: string[]
  className?: string
  isStandalone?: boolean
}

export const BlobTransition: React.FC<BlobTransitionProps> = ({
  colors = DEFAULT_WIPE_COLORS,
  className = "",
  isStandalone = false,
}) => {
  const [currentPage, setCurrentPage] = useState<PageKey>("home")
  const wipesRef = useRef<HTMLDivElement[]>([])
  const isAnimating = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (wipesRef.current.length > 0) {
        gsap.set(wipesRef.current, { y: "100%" })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const handleNavigation = (targetPage: PageKey) => {
    if (targetPage === currentPage || isAnimating.current) return

    isAnimating.current = true

    const tl = gsap.timeline()

    // 1. Transition In: Slide wipes up from bottom (y: 100% -> 0%)
    tl.to(wipesRef.current, {
      y: "0%",
      duration: 1.2,
      stagger: {
        amount: 0.5,
        from: "start",
      },
      ease: "power3.inOut",
      onComplete: () => {
        setCurrentPage(targetPage)
      },
    })

    // 2. Transition Out: Slide wipes up off-screen (y: 0% -> -100%)
    tl.to(wipesRef.current, {
      y: "-100%",
      duration: 1,
      stagger: {
        amount: 0.5,
        from: "start",
      },
      ease: "power4.inOut",
      onComplete: () => {
        gsap.set(wipesRef.current, { y: "100%" })
        isAnimating.current = false
      },
    })
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden transition-app-container ${!isStandalone ? "is-preview" : ""} ${className}`}
      style={{
        height: isStandalone ? "100vh" : "100%",
        minHeight: isStandalone ? "100vh" : "600px",
      }}
    >
      <style>{`
        .transition-app-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          font-family: Arial, Helvetica, sans-serif;
        }

        .transition-app-container .page {
          width: 100%;
          height: ${!isStandalone ? "100%" : "100vh"};
          min-height: ${!isStandalone ? "600px" : "100vh"};
          position: absolute;
          inset: 0;
          overflow-x: hidden;
        }

        .transition-app-container nav {
          position: ${!isStandalone ? "absolute" : "fixed"};
          top: 0;
          left: 0;
          right: 0;
          z-index: ${!isStandalone ? "10" : "999"};
          width: 100%;
          height: ${!isStandalone ? "60px" : "10vh"};
          min-height: 120px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4vw;
        }

        .transition-app-container #nav-left {
          cursor: pointer;
          font-size: ${!isStandalone ? "1.2rem" : "clamp(1.2rem, 1.8vw, 2.2rem)"};
          font-weight: bold;
          font-style: italic;
          text-transform: uppercase;
          color: #111;
        }

        .transition-app-container #nav-center {
          display: flex;
          align-items: center;
          gap: ${!isStandalone ? "1.5rem" : "2.5vw"};
        }

        .transition-app-container .nav-btn {
          background: transparent;
          border: none;
          outline: none;
          cursor: pointer;
          color: #111;
          font-size: ${!isStandalone ? "1.1rem" : "clamp(1rem, 2vw, 1.6rem)"};
          font-family: poppins, Arial, Helvetica, sans-serif;
          transition: opacity 0.2s ease;
          padding: 0;
        }

        .transition-app-container .nav-btn.active {
          font-weight: bold;
          text-decoration: underline;
        }

        .transition-app-container h2 {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: ${!isStandalone ? "clamp(3rem, 10vw, 7rem)" : "clamp(4rem, 13vw, 15vw)"};
          font-family: fantasy, Arial, Helvetica, sans-serif;
          white-space: nowrap;
          color: #111;
          text-transform: uppercase;
          user-select: none;
        }

        .transition-app-container .transition-overlay {
          width: 100%;
          height: 100%;
          position: ${!isStandalone ? "absolute" : "fixed"};
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          touch-action: none;
        }

        .transition-app-container .transition-overlay > div {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          will-change: transform;
        }

      `}</style>

      {/* Multi-layered transition wipe layers */}
      <div className="transition-overlay">
        {colors.map((color, index) => (
          <div
            key={index}
            ref={(el) => {
              if (el) wipesRef.current[index] = el
            }}
            style={{
              backgroundColor: color,
              zIndex: 10 - index,
            }}
          />
        ))}
      </div>

      {/* Navigation Bar */}
      <nav>
        <div id="nav-left" onClick={() => handleNavigation("home")}>Studio</div>
        <div id="nav-center">
          {(Object.keys(PAGES) as PageKey[]).map((key) => (
            <button
              key={key}
              className={`nav-btn ${currentPage === key ? "active" : ""}`}
              onClick={() => handleNavigation(key)}
            >
              {PAGES[key].title}
            </button>
          ))}
        </div>

        <div className="nav-right"></div>
      </nav>

      {/* Current Active Page */}
      <div
        className="page"
        style={{ backgroundColor: PAGES[currentPage].bgColor }}
      >
        <h2>{PAGES[currentPage].heading}</h2>
      </div>
    </div>
  )
}

export default BlobTransition

