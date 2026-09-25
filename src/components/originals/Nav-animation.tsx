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
            className={isPreview ? "absolute inset-0 overflow-hidden" : "relative w-full min-h-screen overflow-hidden"}
            style={{ backgroundColor: "#141414" }}
        >
            <style>{`
                @font-face {
                    font-family: "Google Sans";
                    src: url(/assets/fonts/GoogleSans.ttf);
                }
                @font-face {
                    font-family: "Onest";
                    src: url(/assets/fonts/Onest.ttf);
                }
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
            
            <nav className={`${positionClass} top-0 w-full flex justify-between items-center ${isPreview ? 'p-2 md:p-4' : 'p-4'} z-[60]`}>
                <div className={`${isPreview ? 'p-2' : 'nav-logo p-4'} cursor-pointer`}>
                    <span className={`${isPreview ? 'text-lg md:text-xl' : 'text-2xl'} font-bold tracking-tighter no-underline font-['Google_Sans',sans-serif]`} style={{ color: logoColor }}>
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

