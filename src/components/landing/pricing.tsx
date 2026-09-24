"use client"

import React, { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

import Link from 'next/link';

const PricingCard = ({
    title,
    price, 
    description, 
    features,
    buttonText,
    href = "/pro",
    popular = false,
    delay = 0 
}: { 
    title: string; 
    price: string; 
    description: string; 
    features: string[]; 
    buttonText: string; 
    href?: string;
    popular?: boolean;
    delay?: number;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${
                popular 
                ? 'bg-primary/[0.03] border-primary shadow-[0_0_40px_rgba(99,103,255,0.1)] md:scale-105 z-10' 
                : 'bg-white/[0.01] border-white/5 hover:border-white/10'
            }`}
        >
            {popular && (
                <>
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-20">
                        Most Popular
                    </div>
                    {/* Inner Glow */}
                    <div className="absolute inset-x-0 top-0 h-24 bg-primary/10 blur-2xl rounded-t-3xl -z-10" />
                </>
            )}
            
            <div className="mb-8">
                <h3 className="text-xl font-heading font-medium text-white mb-2">{title}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">${price}</span>
                    <span className="text-white/40 text-sm">/mo</span>
                </div>
                <p className="mt-4 text-white/50 text-sm leading-relaxed">
                    {description}
                </p>
            </div>

            <div className="flex-1 space-y-4 mb-8">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <div className={`mt-1 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                            popular ? 'bg-primary/20' : 'bg-white/5'
                        }`}>
                            <Check className={`w-3 h-3 ${popular ? 'text-primary' : 'text-white/40'}`} />
                        </div>
                        <span className="text-white/70 text-sm">{feature}</span>
                    </div>
                ))}
            </div>

            <Link href={href} className={`w-full text-center py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                popular 
                ? 'bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(99,103,255,0.3)]' 
                : 'bg-white hover:bg-white/90 text-black'
            }`}>
                {buttonText}
            </Link>
        </motion.div>
    );
};

export function Pricing() {
    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    );

    const plans = [
        {
            title: "Starter",
            price: "0",
            description: "Perfect for personal projects and exploring Zenora UI possibilities.",
            buttonText: "Get Started",
            href: "/docs",
            features: [
                "50+ Core Components",
                "Community Support",
                "Basic Documentation",
                "Open Source updates",
                "Responsive Layouts"
            ]
        },
        {
            title: "Pro",
            price: "19",
            description: "Unlock premium animated components and professional design assets.",
            buttonText: "Go Pro",
            href: "/pro",
            popular: true,
            features: [
                "Everything in Starter",
                "Premium Animated Components",
                "Figma Design Files",
                "Priority Support",
                "Commercial License",
                "Early Access to new features"
            ]
        },
        {
            title: "Enterprise",
            price: "49",
            description: "Advanced tools and dedicated support for large teams and organizations.",
            buttonText: "Contact Sales",
            href: "/pro",
            features: [
                "Everything in Pro",
                "Custom Component Development",
                "Team Collaboration Tools",
                "Dedicated Account Manager",
                "White-labeling Options",
                "SLA & Compliance"
            ]
        }
    ];

    return (
        <section className="relative py-24 px-4 overflow-hidden" id="pricing">
            {/* Dot Grid Background */}
            <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] opacity-40 pointer-events-none" />
            
            {/* Background decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none animate-beam" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none animate-beam [animation-delay:2s]" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                {!mounted ? null : (
                    <>
                        <div className="text-center mb-16 px-4">
                            <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-badge"
                    >
                        Pricing
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6"
                    >
                        Simple, Transparent <span className="text-primary">Pricing</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        Choose the plan that fits your project needs and start building stunning interfaces today.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch md:items-center">
                    {plans.map((plan, index) => (
                        <PricingCard key={index} {...plan} delay={index * 0.1} />
                    ))}
                </div>
                    </>
                )}
            </div>
        </section>
    );
}
