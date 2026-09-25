"use client"

import React, { useState, useRef, useEffect } from "react"
import gsap from "gsap"

/**
 * DualstairTransition Component
 * 
 * Features:
 * - GSAP dual stair transition animation (staggered from center)
 * - Identical logic & timing to Barba.js implementation
 * - Embedded CSS & Tailwind compatible styles in a single file
 */

const PAGES = {
  index: { title: "Home", bg: "#FFF574" },
  about: { title: "About", bg: "#AEEA94" },
  contact: { title: "Contact", bg: "#FCC6FF" },
} as const

type PageKey = keyof typeof PAGES

export interface DualstairTransitionProps {
  className?: string
  isStandalone?: boolean
}

export const DualstairTransition: React.FC<DualstairTransitionProps> = ({
  className = "",
  isStandalone = false,
}) => {
  const [activePage, setActivePage] = useState<PageKey>("index")
  const [isAnimating, setIsAnimating] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const stairTopRefs = useRef<(HTMLDivElement | null)[]>([])
  const stairBottomRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(stairTopRefs.current, { y: "-100%" })
      gsap.set(stairBottomRefs.current, { y: "100%" })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const handlePageChange = (targetPage: PageKey) => {
    if (targetPage === activePage || isAnimating) return

    setIsAnimating(true)

    const tl = gsap.timeline()

    // 1. Stairs Cover Screen (Stairs In)
    tl.to(
      stairTopRefs.current,
      {
        y: "0%",
        duration: 1.2,
        stagger: {
          amount: 0.5,
          from: "center",
        },
        ease: "power3.inOut",
      },
      "start"
    ).to(
      stairBottomRefs.current,
      {
        y: "0%",
        duration: 1.2,
        stagger: {
          amount: 0.5,
          from: "center",
        },
        ease: "power3.inOut",
      },
      "start"
    )

    // 2. Change Active Page State mid-way when screen is covered
    tl.call(() => {
      setActivePage(targetPage)
    })

    // 3. Stairs Retract (Stairs Out / Reveal)
    tl.to(
      stairTopRefs.current,
      {
        y: "-100%",
        duration: 1.1,
        stagger: {
          amount: 0.5,
          from: "center",
        },
        ease: "power3.inOut",
      },
      "reveal"
    ).to(
      stairBottomRefs.current,
      {
        y: "100%",
        duration: 1.1,
        stagger: {
          amount: 0.5,
          from: "center",
        },
        ease: "power3.inOut",
      },
      "reveal"
    )

    // 4. Reset animation flag
    tl.call(() => {
      setIsAnimating(false)
    })
  }

  const currentPage = PAGES[activePage]

  return (
    <div
      ref={containerRef}
      className={`dual-stairs-app-container ${!isStandalone ? "is-preview" : ""} ${className}`}
      style={{ backgroundColor: currentPage.bg, transition: "background-color 0.3s ease", height: isStandalone ? "100vh" : "100%", minHeight: isStandalone ? "100vh" : "600px" }}
    >
      {/* Embedded Scoped Styles */}
      <style>{`
        .dual-stairs-app-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          font-family: var(--font-sans, Arial, Helvetica, sans-serif);
          user-select: none;
        }

        .dual-stairs-app-container .dual-stairs-container {
          width: 100%;
          height: ${!isStandalone ? "100%" : "100vh"};
          min-height: ${!isStandalone ? "600px" : "100vh"};
          position: absolute;
          inset: 0;
          overflow-x: hidden;
        }

        .dual-stairs-app-container .dual-stairs-nav {
          position: ${!isStandalone ? "absolute" : "fixed"};
          top: 0;
          left: 0;
          right: 0;
          z-index: 999;
          width: 100%;
          height: ${!isStandalone ? "60px" : "10vh"};
          min-height: 50px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4vw;
        }

        .dual-stairs-app-container .dual-stairs-nav-left {
          cursor: pointer;
          font-size: ${!isStandalone ? "1.2rem" : "clamp(1.2rem, 1.8vw, 2.2rem)"};
          font-weight: bold;
          text-transform: capitalize;
          color: #111;
        }

        .dual-stairs-app-container .dual-stairs-nav-right {
          display: flex;
          align-items: center;
          gap: ${!isStandalone ? "1.5rem" : "2.5vw"};
        }

        .dual-stairs-app-container .dual-stairs-nav-link {
          background: none;
          border: none;
          outline: none;
          cursor: pointer;
          text-decoration: none;
          color: #111;
          font-size: ${!isStandalone ? "0.95rem" : "clamp(1rem, 1.5vw, 1.6rem)"};
          font-family: inherit;
          transition: opacity 0.2s ease;
          padding: 0;
        }

        .dual-stairs-app-container .dual-stairs-nav-link:hover {
          opacity: 0.8;
        }

        .dual-stairs-app-container .dual-stairs-heading {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: ${!isStandalone ? "clamp(3rem, 10vw, 7rem)" : "clamp(4rem, 13vw, 15vw)"};
          font-weight: 900;
          white-space: nowrap;
          color: #111;
          text-transform: uppercase;
          letter-spacing: -0.04em;
        }

        .dual-stairs-app-container .dual-stairs-transition {
          position: ${!isStandalone ? "absolute" : "fixed"};
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
        }

        .dual-stairs-app-container .dual-stairs-upper,
        .dual-stairs-app-container .dual-stairs-bottom {
          width: 100%;
          height: 50%;
          display: flex;
        }

        .dual-stairs-app-container .dual-stair-item {
          flex: 1;
          height: 100%;
          background: #6F00FF;
          will-change: transform;
        }
      `}</style>

      {/* Transition Overlay (Dual Stairs) */}
      <div className="dual-stairs-transition">
        {/* Upper Stair Row */}
        <div className="dual-stairs-upper">
          {[...Array(5)].map((_, i) => (
            <div
              key={`top-${i}`}
              ref={(el) => {
                stairTopRefs.current[i] = el
              }}
              className="dual-stair-item stair-top"
            />
          ))}
        </div>

        {/* Bottom Stair Row */}
        <div className="dual-stairs-bottom">
          {[...Array(5)].map((_, i) => (
            <div
              key={`bottom-${i}`}
              ref={(el) => {
                stairBottomRefs.current[i] = el
              }}
              className="dual-stair-item stair-bottom"
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="dual-stairs-nav">
        <div className="dual-stairs-nav-left" onClick={() => handlePageChange("index")}>Zenora</div>
        <div className="dual-stairs-nav-right">
          {(Object.keys(PAGES) as PageKey[]).map((pageKey) => (
            <button
              key={pageKey}
              onClick={() => handlePageChange(pageKey)}
              className="dual-stairs-nav-link"
              style={{
                fontWeight: activePage === pageKey ? "bold" : "normal",
                opacity: activePage === pageKey ? 1 : 0.7,
              }}
            >
              {PAGES[pageKey].title}
            </button>
          ))}
        </div>
      </nav>

      {/* Page Content */}
      <div className="dual-stairs-container">
        <h2 className="dual-stairs-heading">{currentPage.title}</h2>
      </div>
    </div>
  )
}

export default DualstairTransition
