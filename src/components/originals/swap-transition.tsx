"use client"

import React, { useState, useRef, useLayoutEffect } from "react"
import gsap from "gsap"

const PAGES = [
  {
    id: "home",
    title: "Index",
    heading: "Home",
    color: "rgb(136, 225, 255)",
    textColor: "#0b0b0b",
    subtitle: "Creative Motion & Seamless Page Transitions",
    description: "Experience fluid 3D swap & scale transitions powered by GSAP and React.",
  },
  {
    id: "about",
    title: "About",
    heading: "About",
    color: "rgb(107, 131, 241)",
    textColor: "#ffffff",
    subtitle: "Crafting High-Performance Web Animations",
    description: "Designing modern digital experiences with elegance, speed, and precision.",
  },
  {
    id: "contact",
    title: "Contact",
    heading: "Contact",
    color: "rgb(123, 94, 253)",
    textColor: "#ffffff",
    subtitle: "Let's Build Something Extraordinary Together",
    description: "Reach out to start a conversation or collaborate on your next big project.",
  },
]

export interface SwapTransitionProps {
  isStandalone?: boolean
  className?: string
}

export const SwapTransition: React.FC<SwapTransitionProps> = ({
  isStandalone = false,
  className = "",
}) => {
  const isPreview = !isStandalone;
  const [activePageId, setActivePageId] = useState("home")
  const [nextPageId, setNextPageId] = useState<string | null>(null)

  const currentContainerRef = useRef<HTMLDivElement>(null)
  const nextContainerRef = useRef<HTMLDivElement>(null)
  const isAnimating = useRef(false)

  const handleNavigate = (targetId: string) => {
    if (targetId === activePageId || isAnimating.current) return
    isAnimating.current = true
    setNextPageId(targetId)
  }

  useLayoutEffect(() => {
    if (!nextPageId) return

    const currentEl = currentContainerRef.current
    const nextEl = nextContainerRef.current

    if (!currentEl || !nextEl) return

    const masterTl = gsap.timeline({
      onComplete: () => {
        setActivePageId(nextPageId)
        setNextPageId(null)
        isAnimating.current = false
        if (currentEl) {
          gsap.set(currentEl, { clearProps: "all" })
        }
      },
    })

    // 1. Scale Out timeline (Current Container)
    const outTl = gsap.timeline()
    outTl.to(currentEl, {
      scale: 0.7,
      duration: 1.1,
      ease: "power3.inOut",
    })
    outTl.to(currentEl, {
      xPercent: -100,
      duration: 1.1,
      ease: "power4.inOut",
    })

    // 2. Scale In timeline (Next Container)
    const inTl = gsap.timeline()
    gsap.set(nextEl, {
      scale: 0.7,
      xPercent: 100,
    })
    inTl.to(
      nextEl,
      {
        scale: 1,
        delay: 0.5,
        duration: 1,
        ease: "power3.inOut",
      },
      "0"
    )
    inTl.to(
      nextEl,
      {
        xPercent: 0,
        duration: 1,
        ease: "power3.inOut",
      },
      "0"
    )

    // Run Scale Out then Scale In sequentially (exact Barba swap behavior)
    masterTl.add(outTl).add(inTl)

    return () => {
      masterTl.kill()
    }
  }, [nextPageId])

  const activePageData = PAGES.find((p) => p.id === activePageId)
  const nextPageData = PAGES.find((p) => p.id === nextPageId)

  return (
    <div
      className={`swap-wrapper ${isPreview ? "is-preview" : ""} ${className}`}
      data-barba="wrapper"
    >
      {/* Embedded Styles Scoped by .swap-wrapper */}
      <style>{`
        .swap-wrapper {
          position: ${isPreview ? "relative" : "relative"};
          width: ${isPreview ? "100%" : "100vw"};
          height: ${isPreview ? "100%" : "100vh"};
          min-height: ${isPreview ? "500px" : "100vh"};
          overflow: hidden;
          background-color: #0b0b0b;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .swap-wrapper .page {
          width: 100%;
          height: 100%;
          min-height: ${isPreview ? "500px" : "100vh"};
          position: relative;
          overflow-x: hidden;
        }

        .swap-wrapper .page-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transform-origin: center center;
          will-change: transform;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .swap-wrapper .page-container[data-barba-namespace="home"] {
          background-color: rgb(136, 225, 255);
        }

        .swap-wrapper .page-container[data-barba-namespace="about"] {
          background-color: rgb(107, 131, 241);
        }

        .swap-wrapper .page-container[data-barba-namespace="contact"] {
          background-color: rgb(123, 94, 253);
        }

        .swap-wrapper nav {
          position: ${isPreview ? "absolute" : "fixed"};
          top: 0;
          left: 0;
          right: 0;
          z-index: ${isPreview ? "10" : "99"};
          width: 100%;
          height: ${isPreview ? "60px" : "10vh"};
          min-height: 50px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4vw;
          pointer-events: auto;
        }

        .swap-wrapper #nav-left {
          cursor: pointer;
          font-size: ${isPreview ? "1.2rem" : "clamp(1.2rem, 1.8vw, 2.2rem)"};
          font-weight: bold;
          color: #fff;
          letter-spacing: -0.02em;
          user-select: none;
          transition: opacity 0.2s ease;
        }

        .swap-wrapper #nav-left:hover {
          opacity: 0.8;
        }

        .swap-wrapper #nav-right {
          display: flex;
          align-items: center;
          gap: ${isPreview ? "1.2rem" : "clamp(1.5rem, 3vw, 3rem)"};
        }

        .swap-wrapper #nav-right button {
          background: none;
          border: none;
          cursor: pointer;
          color: #fff;
          font-size: ${isPreview ? "0.95rem" : "clamp(1rem, 1.5vw, 1.6rem)"};
          font-family: inherit;
          text-decoration: none;
          position: relative;
          padding: 0.3rem 0;
          opacity: 0.75;
          transition: opacity 0.3s ease, transform 0.2s ease;
        }

        .swap-wrapper #nav-right button:hover {
          opacity: 1;
          transform: translateY(-1px);
        }

        .swap-wrapper #nav-right button.active {
          opacity: 1;
          font-weight: 600;
        }

        .swap-wrapper #nav-right button.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: #fff;
          border-radius: 2px;
        }

        .swap-wrapper h2 {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: ${isPreview ? "clamp(3rem, 10vw, 7rem)" : "clamp(4rem, 15vw, 18rem)"};
          font-family: Arial, Helvetica, sans-serif;
          white-space: nowrap;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: -0.05em;
          opacity: 0.95;
          pointer-events: none;
          line-height: 1;
        }

        .swap-wrapper .subtitle {
          position: absolute;
          bottom: ${isPreview ? "8vh" : "12vh"};
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255, 255, 255, 0.9);
          font-size: ${isPreview ? "clamp(0.75rem, 1.2vw, 1.1rem)" : "clamp(0.9rem, 1.4vw, 1.4rem)"};
          font-weight: 400;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          text-align: center;
          width: 90%;
          max-width: 600px;
          pointer-events: none;
        }
      `}</style>

      {/* Global Fixed Navigation */}
      <nav>
        <div id="nav-left" onClick={() => handleNavigate("home")}>
          Zenora
        </div>
        <div id="nav-right">
          {PAGES.map((page) => (
            <button
              key={page.id}
              onClick={() => handleNavigate(page.id)}
              className={
                (nextPageId ? nextPageId : activePageId) === page.id
                  ? "active"
                  : ""
              }
            >
              {page.title}
            </button>
          ))}
        </div>
      </nav>

      {/* Page Wrapper */}
      <div className="page">
        {/* Active Page Container */}
        {activePageData && (
          <div
            key={activePageData.id}
            ref={currentContainerRef}
            className="page-container"
            data-barba="container"
            data-barba-namespace={activePageData.id}
          >
            <h2>{activePageData.heading}</h2>
            <div className="subtitle">{activePageData.subtitle}</div>
          </div>
        )}

        {/* Incoming Page Container (during transition) */}
        {nextPageData && (
          <div
            key={nextPageData.id}
            ref={nextContainerRef}
            className="page-container"
            data-barba="container"
            data-barba-namespace={nextPageData.id}
          >
            <h2>{nextPageData.heading}</h2>
            <div className="subtitle">{nextPageData.subtitle}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SwapTransition

