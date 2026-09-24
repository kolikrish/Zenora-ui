"use client"

import React from 'react'
import { 
    Code2, 
    Sliders, 
    Zap, 
    Layers, 
    Cpu, 
    MousePointer2,
    Sparkles
} from "lucide-react"
import { motion } from "framer-motion"

const featureList = [
    {
        icon: Zap,
        title: "GSAP Powered",
        desc: "Ultra-smooth, timeline-based animations for complex UI transitions and state-driven motion.",
    },
    {
        icon: Cpu,
        title: "Three.js / R3F",
        desc: "Immersive 3D experiences integrated directly into your React components via React Three Fiber.",
    },
    {
        icon: Sparkles,
        title: "Framer Motion",
        desc: "Physics-based animations that feel natural and responsive to every interaction.",
    },
    {
        icon: Code2,
        title: "Copy-Paste Ready",
        desc: "No complex installations. Just copy the code and drop it into your project with ease.",
    },
    {
        icon: Layers,
        title: "Modular Design",
        desc: "Components are built as high-level primitives that can be composed and extended.",
    },
    {
        icon: Sliders,
        title: "Tailwind Ready",
        desc: "Powered by Tailwind CSS utility classes for effortless customization and theming.",
    }
]

export function Features() {
    return (
        <section className="py-20 relative w-full overflow-hidden" id="features">
            {/* Background elements */}
            <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] opacity-30 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Section Header */}
                <div className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-badge mb-6"
                    >
                        Features
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6"
                    >
                        Maximize <span className="text-primary">efficiency</span> and impact
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[#ffffff60] font-light max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        Supercharge your development workflow with precision-crafted components designed for modern web applications.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featureList.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="group relative h-full flex flex-col p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-primary/20 transition-all duration-500 overflow-hidden">
                                {/* Hover Glow */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute -inset-x-20 -top-20 h-40 bg-primary/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500 shadow-2xl">
                                        <item.icon className="w-6 h-6 text-white/50 group-hover:text-primary transition-colors duration-500" />
                                    </div>
                                    
                                    <h3 className="text-xl md:text-2xl font-light text-white tracking-tight mb-4 group-hover:text-primary transition-colors duration-500">
                                        {item.title}
                                    </h3>
                                    
                                    <p className="text-sm md:text-base text-[#ffffff60] leading-relaxed group-hover:text-white/70 transition-colors duration-500">
                                        {item.desc}
                                    </p>
                                </div>
                                
                                {/* Bottom Accent Line */}
                                <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                                    <MousePointer2 className="w-4 h-4 text-primary rotate-45" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

