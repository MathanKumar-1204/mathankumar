import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../theme/motionVariants";

const NAME_CHARS = "MATHAN KUMAR".split("");

const LoaderScreen = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setPercent(100);
      const timer = setTimeout(() => onComplete?.(), 350);
      return () => clearTimeout(timer);
    }

    const totalDuration = 1850;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);
      // Cubic ease-out for natural progression
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => onComplete?.(), 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        clipPath: "inset(0 0 100% 0)",
        transition: { duration: 0.65, ease: EASE_OUT_EXPO },
      }}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[100] bg-[#17151B] flex flex-col items-center justify-center px-6 overflow-hidden"
      aria-label="Loading portfolio"
    >
      {/* Subtle Architectural Grid & Moving Radial Glow */}
      <div className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none" />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.28, 0.42, 0.28],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[440px] h-[440px] rounded-full blur-[130px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(118, 98, 127, 0.6) 0%, rgba(198, 167, 107, 0.16) 45%, rgba(23, 21, 27, 0) 75%)",
        }}
        aria-hidden="true"
      />

      {/* Geometric Rotating Frame */}
      <motion.div
        initial={{ opacity: 0, rotate: -12, scale: 0.9 }}
        animate={{ opacity: 0.25, rotate: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#C6A76B]/25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center space-y-6">
        {/* Monogram Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="w-14 h-14 rounded-2xl bg-[#211D26] border border-[#C6A76B]/45 flex items-center justify-center shadow-gold-glow"
        >
          <span className="font-display text-xl font-bold tracking-wider text-[#E0C58F]">
            MK
          </span>
        </motion.div>

        {/* Staggered Identity Reveal */}
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.18em] text-[#F4F0F5] flex justify-center flex-wrap">
            {NAME_CHARS.map((ch, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.08 + idx * 0.025,
                  ease: EASE_OUT_EXPO,
                }}
                className={ch === " " ? "w-2.5" : ""}
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C6A76B]"
          >
            Software Engineer | AI Developer
          </motion.p>
        </div>

        {/* Progress Bar + Live Percentage Counter */}
        <div className="w-full max-w-xs space-y-2.5 pt-2">
          <div className="flex items-center justify-between font-mono text-xs text-[#AAA2AF]">
            <span>Initializing Experience</span>
            <span className="text-[#E0C58F] font-semibold tabular-nums">
              {String(percent).padStart(2, "0")}%
            </span>
          </div>

          <div className="w-full h-[2px] rounded-full bg-[#29232F] overflow-hidden">
            <div
              style={{ width: `${percent}%` }}
              className="h-full bg-gradient-to-r from-[#76627F] via-[#C6A76B] to-[#E0C58F] transition-[width] duration-75 ease-out"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoaderScreen;
