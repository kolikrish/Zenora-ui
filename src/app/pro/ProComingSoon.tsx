"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export function ProComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 py-20 overflow-hidden font-sans">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[400px] md:h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)] opacity-30 pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group "
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(99,103,255,0.2)]"
        >
          <Sparkles className="w-3.5 h-3.5" /> Pro Plan • Launching Soon
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white font-heading leading-[1.08]"
        >
          Zenora Pro Components <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-300 to-white">
            Are Coming Soon
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/60 text-base sm:text-lg md:text-lg max-w-2xl mx-auto font-light leading-relaxed"
        >
          We are polishing premium 3D animations, WebGL visual effects, and complete design systems. Payment checkout and Pro component downloads will be enabled shortly.
        </motion.p>

        {/* Early Access Waitlist Form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-md mx-auto pt-4"
        >
          {submitted ? (
            <div className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-primary/10 border border-primary/30 text-emerald-400 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>You&apos;re on the early access list! We&apos;ll notify you first when Pro goes live.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for early access"
                required
                className="w-full bg-white/[0.03] border border-white/15 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/60 transition-all font-light"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-primary hover:bg-primary/90 text-white text-sm font-medium transition-all shadow-[0_0_25px_rgba(99,103,255,0.3)] shrink-0 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Notify Me</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
