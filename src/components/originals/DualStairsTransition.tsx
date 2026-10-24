"use client"

import React, { useState, useRef, useEffect } from "react"
import gsap from "gsap"

/**
 * DualstairTransition Component
 * 
 * Features:
 * - GSAP dual stair transition animation (staggered from center)
 * - Dynamic page switching with photographic mask backgrounds
 * - Distinct editorial content alignments for each page
 * - Embedded CSS & Tailwind compatible styles in a single standalone file
 */

const PAGES = {
  index: {
    title: "Home",
    badge: "01 / ARCHITECTURE",
    desc: "Sculpted monolithic forms defined by natural light and structural minimalism.",
    image: "/mask-page-transition/one.jpg",
    align: "bottom-left",
  },
  about: {
    title: "About",
    badge: "02 / PHILOSOPHY",
    desc: "Balancing timeless craftsmanship with progressive architectural innovation.",
    image: "/mask-page-transition/Two.jpg",
    align: "top-right",
  },
  gallery: {
    title: "Gallery",
    badge: "03 / PERSPECTIVES",
    desc: "Immersive captures exploring rhythm, raw texture, and elevated materiality.",
    image: "/mask-page-transition/Three.jpg",
    align: "bottom-right",
  },
  contact: {
    title: "Contact",
    badge: "04 / COLLABORATE",
    desc: "Engage our global studio for commissions, exhibitions, and visionary spatial concepts.",
    image: "/mask-page-transition/four.jpg",
    align: "top-left",
  },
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
    // Preload all page background images so transitions are instant
    Object.values(PAGES).forEach((p) => {
      const img = new Image()
      img.src = p.image
    })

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
      style={{
        height: isStandalone ? "100vh" : "100%",
        minHeight: isStandalone ? "100vh" : "600px",
      }}
    >
      {/* Background Image Layer */}
      <div
        className="dual-stairs-bg-layer"
        style={{
          backgroundImage: `url(${currentPage.image})`,
        }}
      />
      <div className="dual-stairs-scrim" />

      {/* Embedded Scoped Styles */}
      <style>{`
        .dual-stairs-app-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          font-family: var(--font-sans, Arial, Helvetica, sans-serif);
          user-select: none;
          background-color: #0d0f12;
        }

        .dual-stairs-app-container .dual-stairs-bg-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          z-index: 1;
        }

        .dual-stairs-app-container .dual-stairs-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.55) 0%,
            rgba(0, 0, 0, 0.25) 35%,
            rgba(0, 0, 0, 0.45) 70%,
            rgba(0, 0, 0, 0.75) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        .dual-stairs-app-container .dual-stairs-container {
          width: 100%;
          height: ${!isStandalone ? "100%" : "100vh"};
          min-height: ${!isStandalone ? "600px" : "100vh"};
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 5;
          pointer-events: none;
        }

        .dual-stairs-app-container .dual-stairs-content-card {
          position: absolute;
          display: flex;
          flex-direction: column;
          max-width: min(90vw, 560px);
          pointer-events: auto;
        }

        /* Editorial Distinct Alignments */
        .dual-stairs-app-container .align-bottom-left {
          left: clamp(24px, 5vw, 64px);
          bottom: clamp(32px, 8vh, 72px);
          top: auto;
          right: auto;
          align-items: flex-start;
          text-align: left;
        }

        .dual-stairs-app-container .align-top-right {
          right: clamp(24px, 5vw, 64px);
          top: clamp(80px, 15vh, 120px);
          left: auto;
          bottom: auto;
          align-items: flex-end;
          text-align: right;
        }

        .dual-stairs-app-container .align-bottom-right {
          right: clamp(24px, 5vw, 64px);
          bottom: clamp(32px, 8vh, 72px);
          top: auto;
          left: auto;
          align-items: flex-end;
          text-align: right;
        }

        .dual-stairs-app-container .align-top-left {
          left: clamp(24px, 5vw, 64px);
          top: clamp(80px, 15vh, 120px);
          right: auto;
          bottom: auto;
          align-items: flex-start;
          text-align: left;
        }

        .dual-stairs-app-container .dual-stairs-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          font-size: clamp(0.68rem, 0.8vw, 0.78rem);
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
        }

        .dual-stairs-app-container .dual-stairs-heading {
          margin: 0;
          font-size: ${!isStandalone ? "clamp(2.5rem, 7vw, 5.5rem)" : "clamp(3.5rem, 9vw, 8rem)"};
          font-weight: 900;
          line-height: 0.95;
          text-transform: uppercase;
          letter-spacing: -0.04em;
          color: #ffffff;
          text-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
        }

        .dual-stairs-app-container .dual-stairs-desc {
          margin: 14px 0 0 0;
          font-size: ${!isStandalone ? "clamp(0.85rem, 1.2vw, 1.05rem)" : "clamp(0.95rem, 1.4vw, 1.25rem)"};
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.85);
          max-width: 440px;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
          font-weight: 400;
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
          background: linear-gradient(to bottom, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
        }

        .dual-stairs-app-container .dual-stairs-nav-left {
          cursor: pointer;
          font-size: ${!isStandalone ? "1.2rem" : "clamp(1.2rem, 1.8vw, 2.2rem)"};
          font-weight: 800;
          letter-spacing: -0.02em;
          text-transform: capitalize;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
          transition: opacity 0.2s ease;
        }

        .dual-stairs-app-container .dual-stairs-nav-left:hover {
          opacity: 0.85;
        }

        .dual-stairs-app-container .dual-stairs-nav-right {
          display: flex;
          align-items: center;
          gap: ${!isStandalone ? "1.2rem" : "2vw"};
        }

        .dual-stairs-app-container .dual-stairs-nav-link {
          background: none;
          border: none;
          outline: none;
          cursor: pointer;
          text-decoration: none;
          color: #ffffff;
          font-size: ${!isStandalone ? "0.95rem" : "clamp(1rem, 1.5vw, 1.6rem)"};
          font-family: inherit;
          transition: all 0.2s ease;
          padding: 4px 10px;
          border-radius: 9999px;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        }

        .dual-stairs-app-container .dual-stairs-nav-link:hover {
          background: rgba(255, 255, 255, 0.12);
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
        <div className="dual-stairs-nav-left" onClick={() => handlePageChange("index")}>
          Zenora
        </div>
        <div className="dual-stairs-nav-right">
          {(Object.keys(PAGES) as PageKey[]).map((pageKey) => (
            <button
              key={pageKey}
              onClick={() => handlePageChange(pageKey)}
              className="dual-stairs-nav-link"
              style={{
                fontWeight: activePage === pageKey ? "bold" : "normal",
                opacity: activePage === pageKey ? 1 : 0.7,
                background: activePage === pageKey ? "rgba(255, 255, 255, 0.15)" : "transparent",
              }}
            >
              {PAGES[pageKey].title}
            </button>
          ))}
        </div>
      </nav>

      {/* Page Content */}
      <div className="dual-stairs-container">
        <div className={`dual-stairs-content-card align-${currentPage.align}`}>
          <span className="dual-stairs-badge">{currentPage.badge}</span>
          <h2 className="dual-stairs-heading">{currentPage.title}</h2>
          <p className="dual-stairs-desc">{currentPage.desc}</p>
        </div>
      </div>
    </div>
  )
}

export const DualStairsTransition = DualstairTransition
export default DualstairTransition
