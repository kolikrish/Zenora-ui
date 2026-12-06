import React, { useEffect } from 'react';

interface UnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UnlockModal: React.FC<UnlockModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(onClose, 5000);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6 backdrop-blur-sm">
      <div
        role="status"
        aria-live="polite"
        className="animate-scale-in pointer-events-auto relative w-[min(26rem,100%)] border border-white/10 bg-[#161616]/90 p-6 pr-12 text-left shadow-2xl shadow-indigo-950/40 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#666BFF]" />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8589ff]">
            Effect unlocked · Liquid Shatter
          </p>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-white/80">
          The metallic ribbons have shattered into a cloud of cosmic stardust. Move your pointer
          through the particles as they reform.
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="absolute right-4 top-4 flex h-7 w-7 cursor-pointer items-center justify-center text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};
