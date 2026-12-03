import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../theme/motionVariants";

const LoaderScreen = ({ onComplete }) => {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = prefersReduced ? 400 : 1650;
    const timer = setTimeout(() => {
      onComplete?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="fixed inset-0 z-[100] bg-[#17151B] flex flex-col items-center justify-center px-6"
      aria-label="Loading portfolio"
    >
      {/* Subtle Dusty Purple Radial Glow */}
      <div
        className="absolute w-[380px] h-[380px] rounded-full opacity-35 blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(118, 98, 127, 0.55) 0%, rgba(23, 21, 27, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6">
        {/* Monogram Badge */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="w-16 h-16 rounded-2xl bg-[#211D26] border border-[#C6A76B]/45 flex items-center justify-center shadow-gold-glow"
        >
          <span className="font-display text-2xl font-bold tracking-wider text-[#E0C58F]">
            MK
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="space-y-1"
        >
          <p className="font-display text-lg sm:text-xl font-semibold text-[#F4F0F5]">
            G. Mathan Kumar
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6A76B]">
            Software &amp; AI Engineer
          </p>
        </motion.div>

        {/* Gold Progress Bar */}
        <div className="w-48 h-[2px] rounded-full bg-[#29232F] overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
            style={{ originX: 0 }}
            className="h-full bg-gradient-to-r from-[#76627F] via-[#C6A76B] to-[#E0C58F]"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LoaderScreen;
