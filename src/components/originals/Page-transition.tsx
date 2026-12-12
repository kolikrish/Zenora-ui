'use client';

import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

interface PageTransitionProps {
    columnCount?: number;
    accentColor?: string;
    bgColor?: string;
    textColor?: string;
    isStandalone?: boolean;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
    columnCount = 6,
    accentColor = '#4f46e5',
    bgColor = '#faf9f7',
    textColor = '#1a1a1a',
    isStandalone = false,
}) => {
  const isPreview = !isStandalone;
  const [view, setView] = useState<'home' | 'about'>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  // Initial Entrance
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(contentRef.current, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.4 }
      );
    }
  }, []);

  const triggerTransition = (newView: 'home' | 'about') => {
    if (isTransitioning || view === newView) return;

    setIsTransitioning(true);
    const cols = colRefs.current.filter(Boolean);

    const tl = gsap.timeline({
      onComplete: () => setIsTransitioning(false)
    });

    // 1. Exit current content
    tl.to(contentRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: 'power2.in'
    })
    // 2. Slide columns in
    .set(cols, { y: '100%' })
    .to(cols, {
      y: '0%',
      duration: 0.7,
      ease: 'power4.inOut',
      stagger: 0.05,
    })
    // 3. Swap content state
    .add(() => {
      setView(newView);
      // Prepare new content position
      gsap.set(contentRef.current, { opacity: 0, y: 30 });
    })
    // 4. Slide columns out
    .to(cols, {
      y: '-100%',
      duration: 0.7,
      ease: 'power4.inOut',
      stagger: 0.05,
    })
    // 5. Entrance for new content
    .to(contentRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.4');
  };

  const positionClass = isPreview ? 'absolute' : 'fixed';

  return (
    <div 
        className={`${isPreview ? 'absolute inset-0' : 'min-h-screen'} w-full font-sans selection:bg-indigo-100 overflow-hidden`}
        style={{ backgroundColor: bgColor, color: textColor }}
    >
      {/* Premium Fonts & Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
        
        :root {
          --font-display: 'Syne', system-ui, sans-serif;
          --font-body: 'DM Sans', system-ui, sans-serif;
        }

        .font-display { font-family: var(--font-display); }
        
        .text-huge {
          font-size: ${isPreview ? 'clamp(1.5rem, 6vw, 3rem)' : 'clamp(3.5rem, 12vw, 10rem)'};
          line-height: 0.85;
          letter-spacing: -0.04em;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: ${accentColor};
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link.active::after {
          width: 100%;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`${positionClass} top-0 left-0 w-full ${isPreview ? 'p-4' : 'p-8 md:p-12'} flex justify-between items-center ${isPreview ? 'z-10' : 'z-40'}`}>
        <div className={`${isPreview ? 'text-lg' : 'text-xl md:text-2xl'} font-display font-extrabold tracking-tighter italic z-10`}>
          ZENORA<span style={{ color: accentColor }}>.</span>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 flex gap-4 md:gap-12 font-medium text-[8px] md:text-xs tracking-[0.3em] uppercase">
          <button 
            onClick={() => triggerTransition('home')}
            className={`nav-link relative py-1 transition-colors ${view === 'home' ? 'active' : 'text-gray-400 hover:text-indigo-600'}`}
            style={view === 'home' ? { color: accentColor } : {}}
          >
            Home
          </button>
          <button 
            onClick={() => triggerTransition('about')}
            className={`nav-link relative py-1 transition-colors ${view === 'about' ? 'active' : 'text-gray-400 hover:text-indigo-600'}`}
            style={view === 'about' ? { color: accentColor } : {}}
          >
            About
          </button>
        </div>

        {!isPreview && (
          <div className="hidden md:block text-[9px] font-bold tracking-[0.4em] uppercase text-gray-300 z-10">
            V.01 / 2026
          </div>
        )}
      </nav>

      {/* Main Content Container */}
      <main className="h-full flex items-center justify-center px-6">
        <div ref={contentRef} className="max-w-6xl w-full text-center">
          {view === 'home' ? (
            <div>
              <h1 className="font-display font-extralight text-huge mb-4 md:mb-10">
                MOTION<br />
                <span style={{ color: accentColor }} className="italic">SYSTEMS</span>
              </h1>
              <p className="text-gray-400 uppercase tracking-[0.4em] text-[7px] md:text-xs max-w-[200px] md:max-w-lg mx-auto leading-loose">
                Pushing the boundaries of web transitions.
              </p>
            </div>
          ) : (
            <div>
              <h1 className="font-display font-extralight text-huge mb-4 md:mb-10">
                BEYOND<br />
                <span style={{ color: accentColor }} className="italic">VISUALS</span>
              </h1>
              <p className="text-gray-400 uppercase tracking-[0.4em] text-[7px] md:text-xs max-w-[200px] md:max-w-lg mx-auto leading-loose">
                A seamless single-page experience.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Static Interface Elements */}
      <div className={`${positionClass} bottom-4 md:bottom-12 left-4 md:left-12 hidden sm:block`}>
        <div className="flex items-center gap-2 md:gap-6 text-[7px] md:text-[9px] font-bold tracking-[0.4em] uppercase text-gray-300">
          {!isPreview && <span className="w-8 md:w-16 h-[1px] bg-gray-200" />}
          <span>{isPreview ? 'Transition Core' : 'React + GSAP Transition Core'}</span>
        </div>
      </div>

      <div className={`${positionClass} bottom-4 md:bottom-12 right-4 md:right-12 hidden sm:block`}>
        <div className="text-[7px] md:text-[9px] font-bold tracking-[0.4em] uppercase text-gray-300">
          {isPreview ? '2026' : '2026 // EDITION 01'}
        </div>
      </div>

      {/* The Column Transition Overlay */}
      <div className={`${positionClass} inset-0 ${isPreview ? 'z-20' : 'z-50'} flex pointer-events-none`}>
        {Array.from({ length: columnCount }).map((_, idx) => (
          <div
            key={idx}
            ref={(el) => { colRefs.current[idx] = el; }}
            className="w-full h-full"
            style={{ 
                transform: 'translateY(100%)',
                backgroundColor: accentColor
            }}
          />
        ))}
      </div>
    </div>
  );
};
