import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { CollectionItem } from "./collectionData";

export interface UseLuminaGalleryProps {
    items?: CollectionItem[];
    imageCount?: number;
    radius?: number;
    sensitivity?: number;
    effectFalloff?: number;
    cardMoveAmount?: number;
    lerpFactor?: number;
}

export function useLuminaGallery({
    items = [],
    imageCount = 25,
    radius = 275,
    sensitivity = 500,
    effectFalloff = 250,
    cardMoveAmount = 50,
    lerpFactor = 0.15,
}: UseLuminaGalleryProps = {}) {
    const galleryContainerRef = useRef<HTMLDivElement | null>(null);
    const galleryRef = useRef<HTMLDivElement | null>(null);
    const titleRef = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const [activeTitle, setActiveTitle] = useState<string | null>(null);
    const [isPreviewActive, setIsPreviewActive] = useState(false);
    const [showMobileHint, setShowMobileHint] = useState(true);

    const isPreviewActiveRef = useRef(false);
    const isTransitioningRef = useRef(false);
    const isMobileRef = useRef(false);
    const transformStateRef = useRef<any[]>([]);
    const parallaxStateRef = useRef({
        targetX: 0,
        targetY: 0,
        targetZ: 0,
        currentX: 0,
        currentY: 0,
        currentZ: 0,
    });
    const configRef = useRef({
        imageCount,
        radius,
        sensitivity,
        effectFalloff,
        cardMoveAmount,
        lerpFactor,
        galleryScale: 1,
        sensitivitySq: sensitivity * sensitivity,
    });

    const isTouchingRef = useRef(false);
    const lastTouchXRef = useRef(0);
    const lastMouseMoveTimeRef = useRef(0);
    const animFrameRef = useRef<number | null>(null);

    // Synchronize props to configRef
    useEffect(() => {
        configRef.current = {
            imageCount,
            radius,
            sensitivity,
            effectFalloff,
            cardMoveAmount,
            lerpFactor,
            galleryScale: configRef.current.galleryScale || 1,
            sensitivitySq: sensitivity * sensitivity,
        };
    }, [imageCount, radius, sensitivity, effectFalloff, cardMoveAmount, lerpFactor]);

    // Initialize transform state array for each card slot
    useEffect(() => {
        const states: any[] = [];
        for (let i = 0; i < imageCount; i++) {
            const angle = (i / imageCount) * Math.PI * 2;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            states.push({
                angle,
                cosAngle: Math.cos(angle),
                sinAngle: Math.sin(angle),
                baseX: x,
                baseY: y,
                baseRotation: (angle * 180) / Math.PI + 90,
                currentRotation: 0,
                targetRotation: 0,
                currentX: 0,
                targetX: 0,
                currentY: 0,
                targetY: 0,
                currentScale: 1,
                targetScale: 1,
                isAnimating: false,
            });
        }
        transformStateRef.current = states;
    }, [imageCount, radius]);

    // Toggle Preview for a selected card index
    const togglePreview = useCallback((index: number) => {
        if (isPreviewActiveRef.current || isTransitioningRef.current) return;

        isPreviewActiveRef.current = true;
        isTransitioningRef.current = true;
        setIsPreviewActive(true);

        const cardState = transformStateRef.current[index];
        if (!cardState) return;

        const angle = cardState.angle;
        const targetPosition = (Math.PI * 3) / 2;
        let rotationRadians = targetPosition - angle;

        if (rotationRadians > Math.PI) rotationRadians -= Math.PI * 2;
        else if (rotationRadians < -Math.PI) rotationRadians += Math.PI * 2;

        // Reset hover states for all cards
        transformStateRef.current.forEach((state) => {
            state.currentRotation = state.targetRotation = 0;
            state.currentScale = state.targetScale = 1;
            state.currentX = state.targetX = state.currentY = state.targetY = 0;
        });

        // Get collection item title
        const itemIndex = index % (items.length || 1);
        const itemTitle = items[itemIndex]?.title || "";
        setActiveTitle(itemTitle);

        if (galleryRef.current) {
            gsap.to(galleryRef.current, {
                onStart: () => {
                    cardRefs.current.forEach((card, i) => {
                        if (!card) return;
                        const st = transformStateRef.current[i];
                        if (st) {
                            gsap.to(card, {
                                x: radius * st.cosAngle,
                                y: radius * st.sinAngle,
                                rotationY: 0,
                                scale: 1,
                                duration: 1.25,
                                ease: "power4.out",
                            });
                        }
                    });
                },
                scale: 5,
                y: 1300,
                rotation: (rotationRadians * 180) / Math.PI + 360,
                duration: 2,
                ease: "power4.inOut",
                onComplete: () => {
                    isTransitioningRef.current = false;
                },
            });
        }

        if (galleryContainerRef.current) {
            gsap.to(parallaxStateRef.current, {
                currentX: 0,
                currentY: 0,
                currentZ: 0,
                duration: 0.5,
                ease: "power2.out",
                onUpdate: () => {
                    if (galleryContainerRef.current) {
                        gsap.set(galleryContainerRef.current, {
                            rotateX: parallaxStateRef.current.currentX,
                            rotateY: parallaxStateRef.current.currentY,
                            rotateZ: parallaxStateRef.current.currentZ,
                            transformOrigin: "center center",
                        });
                    }
                },
            });
        }
    }, [items, radius]);

    // Reset Gallery from Preview mode back to 3D ring
    const resetGallery = useCallback(() => {
        if (isTransitioningRef.current || !isPreviewActiveRef.current) return;
        isTransitioningRef.current = true;

        if (titleRef.current) {
            const wordElements = titleRef.current.querySelectorAll(".lumina-word");
            if (wordElements.length > 0) {
                gsap.to(wordElements, {
                    y: "-125%",
                    duration: 0.75,
                    delay: 0.2,
                    stagger: 0.08,
                    ease: "power4.out",
                    onComplete: () => {
                        setActiveTitle(null);
                    },
                });
            } else {
                setActiveTitle(null);
            }
        }

        const viewportWidth = window.innerWidth;
        let galleryScale = 1;
        if (viewportWidth < 768) galleryScale = 0.6;
        else if (viewportWidth < 1200) galleryScale = 0.8;

        if (galleryRef.current) {
            gsap.to(galleryRef.current, {
                scale: galleryScale,
                y: 0,
                x: 0,
                rotation: 0,
                duration: 2.5,
                ease: "power4.inOut",
                onComplete: () => {
                    isPreviewActiveRef.current = false;
                    isTransitioningRef.current = false;
                    setIsPreviewActive(false);
                    Object.assign(parallaxStateRef.current, {
                        targetX: 0,
                        targetY: 0,
                        targetZ: 0,
                        currentX: 0,
                        currentY: 0,
                        currentZ: 0,
                    });
                },
            });
        }
    }, []);

    // Animate title reveal when activeTitle changes
    useEffect(() => {
        if (activeTitle && titleRef.current) {
            const wordElements = titleRef.current.querySelectorAll(".lumina-word");
            if (wordElements.length > 0) {
                gsap.set(wordElements, { y: "125%" });
                gsap.to(wordElements, {
                    y: "0%",
                    duration: 0.75,
                    delay: 1.25,
                    stagger: 0.1,
                    ease: "power4.out",
                });
            }
        }
    }, [activeTitle]);

    // Handle Window Resize
    useEffect(() => {
        const handleResize = () => {
            const viewportWidth = window.innerWidth;
            isMobileRef.current = viewportWidth < 1000;

            let galleryScale = 1;
            if (viewportWidth < 768) galleryScale = 0.6;
            else if (viewportWidth < 1200) galleryScale = 0.8;

            configRef.current.galleryScale = galleryScale;

            if (galleryRef.current && !isPreviewActiveRef.current) {
                gsap.set(galleryRef.current, { scale: galleryScale });
            }

            if (!isPreviewActiveRef.current) {
                parallaxStateRef.current = {
                    targetX: 0,
                    targetY: 0,
                    targetZ: 0,
                    currentX: 0,
                    currentY: 0,
                    currentZ: 0,
                };

                transformStateRef.current.forEach((st) => {
                    st.targetRotation = 0;
                    st.currentRotation = 0;
                    st.targetScale = 1;
                    st.currentScale = 1;
                    st.targetX = 0;
                    st.currentX = 0;
                    st.targetY = 0;
                    st.currentY = 0;
                    st.baseX = radius * st.cosAngle;
                    st.baseY = radius * st.sinAngle;
                });
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [radius]);

    // Mouse Move & Touch Listeners
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isPreviewActiveRef.current || isTransitioningRef.current || isMobileRef.current) return;

            const now = performance.now();
            if (now - lastMouseMoveTimeRef.current < 16) return;
            lastMouseMoveTimeRef.current = now;

            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const percentX = (e.clientX - centerX) / centerX;
            const percentY = (e.clientY - centerY) / centerY;

            parallaxStateRef.current.targetY = percentX * 15;
            parallaxStateRef.current.targetX = -percentY * 15;
            parallaxStateRef.current.targetZ = (percentX + percentY) * 5;

            const radiusScaled = configRef.current.radius * configRef.current.galleryScale;
            const sensitivitySq = configRef.current.sensitivitySq;
            const effectFalloff = configRef.current.effectFalloff;
            const cardMoveAmount = configRef.current.cardMoveAmount;

            transformStateRef.current.forEach((st) => {
                const cardX = centerX + radiusScaled * st.cosAngle;
                const cardY = centerY + radiusScaled * st.sinAngle;

                const dx = e.clientX - cardX;
                const dy = e.clientY - cardY;
                const distSq = dx * dx + dy * dy;

                if (distSq < sensitivitySq) {
                    const distance = Math.sqrt(distSq);
                    const flipFactor = Math.max(0, 1 - distance / effectFalloff);
                    const moveAmount = cardMoveAmount * flipFactor;

                    st.targetRotation = 180 * flipFactor;
                    st.targetScale = 1 + 0.3 * flipFactor;
                    st.targetX = moveAmount * st.cosAngle;
                    st.targetY = moveAmount * st.sinAngle;
                    st.isAnimating = true;
                } else if (st.targetRotation !== 0 || st.targetScale !== 1) {
                    st.targetRotation = 0;
                    st.targetScale = 1;
                    st.targetX = 0;
                    st.targetY = 0;
                    st.isAnimating = true;
                }
            });
        };

        const handleTouchStart = (e: TouchEvent) => {
            if (!isMobileRef.current || isPreviewActiveRef.current || isTransitioningRef.current) return;
            isTouchingRef.current = true;
            lastTouchXRef.current = e.touches[0].clientX;
            setShowMobileHint(false);
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!isTouchingRef.current || !isMobileRef.current || isPreviewActiveRef.current || isTransitioningRef.current) return;
            const touchX = e.touches[0].clientX;
            const deltaX = touchX - lastTouchXRef.current;
            lastTouchXRef.current = touchX;
            parallaxStateRef.current.targetZ += deltaX * 0.2;
        };

        const handleTouchEnd = () => {
            isTouchingRef.current = false;
        };

        const handleGlobalClick = (e: MouseEvent) => {
            if (isPreviewActiveRef.current && !isTransitioningRef.current) {
                // If user clicks anywhere outside when preview is active, reset
                resetGallery();
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("touchend", handleTouchEnd);
        window.addEventListener("click", handleGlobalClick);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("click", handleGlobalClick);
        };
    }, [resetGallery]);

    // 60 FPS Physics & Render Loop
    useEffect(() => {
        let gallerySetter: any = null;
        let cardSetters: any[] = [];

        if (galleryContainerRef.current) {
            gallerySetter = {
                rotateX: gsap.quickSetter(galleryContainerRef.current, "rotateX", "deg"),
                rotateY: gsap.quickSetter(galleryContainerRef.current, "rotateY", "deg"),
                rotation: gsap.quickSetter(galleryContainerRef.current, "rotation", "deg"),
            };
        }

        const updateCardSetters = () => {
            cardSetters = cardRefs.current.map((card) => {
                if (!card) return null;
                return {
                    x: gsap.quickSetter(card, "x", "px"),
                    y: gsap.quickSetter(card, "y", "px"),
                    rotationY: gsap.quickSetter(card, "rotationY", "deg"),
                    scale: gsap.quickSetter(card, "scale"),
                };
            });
        };

        updateCardSetters();

        const loop = () => {
            const ps = parallaxStateRef.current;
            const isMobile = isMobileRef.current;
            const isPreviewActive = isPreviewActiveRef.current;
            const isTransitioning = isTransitioningRef.current;

            if (!isPreviewActive && !isTransitioning) {
                // Mobile continuous rotation & auto-flip logic
                if (isMobile) {
                    if (!isTouchingRef.current) {
                        ps.targetZ += 1;
                    }
                    const cards = cardRefs.current;
                    const transformState = transformStateRef.current;
                    for (let i = 0; i < cards.length; i++) {
                        const st = transformState[i];
                        if (!st) continue;
                        const cardAngleDeg = (st.angle * 180) / Math.PI;
                        let totalAngle = (cardAngleDeg + ps.currentZ) % 360;
                        if (totalAngle < 0) totalAngle += 360;

                        let diff = Math.abs(totalAngle - 90);
                        if (diff > 180) diff = 360 - diff;

                        const threshold = 60;
                        if (diff < threshold) {
                            const factor = Math.pow(1 - diff / threshold, 1.5);
                            st.targetRotation = 180 * factor;
                            st.targetScale = 1 + 0.4 * factor;
                            st.targetX = configRef.current.cardMoveAmount * 0.5 * factor * st.cosAngle;
                            st.targetY = configRef.current.cardMoveAmount * 0.5 * factor * st.sinAngle;
                            st.isAnimating = true;
                        } else if (st.targetRotation !== 0) {
                            st.targetRotation = 0;
                            st.targetScale = 1;
                            st.targetX = 0;
                            st.targetY = 0;
                            st.isAnimating = true;
                        }
                    }
                }

                // Interpolate Parallax Rotations
                const distX = ps.targetX - ps.currentX;
                const distY = ps.targetY - ps.currentY;
                const distZ = ps.targetZ - ps.currentZ;

                if (Math.abs(distX) > 0.001 || Math.abs(distY) > 0.001 || Math.abs(distZ) > 0.001) {
                    ps.currentX += distX * configRef.current.lerpFactor;
                    ps.currentY += distY * configRef.current.lerpFactor;
                    ps.currentZ += distZ * configRef.current.lerpFactor;

                    if (gallerySetter) {
                        gallerySetter.rotateX(ps.currentX);
                        gallerySetter.rotateY(ps.currentY);
                        gallerySetter.rotation(ps.currentZ);
                    }
                }

                // Update Card Transforms
                const transformStates = transformStateRef.current;
                for (let i = 0; i < transformStates.length; i++) {
                    const st = transformStates[i];
                    if (!st || !st.isAnimating) continue;

                    const dRot = st.targetRotation - st.currentRotation;
                    const dScale = st.targetScale - st.currentScale;
                    const dX = st.targetX - st.currentX;
                    const dY = st.targetY - st.currentY;

                    if (
                        Math.abs(dRot) < 0.01 &&
                        Math.abs(dScale) < 0.001 &&
                        Math.abs(dX) < 0.01 &&
                        Math.abs(dY) < 0.01
                    ) {
                        st.currentRotation = st.targetRotation;
                        st.currentScale = st.targetScale;
                        st.currentX = st.targetX;
                        st.currentY = st.targetY;
                        st.isAnimating = false;
                    } else {
                        st.currentRotation += dRot * configRef.current.lerpFactor;
                        st.currentScale += dScale * configRef.current.lerpFactor;
                        st.currentX += dX * configRef.current.lerpFactor;
                        st.currentY += dY * configRef.current.lerpFactor;
                    }

                    const setter = cardSetters[i];
                    if (setter) {
                        setter.x(st.baseX + st.currentX);
                        setter.y(st.baseY + st.currentY);
                        setter.rotationY(st.currentRotation);
                        setter.scale(st.currentScale);
                    }
                }
            }

            animFrameRef.current = requestAnimationFrame(loop);
        };

        animFrameRef.current = requestAnimationFrame(loop);

        return () => {
            if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        };
    }, []);

    // Helper callback to register card element refs
    const setCardRef = useCallback((el: HTMLDivElement | null, index: number) => {
        cardRefs.current[index] = el;
        if (el && transformStateRef.current[index]) {
            const st = transformStateRef.current[index];
            gsap.set(el, {
                x: st.baseX,
                y: st.baseY,
                rotation: st.baseRotation,
                transformPerspective: 800,
                transformOrigin: "center center",
            });
        }
    }, []);

    return {
        galleryContainerRef,
        galleryRef,
        titleRef,
        setCardRef,
        activeTitle,
        isPreviewActive,
        showMobileHint,
        togglePreview,
        resetGallery,
        transformStateRef,
    };
}
