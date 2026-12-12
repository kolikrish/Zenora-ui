"use client"

import React, { useState, useRef, useLayoutEffect } from "react"
import gsap from "gsap"

const PAGES = [
  {
    id: "home",
    title: "Home",
    heading: "Where aesthetics and functionality meet",
    color: "linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)",
    textColor: "#0b0b0b",
    subtitle: "Antara is a multidisciplinary design studio that shapes ideas through clever and simple design solutions with functionality at its core.",
    description: "We’re based in Guatemala but working worldwide. Partnering with local and international clients that value design just as much as we do.",
  },
  {
    id: "about",
    title: "About",
    heading: "Where ideas become experiences",
    color: "linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)",
    textColor: "#ffffff",
    subtitle: "We are an independent creative studio building thoughtful identities and digital experiences.",
    description: "Working across disciplines, we bring clarity and character to every collaboration.",
  },
  {
    id: "contact",
    title: "Contact",
    heading: "Good things start with a conversation",
    color: "linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%)",
    textColor: "#ffffff",
    subtitle: "Have a project in mind? We would love to hear what you are working on.",
    description: "Based in Guatemala, partnering with good people and ambitious ideas worldwide.",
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
    isAnimating.current = true;
    setNextPageId(targetId);
  }

  useLayoutEffect(() => {
    if (!nextPageId) return

    const currentEl = currentContainerRef.current
    const nextEl = nextContainerRef.current

    if (!currentEl || !nextEl) return

    gsap.set(currentEl, { xPercent: 0, scale: 1 });
    gsap.set(nextEl, { xPercent: 100, scale: 0.7, zIndex: 2 });

    const masterTl = gsap.timeline({
      onComplete: () => {
        gsap.set(nextEl, { clearProps: "all" });
        setActivePageId(nextPageId)
        setNextPageId(null)
        isAnimating.current = false
      },
    })

    masterTl
      .to(currentEl, {
      scale: 0.7,
      duration: 0.8,
      ease: "power3.inOut",
    })
    .to(currentEl, {
      xPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
    })
    .to(nextEl, {
        scale: 1,
        duration: 0.9,
        ease: "power3.inOut",
        xPercent: 0,
      }, "<0.25")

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
          isolation: isolate;
          z-index: 1;
        }

        .swap-wrapper .page-container[data-barba-namespace="home"] {
          background-image: linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%);
        }

        .swap-wrapper .page-container[data-barba-namespace="about"] {
          background-image: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
        }

        .swap-wrapper .page-container[data-barba-namespace="contact"] {
          background-image: linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%);
        }

        .swap-wrapper nav {
          position: ${isPreview ? "absolute" : "fixed"};
          top: 0;
          left: 0;
          right: 0;
          z-index: ${isPreview ? "10" : "99"};
          width: 100%;
          height: ${isPreview ? "60px" : "10vh"};
          min-height: 120px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4vw;
          pointer-events: auto;
        }

        .swap-wrapper #nav-left {
          cursor: pointer;
          font-size: ${isPreview ? "1.4rem" : "clamp(1.2rem, 1.8vw, 2.2rem)"};
          font-weight: light;
          font-style: italic;
          color: #fff;
          letter-spacing: -0.02em;
          user-select: none;
          transition: opacity 0.2s ease;
        }

        .swap-wrapper #nav-right {
          display: flex;
          align-items: center;
          gap: ${isPreview ? "2rem" : "clamp(1.5rem, 3vw, 3rem)"};
        }

        .swap-wrapper #nav-right button {
          background: none;
          border: none;
          cursor: pointer;
          color: #fff;
          font-size: ${isPreview ? "1.2rem" : "clamp(1rem, 1.5vw, 1.6rem)"};
          font-family: poppins, Arial, Helvetica, sans-serif;
          text-decoration: none;
          position: relative;
          padding: 0.3rem 0;
          opacity: 0.75;
          transition: opacity 0.3s ease, transform 0.2s ease;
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
          width: calc(100% - ${isPreview ? "3rem" : "16vw"});
          max-width: 13ch;
          margin: 0;
          font-size: ${isPreview ? "clamp(3.8rem, 11vw, 7.8rem)" : "clamp(4.5rem, 10.5vw, 12rem)"};
          font-family: "Bodoni Moda", "Didot", "Times New Roman", serif;
          font-weight: 400;
          white-space: normal;
          color: #ffffff;
          text-transform: capitalize;
          letter-spacing: -0.055em;
          opacity: 0.96;
          pointer-events: none;
          line-height: 0.84;
          text-align: center;
        }

        .swap-wrapper .subtitle {
          position: absolute;
          top: 20%;
          left: 57%;
          width: ${isPreview ? "19rem" : "clamp(10rem, 16vw, 15rem)"};
          color: rgb(255, 255, 255);
          font-size: ${isPreview ? "1rem" : "clamp(0.68rem, 0.8vw, 0.82rem)"};
          line-height: 1.5;
          font-weight: 400;
          letter-spacing: 0;
          text-align: left;
          pointer-events: none;
        }

        .swap-wrapper .description {
          position: absolute;
          left: 19%;
          bottom: 24%;
          width: ${isPreview ? "19rem" : "clamp(10rem, 17vw, 16rem)"};
          color: rgb(255, 255, 255);
          font-size: ${isPreview ? "1rem" : "clamp(0.68rem, 0.8vw, 0.82rem)"};
          line-height: 1.5;
          pointer-events: none;
        }

        .swap-wrapper .page-footer {
          position: absolute;
          left: 50%;
          bottom: ${isPreview ? "10rem" : "5vh"};
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${isPreview ? "0.85rem" : "clamp(1rem, 3vw, 2.5rem)"};
          width: max-content;
          max-width: calc(100% - 5rem);
          color: rgba(255, 255, 255, 0.9);
          font-family: Georgia, "Times New Roman", serif;
          font-size: ${isPreview ? "1rem" : "clamp(0.7rem, 0.9vw, 0.9rem)"};
          white-space: nowrap;
        }

        .swap-wrapper .page-footer span:first-child,
        .swap-wrapper .page-footer span:last-child {
          text-decoration: underline;
          text-underline-offset: 0.2em;
        }

        .swap-wrapper .footer-mark {
          width: ${isPreview ? "0.9rem" : "1.2rem"};
          height: ${isPreview ? "0.9rem" : "1.2rem"};
          border: 1px solid currentColor;
          border-radius: 50%;
          flex: 0 0 auto;
        }

        .swap-wrapper .side-note {
          position: absolute;
          top: 37%;
          right: ${isPreview ? "2rem" : "7vw"};
          writing-mode: vertical-rl;
          color: rgb(255, 255, 255);
          font-family: Georgia, "Times New Roman", serif;
          font-size: ${isPreview ? "0.55rem" : "0.62rem"};
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transform: rotate(180deg);
        }

        .swap-wrapper .scroll-line {
          position: absolute;
          top: 45%;
          right: ${isPreview ? "2.55rem" : "8.2vw"};
          width: 1px;
          height: 24%;
          background: rgb(255, 255, 255);
        }

        .swap-wrapper .scroll-line::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: -0.34rem;
          width: 0.65rem;
          height: 0.65rem;
          border-right: 1px solid rgb(255, 255, 255);
          border-bottom: 1px solid rgb(255, 255, 255);
          transform: rotate(45deg);
        }

        @media (max-width: 600px) {
          .swap-wrapper h2 {
            top: 48%;
            width: calc(100% - 2.5rem);
            font-size: clamp(3.6rem, 16vw, 5.6rem);
          }

          .swap-wrapper .subtitle {
            top: 17%;
            left: 12%;
            width: 48%;
            font-size: 0.58rem;
          }

          .swap-wrapper .description {
            left: 12%;
            bottom: 13%;
            width: 55%;
            font-size: 0.58rem;
          }

          .swap-wrapper .page-footer {
            bottom: 1.5rem;
            gap: 0.55rem;
            max-width: calc(100% - 3.5rem);
            font-size: 0.55rem;
          }

          .swap-wrapper .page-footer span:last-child {
            max-width: 35vw;
            text-align: center;
            white-space: normal;
          }

          .swap-wrapper .side-note {
            top: 31%;
            right: 1rem;
            font-size: 0.48rem;
          }

          .swap-wrapper .scroll-line {
            top: 42%;
            right: 1.45rem;
            height: 18%;
          }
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

        <div></div>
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
            <div className="description">{activePageData.description}</div>
            <div className="scroll-line" aria-hidden="true" />
          </div>
        )}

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
            <div className="description">{nextPageData.description}</div>
            <div className="scroll-line" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  )
}

export default SwapTransition

