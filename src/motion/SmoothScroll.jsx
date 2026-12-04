import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger and
 * Lenis share one clock. Disabled for reduced motion and touch devices,
 * where native scrolling is the better experience.
 */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return undefined;

    const instance = new Lenis({ duration: 1.1, smoothWheel: true, anchors: false });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    rafRef.current = tick;
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    if (import.meta.env.DEV) window.__lenis = instance; // handy for QA in dev

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to an element or y position, through Lenis when it is active. */
export function scrollToTarget(lenis, target, { immediate = false, offset = 0 } = {}) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (lenis) {
    lenis.scrollTo(el ?? target, { immediate, offset, duration: 1.4 });
    return;
  }
  const y =
    typeof target === "number"
      ? target
      : el
        ? el.getBoundingClientRect().top + window.scrollY + offset
        : 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: y, behavior: immediate || reduce ? "auto" : "smooth" });
}
