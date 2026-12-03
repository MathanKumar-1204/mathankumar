import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches &&
      !("ontouchstart" in window);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      // Never override cursor over text inputs/textareas
      if (target.closest("input, textarea, select")) {
        setIsHoveringInteractive(false);
        setHoverLabel("");
        return;
      }

      const labeled = target.closest("[data-cursor]");
      if (labeled) {
        setHoverLabel(labeled.getAttribute("data-cursor") || "");
        setIsHoveringInteractive(true);
        return;
      }

      const interactive = target.closest("a, button, [role='button']");
      setIsHoveringInteractive(Boolean(interactive));
      setHoverLabel("");
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!enabled || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]" aria-hidden="true">
      {/* Outer Gold Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hoverLabel ? 64 : isHoveringInteractive ? 42 : 28,
          height: hoverLabel ? 64 : isHoveringInteractive ? 42 : 28,
          borderColor: isHoveringInteractive
            ? "rgba(224, 197, 143, 0.85)"
            : "rgba(198, 167, 107, 0.45)",
          backgroundColor: hoverLabel
            ? "rgba(23, 21, 27, 0.82)"
            : isHoveringInteractive
            ? "rgba(198, 167, 107, 0.08)"
            : "transparent",
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[2px]"
      >
        {hoverLabel && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#E0C58F] font-medium">
            {hoverLabel}
          </span>
        )}
      </motion.div>

      {/* Center Dot */}
      {!hoverLabel && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: isHoveringInteractive ? 0.6 : 1,
          }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C6A76B]"
        />
      )}
    </div>
  );
};

export default CustomCursor;
