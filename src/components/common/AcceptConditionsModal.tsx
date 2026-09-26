"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Shield, X, Check } from "lucide-react";

const STORAGE_KEY = "zenora_conditions_accepted";

export default function AcceptConditionsModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already accepted or acknowledged the conditions
    try {
      const accepted = localStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        // Slight delay to let page mount smoothly first
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1000);
        return () => clearTimeout(timer);
      }
    } catch {
      // Handle private browsing or localStorage disabled
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore
    }
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "essential_only");
    } catch {
      // ignore
    }
    setIsVisible(false);
  };

  const handleClose = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      // ignore
    }
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="region"
          aria-label="Terms and privacy notice"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-auto sm:max-w-md pointer-events-auto"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#090a10]/95 p-4 sm:p-5 shadow-2xl shadow-black/80 backdrop-blur-xl">
            {/* Top accent light */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#6367FF]/60 to-transparent" />
            
            {/* Radial ambient glow */}
            <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#6367FF]/15 blur-2xl" />

            <div className="flex items-start gap-3.5">
              {/* Badge Icon */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#6367FF]/30 bg-[#6367FF]/10 text-[#6367FF] shadow-inner shadow-[#6367FF]/20">
                <Shield className="h-4 w-4" />
              </div>

              {/* Text Content */}
              <div className="flex-1 pr-4">
                <h3 className="text-sm font-semibold tracking-tight text-white flex items-center gap-1.5">
                  Accept Conditions
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  We use essential local storage and analytics cookies to personalize your experience, preserve component states, and optimize performance. By continuing, you agree to our{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-zinc-300 underline underline-offset-2 transition-colors hover:text-[#818cf8]"
                  >
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-zinc-300 underline underline-offset-2 transition-colors hover:text-[#818cf8]"
                  >
                    Privacy Policy
                  </Link>.
                </p>
              </div>

              {/* Dismiss Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Dismiss notice"
                className="shrink-0 -mr-1 -mt-1 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Actions */}
            <div className="mt-4 flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDecline}
                className="rounded-xl px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="group flex items-center gap-1.5 rounded-xl bg-[#6367FF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-[#6367FF]/25 transition-all hover:bg-[#5257f5] hover:shadow-[#6367FF]/40 active:scale-95"
              >
                <Check className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                <span>Accept Conditions</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
