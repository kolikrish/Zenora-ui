"use client"

import { useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle } from 'lucide-react';

const faqs = [
    {
        question: "Is Zenora UI free for commercial use?",
        answer: "Yes, Zenora UI is 100% open source under the MIT license. You can use all free components in personal, client, and commercial projects with zero attribution required."
    },
    {
        question: "How do I install and add components to my project?",
        answer: "You have complete flexibility: run `npx zenora-ui-registry add <component>` via our CLI to inject components directly, prompt your AI agent using our Model Context Protocol (MCP) server, or copy-paste clean single-file source code directly into your repository."
    },
    {
        question: "Is there any extra configuration or vendor lock-in?",
        answer: "Zero extra configuration required. There are no bloated runtime packages or proprietary wrappers. Components are standard Tailwind CSS and React/Next.js files that you own 100% in your own codebase."
    },
    {
        question: "Can I customize component animations and styles?",
        answer: "Yes! Every component is delivered as readable, uncompiled source code styled with Tailwind CSS and animated with GSAP or Motion. You can tweak props, timing, colors, and layout directly in your project."
    },
    {
        question: "How does the AI-Native MCP (Model Context Protocol) integration work?",
        answer: "Zenora provides an AI-native MCP server that connects directly with AI coding assistants like Cursor, Claude Desktop, and Windsurf, allowing your AI agent to discover, inspect, and implement Zenora components contextually."
    },
    {
        question: "Is it compatible with Next.js App Router and React 19?",
        answer: "Absolutely. Every component is optimized for Next.js App Router and React 19 with 'use client' directives where necessary and smooth 60fps Framer Motion transitions."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const mounted = useSyncExternalStore(
        () => () => { },
        () => true,
        () => false
    );

    return (
        <section className="py-32 relative overflow-hidden" id="faq">
            {/* Background elements */}
            <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] opacity-30 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            </div>

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                {!mounted ? null : (
                    <>
                        <div className="text-center mb-20">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="section-badge mb-6"
                            >
                                FAQ
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                                className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6"
                            >
                                Common <span className="text-primary italic">Questions</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                className="text-[#ffffff60] font-light max-w-xl mx-auto text-lg"
                            >
                                Everything you need to know about Zenora UI. Can&apos;t find the answer?
                                Join our Discord community.
                            </motion.p>
                        </div>

                        <div className="space-y-4 max-w-3xl mx-auto">
                            {faqs.map((faq, index) => {
                                const isOpen = openIndex === index;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className={`group rounded-[24px] border transition-all duration-500 overflow-hidden ${isOpen
                                                ? 'bg-white/3 border-primary/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
                                                : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/2'
                                            }`}
                                    >
                                        <button
                                            className="w-full px-8 py-6 flex items-center justify-between gap-6 text-left focus:outline-none"
                                            onClick={() => setOpenIndex(isOpen ? null : index)}
                                        >
                                            <span className={`text-lg md:text-xl font-light tracking-tight transition-colors duration-500 ${isOpen ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>
                                                {faq.question}
                                            </span>
                                            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-500 ${isOpen
                                                    ? 'border-primary/50 bg-primary/10 text-primary rotate-180'
                                                    : 'border-white/10 text-white/30 group-hover:border-white/20'
                                                }`}>
                                                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            </div>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                                >
                                                    <div className="px-8 pb-8 pt-0">
                                                        <div className="h-px w-full bg-white/5 mb-6" />
                                                        <p className="text-[#ffffff60] font-light leading-relaxed text-base md:text-lg">
                                                            {faq.answer}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                )
                            })}
                        </div>

                        {/* Bottom CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mt-16 flex flex-col items-center gap-6"
                        >
                            <div className="h-px w-12 bg-primary/30" />
                            <p className="text-white/40 font-light text-sm tracking-widest uppercase">Still have questions?</p>
                            <a
                                href="https://www.linkedin.com/in/krish-koli-21291a285/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/3 border border-white/10 hover:bg-white/6 hover:border-white/20 transition-all text-white font-light group"
                            >
                                <MessageCircle className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                                Chat with the Founder
                            </a>
                        </motion.div>
                    </>
                )}
            </div>
        </section>
    );
}
