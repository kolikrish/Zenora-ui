'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';

interface NavAnimationProps {
    socials?: string[];
    primaryLinks?: string[];
    secondaryLinks?: string[];
    accentColor?: string;
    logo?: string;
    logoColor?: string;
    menuBgColor?: string;
    isStandalone?: boolean;
    backgroundImage?: string;
    heroBadge?: string;
    heroTitle?: string;
    heroSubtitle?: string;
}

export const NavAnimation: React.FC<NavAnimationProps> = ({
    socials = ["Bluesky", "Instagram", "Pinterest", "Facebook", "LinkedIn", "X"],
    primaryLinks = ["Home", "Experiments", "Latest Updates", "Documentation", "Community"],
    secondaryLinks = ["Playground", "Build Something", "Activity Feed", "Profile"],
    accentColor = "#57cea5",
    logo = "ZENORA",
    logoColor = "#ffffff",
    menuBgColor = "#084331",
    isStandalone = false,
    backgroundImage = "/mask-page-transition/one.jpg",
    heroBadge = "Kinetic Architecture",
    heroTitle = "Spatial Form & Vision",
    heroSubtitle = "An immersive full-screen navigation system with multi-stage GSAP reveals and kinetic typography. Open the menu to explore.",
}) => {
    const isPreview = !isStandalone;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    
    const navContentRef = useRef<HTMLDivElement>(null);
    const navItemsRef = useRef<HTMLDivElement>(null);
    const navBgsRef = useRef<(HTMLDivElement | null)[]>([]);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const linkBlocksRef = useRef<string>("");

    useEffect(() => {
        // Initialize GSAP Timeline
        const tl = gsap.timeline({
            paused: true,
            onComplete: () => setIsAnimating(false),
            onReverseComplete: () => {
                gsap.set(linkBlocksRef.current, { y: "100%" });
                setIsAnimating(false);
            },
        });

        // Background animation
        tl.to(navBgsRef.current, {
            scaleY: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.inOut"
        })
        // Items clip-path animation
        .to(navItemsRef.current, {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.75,
            ease: "power3.inOut"
        }, "-=0.6");

        timelineRef.current = tl;

        // Link Text Splitting
        const split = new SplitType(".nav-items a", {
            types: "lines",
            lineClass: "line"
        });
        
        const linkBlocks = [
            ".nav-socials .line",
            ".nav-primary-links .line",
            ".nav-secondary-links .line"
        ].join(", ");
        
        linkBlocksRef.current = linkBlocks;

        // Set initial positions
        gsap.set(linkBlocks, { y: "100%" });
        gsap.set(navBgsRef.current, { scaleY: 0 });
        gsap.set(navItemsRef.current, { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" });

        return () => {
            if (split) split.revert();
        };
    }, []);

    const toggleMenu = () => {
        if (isAnimating) return;
        setIsAnimating(true);

        if (!isMenuOpen) {
            timelineRef.current?.play();
            gsap.to(linkBlocksRef.current, {
                y: "0%",
                duration: 0.75,
                stagger: 0.05,
                ease: "power3.out",
                delay: 0.85
            });
        } else {
            timelineRef.current?.reverse();
        }
        setIsMenuOpen(!isMenuOpen);
    };

    const positionClass = isPreview ? 'absolute' : 'fixed';

    return (
        <div 
            className={isPreview ? "absolute inset-0 overflow-hidden select-none" : "relative w-full min-h-screen overflow-hidden select-none"}
            style={{ backgroundColor: "#0c0d0e" }}
        >
            <style>{`
                .nav-items-col a {
                    position: relative;
                }
                .nav-items-col a::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 1.5px;
                    background-color: #fff;
                    transform: scaleX(0);
                    transform-origin: right;
                    transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
                }
                .nav-items-col a:hover::after {
                    transform: scaleX(1);
                    transform-origin: left;
                }
                .line {
                    overflow: hidden;
                }
            `}</style>

            {/* Background Image Layer */}
            <div 
                className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none transition-transform duration-1000 ease-out"
                style={{
                    backgroundImage: `url(${backgroundImage})`,
                    transform: isMenuOpen ? "scale(1.05)" : "scale(1)",
                }}
            />

            {/* Scrim / Vignette gradient for pristine readability */}
            <div 
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.72) 70%, rgba(0, 0, 0, 0.9) 100%)",
                }}
            />

            {/* Background Hero Content (Visible when menu is closed) */}
            <div 
                className={`relative z-10 w-full h-full flex flex-col justify-center items-start ${
                    isPreview ? 'p-6 sm:p-10 md:p-16' : 'p-8 sm:p-16 md:p-24'
                } max-w-4xl transition-all duration-500 ease-out ${
                    isMenuOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
                }`}
            >
                {/* Pill Badge */}
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-widest uppercase border border-white/20 bg-black/40 backdrop-blur-md text-white/90 mb-4 sm:mb-6 shadow-lg">
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
                    <span>{heroBadge}</span>
                </div>

                {/* Hero Title */}
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[0.95] mb-4 sm:mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                    {heroTitle}
                </h1>

                {/* Hero Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-lg leading-relaxed mb-6 sm:mb-8 font-normal drop-shadow-md">
                    {heroSubtitle}
                </p>

                {/* Interactive CTA to trigger menu */}
                <button
                    type="button"
                    onClick={toggleMenu}
                    className="group inline-flex items-center gap-3 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-white border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
                >
                    <span>Explore Menu</span>
                    <span 
                        className="w-2 h-2 rounded-full transition-transform group-hover:scale-125 duration-300"
                        style={{ backgroundColor: accentColor }} 
                    />
                </button>
            </div>
            
            {/* Top Bar (Header & Toggle Button) */}
            <nav className={`${positionClass} top-0 w-full flex justify-between items-center ${isPreview ? 'p-2 md:p-4' : 'p-4'} z-[60] bg-gradient-to-b from-black/60 to-transparent`}>
                <div className={`${isPreview ? 'p-2' : 'nav-logo p-4'} cursor-pointer`} onClick={() => isMenuOpen && toggleMenu()}>
                    <span className={`${isPreview ? 'text-lg md:text-xl' : 'text-2xl'} font-bold tracking-tighter no-underline font-['Google_Sans',sans-serif] drop-shadow-md`} style={{ color: logoColor }}>
                        {logo}<span style={{ color: accentColor }}>.</span>
                    </span>
                </div>
                <button 
                    className={`${isPreview ? 'p-2' : 'nav-toggler p-4'} bg-none border-none flex flex-col gap-[6px] z-[70] cursor-pointer outline-none`}
                    onClick={toggleMenu}
                    aria-label="Toggle Menu"
                >
                    <span className={`${isPreview ? 'w-6' : 'w-10'} h-[2px] bg-white rounded-[1px] transition-all duration-400 ease-in-out ${isMenuOpen ? 'translate-y-[4px] rotate-45 scale-x-[0.75]' : ''}`}></span>
                    <span className={`${isPreview ? 'w-6' : 'w-10'} h-[2px] bg-white rounded-[1px] transition-all duration-400 ease-in-out ${isMenuOpen ? '-translate-y-[4px] -rotate-45 scale-x-[0.75]' : ''}`}></span>
                </button>
            </nav>

            {/* Menu Overlay Content */}
            <div
                ref={navContentRef} 
                className={`${positionClass} top-0 left-0 w-full h-full z-50 ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
            >
                {[...Array(4)].map((_, i) => (
                    <div 
                        key={i}
                        ref={el => { navBgsRef.current[i] = el; }}
                        className="absolute top-0 left-0 w-full h-full z-[-1] origin-top"
                        style={{ backgroundColor: [accentColor, "#063124", "#0b5c43", "#21ba80"][i] }}
                    ></div>
                ))}

                <div 
                    ref={navItemsRef} 
                    className={`nav-items flex gap-8 ${isPreview ? 'p-8 md:p-12' : 'p-[2rem] md:p-[6rem]'} h-full flex-col md:flex-row overflow-hidden`}
                    style={{ backgroundColor: menuBgColor }}
                >
                    <div className="nav-items-col flex-[1] flex flex-col justify-end pb-8 md:pb-16 order-2 md:order-1">
                        <div className="nav-socials flex flex-col gap-2">
                            {socials.slice(0, isPreview ? 3 : socials.length).map(link => (
                                <span key={link} className={`${isPreview ? 'text-[0.9rem] md:text-[1.1rem]' : 'text-[1.1rem] md:text-[1.5rem]'} text-white/70 hover:text-white transition-colors no-underline w-fit cursor-pointer`}>{link}</span>
                            ))}
                        </div>
                    </div>
                    
                    <div className="nav-items-col flex-[3] flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center order-1 md:order-2 pt-16 md:pt-0">
                        <div className="nav-primary-links flex flex-col gap-2 md:gap-4">
                            {primaryLinks.slice(0, isPreview ? 4 : primaryLinks.length).map(link => (
                                <span key={link} className={`${isPreview ? 'text-[2.5rem] md:text-[3.5rem]' : 'text-[3.5rem] md:text-[5rem] lg:text-[7rem]'} leading-[1.0] font-medium tracking-tight text-white no-underline w-fit cursor-pointer`}>{link}</span>
                            ))}
                        </div>
                        <div className={`nav-secondary-links ${isPreview ? 'hidden' : 'hidden md:flex'} flex-col gap-3 md:gap-4 mt-8 md:mt-0`}>
                            {secondaryLinks.map(link => (
                                <span key={link} className="text-[1.25rem] md:text-[1.75rem] text-white/80 hover:text-white transition-colors no-underline w-fit cursor-pointer">{link}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default NavAnimation;
