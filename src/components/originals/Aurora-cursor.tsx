"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

interface AuroraCursorProps {
    /** Size of the aurora effect */
    size?: number
    /** Smoothing factor (0-1) */
    smoothing?: number
    /** Whether the component is enabled */
    enabled?: boolean
}

export const AuroraCursor = ({
    size = 100,
    smoothing = 0.12,
    enabled = true,
}: AuroraCursorProps) => {
    const [position, setPosition] = useState({ x: -500, y: -500 })
    const [isVisible, setIsVisible] = useState(false)
    const targetRef = useRef({ x: -500, y: -500 })
    const currentRef = useRef({ x: -500, y: -500 })
    const frameRef = useRef<number | null>(null)
    const timeRef = useRef(0)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 639px)").matches)
        checkMobile()

        const mq = window.matchMedia("(max-width: 639px)")
        mq.addEventListener('change', checkMobile)
        return () => mq.removeEventListener('change', checkMobile)
    }, [])

    useEffect(() => {
        if (!enabled) return

        const animate = () => {
            timeRef.current += 0.02
            currentRef.current.x += (targetRef.current.x - currentRef.current.x) * smoothing
            currentRef.current.y += (targetRef.current.y - currentRef.current.y) * smoothing

            setPosition({ ...currentRef.current })
            frameRef.current = requestAnimationFrame(animate)
        }

        const handleMouseMove = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true)
            targetRef.current = { x: e.clientX, y: e.clientY }
        }

        const handleMouseEnter = () => setIsVisible(true)
        const handleMouseLeave = () => setIsVisible(false)

        window.addEventListener("mousemove", handleMouseMove)
        document.addEventListener("mouseenter", handleMouseEnter)
        document.addEventListener("mouseleave", handleMouseLeave)
        frameRef.current = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            document.removeEventListener("mouseenter", handleMouseEnter)
            document.removeEventListener("mouseleave", handleMouseLeave)
            if (frameRef.current) cancelAnimationFrame(frameRef.current)
        }
    }, [enabled, smoothing, isVisible, isMobile])

    if (!enabled || isMobile) return null

    const layers = [
        {
            colors: ['#30cfd0', '#330867', '#6366f1'],
            blur: 80,
            scale: 1,
            rotation: 0,
            animationDuration: 8,
        },
        {
            colors: ['#a78bfa', '#6366f1', '#512feb'],
            blur: 60,
            scale: 0.8,
            rotation: 60,
            animationDuration: 10,
        },
        {
            colors: ['#43e97b', '#38f9d7', '#512feb'],
            blur: 50,
            scale: 0.6,
            rotation: 120,
            animationDuration: 12,
        },
    ]

    return (
        <>
            {/* Demo Content Background */}
            <div className="w-full min-h-[500px] h-screen bg-[#0b0b0b] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
                <div className="relative z-10 max-w-2xl flex flex-col items-center gap-6">
                    <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold text-white leading-none tracking-tighter">
                        Luminous
                    </h1>
                    <p className="text-gray-400 text-[clamp(1rem,2vw,1.25rem)] max-w-lg leading-relaxed font-light">
                        Move your mouse across the screen to reveal a trailing aurora borealis effect. Seamless physics, conic gradients, and fluid motion.
                    </p>
                    <div className="flex gap-4 mt-4">
                        <button className="px-6 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10">
                            Get Started
                        </button>
                        <button className="px-6 py-3 rounded-full bg-transparent text-white font-medium hover:text-gray-300 transition-colors">
                            Documentation
                        </button>
                    </div>
                </div>
                
                {/* Subtle grid background to give depth */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            </div>

            {/* Aurora Cursor Render */}
            <div
                style={{
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 9999,
                    overflow: "hidden",
                }}
            >
                {layers.map((layer, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{
                            opacity: isVisible ? 0.6 - index * 0.1 : 0,
                            scale: isVisible ? layer.scale : 0.5,
                            rotate: [layer.rotation, layer.rotation + 360],
                        }}
                        transition={{
                            opacity: { duration: 0.4 },
                            scale: { duration: 0.4 },
                            rotate: {
                                duration: layer.animationDuration,
                                repeat: Infinity,
                                ease: "linear",
                            },
                        }}
                        style={{
                            position: "absolute",
                            left: position.x - size / 2,
                            top: position.y - size / 2,
                            width: size,
                            height: size,
                            borderRadius: "50%",
                            background: `conic-gradient(from 0deg, ${layer.colors[0]}, ${layer.colors[1]}, ${layer.colors[2]}, ${layer.colors[0]})`,
                            filter: `blur(${layer.blur}px)`,
                            mixBlendMode: "screen",
                        }}
                    />
                ))}

                {/* Center glow */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                        opacity: isVisible ? 0.8 : 0,
                        scale: isVisible ? 1 : 0.5,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                        position: "absolute",
                        left: position.x - size * 0.15,
                        top: position.y - size * 0.15,
                        width: size * 0.3,
                        height: size * 0.3,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)",
                        mixBlendMode: "overlay",
                    }}
                />
            </div>
        </>
    )
}
