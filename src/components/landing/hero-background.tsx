"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type ParticleDeps = {
    getCanvasWidth: () => number
    getCanvasHeight: () => number
    ctx: CanvasRenderingContext2D
}

class Particle {
    x: number
    y: number
    vx: number
    vy: number
    radius: number

    private readonly getCanvasWidth: () => number
    private readonly getCanvasHeight: () => number
    private readonly ctx: CanvasRenderingContext2D

    constructor({ getCanvasWidth, getCanvasHeight, ctx }: ParticleDeps) {
        this.getCanvasWidth = getCanvasWidth
        this.getCanvasHeight = getCanvasHeight
        this.ctx = ctx

        this.x = Math.random() * getCanvasWidth()
        this.y = Math.random() * getCanvasHeight()
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.radius = Math.random() * 1.2 + 0.5
    }

    update() {
        this.x += this.vx
        this.y += this.vy

        const width = this.getCanvasWidth()
        const height = this.getCanvasHeight()

        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
    }

    draw() {
        const ctx = this.ctx
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(255, 255, 255, 0.4)"
        ctx.fill()
    }
}

interface HeroBackgroundProps {
    className?: string
}

export function HeroBackground({ className }: HeroBackgroundProps = {}) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const getCanvasWidth = () => canvas.width
        const getCanvasHeight = () => canvas.height

        const setCanvasSize = () => {
            if (!canvas) return
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        setCanvasSize()

        let particles: Particle[] = [];
        let particleCount = Math.min(window.innerWidth / 12, 80);

        // Create and reset particles on resize
        const createParticles = () => {
            particleCount = Math.min(window.innerWidth / 12, 80);
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle({ getCanvasWidth, getCanvasHeight, ctx }));
            }
        };

        createParticles();

        // Repopulate particles on resize to fit new canvas size
        const handleResize = () => {
            setCanvasSize();
            createParticles();
        }

        window.addEventListener("resize", handleResize);

        let animationFrameId: number;
        let isVisible = true;
        const visibilityObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
        );
        visibilityObserver.observe(canvas);

        const render = () => {
            animationFrameId = requestAnimationFrame(render);

            if (!isVisible || document.hidden) return;

            ctx.clearRect(0, 0, getCanvasWidth(), getCanvasHeight());

            // Update and draw connections
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                p1.update();
                p1.draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - distance / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
        }

        render();

        return () => {
            visibilityObserver.disconnect();
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        }
    }, [])

    return (
        <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
            {/* Base Dark Background */}
            <div className="absolute inset-0 bg-[#000000]" />

            {/* Gradient Layers for Depth */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent pointer-events-none" />
            
            {/* Animated Glow Orbs */}
            <div className="absolute -top-[10%] left-[10%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[120px] animate-beam pointer-events-none" />
            <div className="absolute top-[20%] right-[5%] w-[30vw] h-[30vw] bg-indigo-500/10 rounded-full blur-[100px] animate-beam [animation-delay:3s] pointer-events-none" />

            {/* Dot Grid with Gradient Mask */}
            <div
                className="absolute inset-0 dot-grid opacity-[0.15]"
                style={{
                    maskImage: "radial-gradient(circle at center, black, transparent 80%)",
                    WebkitMaskImage: "radial-gradient(circle at center, black, transparent 80%)"
                }}
            />

            {/* Constellation Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
            />

            {/* Bottom Fade */}
            <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-black to-transparent pointer-events-none" />
        </div>
    )
}
