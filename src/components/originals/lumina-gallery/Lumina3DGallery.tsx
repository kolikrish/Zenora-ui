"use client";

import React from "react";
import { defaultCollection, defaultConfig, CollectionItem } from "./collectionData";
import { useLuminaGallery } from "./useLuminaGallery";

export interface Lumina3DGalleryProps {
    images?: string[];
    items?: CollectionItem[];
    imageCount?: number;
    radius?: number;
    sensitivity?: number;
    effectFalloff?: number;
    cardMoveAmount?: number;
    lerpFactor?: number;
    brandName?: string;
    subtitle?: string;
    footerLeft?: string;
    footerRight?: React.ReactNode;
    className?: string;
    isStandalone?: boolean;
}

export function Lumina3DGallery({
    images,
    items,
    imageCount = defaultConfig.imageCount,
    radius = defaultConfig.radius,
    sensitivity = defaultConfig.sensitivity,
    effectFalloff = defaultConfig.effectFalloff,
    cardMoveAmount = defaultConfig.cardMoveAmount,
    lerpFactor = defaultConfig.lerpFactor,
    brandName = "LUMINA ARCHIVE",
    subtitle = "Collection • Overview",
    footerLeft = "© 2026 Lumina Archive",
    footerRight = "Curated by krish koli",
    className = "",
    isStandalone = false,
}: Lumina3DGalleryProps) {
    const displayItems = React.useMemo(() => {
        if (images && images.length > 0) {
            return images.map((img, i) => ({
                title: `Image ${i + 1}`,
                img,
            }));
        }
        return items || defaultCollection;
    }, [images, items]);

    const {
        galleryContainerRef,
        galleryRef,
        titleRef,
        setCardRef,
        activeTitle,
        isPreviewActive,
        showMobileHint,
        togglePreview,
    } = useLuminaGallery({
        items: displayItems,
        imageCount,
        radius,
        sensitivity,
        effectFalloff,
        cardMoveAmount,
        lerpFactor,
    });

    const heightClasses = isStandalone ? "h-screen min-h-screen" : "h-full min-h-[600px]";

    return (
        <div className={`relative w-full ${heightClasses} overflow-hidden bg-white text-black font-sans select-none ${className}`}>
            {/* Header Navigation */}
            <nav className="absolute top-0 left-0 w-full px-6 py-6 md:px-12 md:py-10 flex justify-between items-center z-10 pointer-events-none">
                <div className="pointer-events-auto flex items-center gap-3 text-xs md:text-sm font-bold tracking-wider uppercase text-black">
                    <a href="#" className="hover:opacity-70 transition-opacity">
                        {brandName}
                    </a>
                    <span className="w-1 h-1 bg-black rounded-full inline-block" />
                </div>
                <div className="pointer-events-auto text-xs md:text-sm text-neutral-400 uppercase tracking-wider hidden sm:block font-medium">
                    <p>{subtitle}</p>
                </div>
            </nav>

            {/* Mobile Touch Hint */}
            <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-[10px] tracking-[0.2em] uppercase text-neutral-400 pointer-events-none text-center w-52 sm:hidden transition-opacity duration-500 ${
                    showMobileHint && !isPreviewActive ? "opacity-60" : "opacity-0"
                }`}
            >
                Swipe to rotate • Tap to explore
            </div>

            {/* 3D Perspective Viewport */}
            <div className="relative w-full h-full flex justify-center items-center overflow-hidden">
                <div
                    ref={galleryContainerRef}
                    className="relative w-full h-full flex justify-center items-center [transform-style:preserve-3d] [perspective:2000px] will-change-transform"
                >
                    <div
                        ref={galleryRef}
                        className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px] flex justify-center items-center origin-center will-change-transform"
                    >
                        {Array.from({ length: imageCount }).map((_, i) => {
                            const itemIndex = i % displayItems.length;
                            const item = displayItems[itemIndex] || displayItems[0];

                            return (
                                <div
                                    key={i}
                                    ref={(el) => { setCardRef(el, i); }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        togglePreview(i);
                                    }}
                                    className="absolute w-[45px] h-[60px] rounded overflow-hidden origin-center will-change-transform [transform-style:preserve-3d] [backface-visibility:visible] shadow-sm cursor-pointer"
                                >
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover select-none pointer-events-none [backface-visibility:hidden]"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Animated Title Reveal Overlay */}
            <div
                ref={titleRef}
                className="absolute bottom-[15%] md:bottom-[25%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[42px] [clip-path:polygon(0_0,100%_0,100%_100%,0%_100%)] pointer-events-none z-20 flex justify-center items-center"
            >
                {activeTitle && (
                    <p className="w-full text-center text-2xl md:text-4xl font-medium tracking-tight text-black">
                        {activeTitle.split(" ").map((word, wIdx) => (
                            <span
                                key={wIdx}
                                className="lumina-word inline-block relative will-change-transform mx-[0.15em]"
                            >
                                {word}
                            </span>
                        ))}
                    </p>
                )}
            </div>

            {/* Footer */}
            <footer className="absolute bottom-0 left-0 w-full px-6 py-6 md:px-12 md:py-10 flex justify-between items-center z-10 pointer-events-none text-xs md:text-sm uppercase tracking-wider font-medium text-black">
                <div className="pointer-events-auto">
                    <p>{footerLeft}</p>
                </div>
                <div className="pointer-events-auto">
                    {typeof footerRight === "string" ? (
                        <p>{footerRight}</p>
                    ) : (
                        footerRight
                    )}
                </div>
            </footer>
        </div>
    );
}

export default Lumina3DGallery;

