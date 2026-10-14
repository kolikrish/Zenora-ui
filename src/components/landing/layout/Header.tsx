"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Logo from "./Logo"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

export default function Header({ overlay = false, section }: { overlay?: boolean; section?: string }) {
    const pathname = usePathname()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "Components", href: "/components" },
        { name: "UI kit", href: "/charts" },
        { name: "MCP", href: "/mcp"},
        { name: "Docs", href: "/docs" },
    ]

    return (
        <>
            {!overlay && <div className="h-[104px] w-full shrink-0" aria-hidden="true" />}
            <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`
                    pointer-events-auto
                    relative w-full max-w-5xl flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500
                    ${isScrolled 
                        ? "bg-black/40 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl" 
                        : "bg-transparent border-transparent"}
                    border
                `}
            >
                {/* Logo Section */}
                <Link href="/" className="relative z-10 flex items-center gap-2">
                    <Logo size={30} />
                    <span className="font-display font-medium text-[19px] tracking-tight text-chalk hidden sm:block">Zenora UI</span>
                </Link>

                {/* Desktop Nav Links */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-light text-white/50 hover:text-white transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Rights Edge */}
                <div className="flex items-center gap-4 relative z-10">
                    <div className="hidden sm:block">
                        {/* Original Button */}
                        {/* <Link
                            href="/docs"
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:scale-105 transition-all active:scale-95"
                        >
                            Get Started
                        </Link> */}

                        {/* From Uiverse.io by alexmaracinaru */}
                        <Link href="/docs" className="cta">
                            <span>Get Started</span>
                            <svg width="15px" height="10px" viewBox="0 0 13 10">
                                <path d="M1,5 L11,5" />
                                <polyline points="8 1 12 5 8 9" />
                            </svg>
                        </Link>
                    </div>
                    
                    {/* Mobile Menu Toggle */}
                    <button 
                        className="md:hidden text-white/70 hover:text-white transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="absolute top-full left-0 right-0 mt-4 p-4 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-2xl md:hidden overflow-hidden"
                        >
                            <div className="flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="px-4 py-2 text-base font-light text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="h-px bg-white/5 mx-4 my-2" />
                                <div className="px-4 pb-2">
                                    <Link
                                        href="/docs"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-center w-full py-3 rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 text-white font-bold"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </header>
        </>
    )
}
