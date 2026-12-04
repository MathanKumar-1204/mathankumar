import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { ScrollTrigger, useGSAP } from "../motion/gsap";
import { scrollToTarget, useLenis } from "../motion/SmoothScroll";
import { useReducedMotion } from "../motion/useMedia";
import { smoothstep, FOCUS_AREAS } from "../components/field/fieldModel";

import Loader3D from "../components/home/Loader3D";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import LatentField from "../components/field/LatentField";
import ProjectFolders from "../components/home/ProjectFolders";
import SelectedWork from "../components/home/SelectedWork";
import Experience from "../components/home/Experience";
import Capabilities from "../components/home/Capabilities";
import Recognition from "../components/home/Recognition";
import Contact from "../components/home/Contact";

const INTRO_KEY = "intro-seen";
// Scroll positions per history entry, so "back" returns the reader to
// where they were. Kept in memory: a reload starts fresh.
const positions = new Map();

function shouldPlayIntro() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.location.hash) return false; // deep links go straight to content
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
}

export default function Home() {
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  const { hash, key: locationKey } = useLocation();
  const navType = useNavigationType();

  const [intro, setIntro] = useState(shouldPlayIntro);
  const [fieldActive, setFieldActive] = useState(true);
  const latentRef = useRef(null);
  const fieldState = useRef({ progress: 0 });
  const labelRefs = useRef([]);
  const fieldLayer = useRef(null);

  useEffect(() => {
    document.title = "G. Mathan Kumar | Software Engineer & AI Developer";
  }, []);

  // Drive the field from scroll across About, after the hero film ends
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: latentRef.current,
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: (self) => {
          const progress = smoothstep(0.1, 0.55, self.progress);
          fieldState.current.progress = progress;
          // Small screens have no free column for the field: dim it behind text
          if (fieldLayer.current) {
            const dim = window.innerWidth < 768 ? 0.7 * smoothstep(0.35, 0.7, progress) : 0;
            fieldLayer.current.style.opacity = String(1 - dim);
          }
        },
        onToggle: (self) => setFieldActive(self.isActive),
      });
    },
    { scope: latentRef }
  );

  // Remember the reader's position for this history entry
  useEffect(() => {
    let raf = 0;
    const save = () => {
      raf = 0;
      positions.set(locationKey, window.scrollY);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(save);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [locationKey]);

  // Arriving with a #hash, or coming back via the browser: put the reader
  // where they expect to be, after ScrollTrigger has measured the page.
  useEffect(() => {
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (hash) {
          scrollToTarget(lenis, hash, { immediate: true });
        } else if (navType === "POP" && positions.get(locationKey) > 0) {
          scrollToTarget(lenis, positions.get(locationKey), { immediate: true });
        }
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, lenis]);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode */
    }
    setIntro(false);
  };

  // Refresh trigger positions once web fonts change text metrics
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <main id="main">
      {intro && <Loader3D onDone={finishIntro} />}

      <Hero ready={!intro} />

      <div ref={latentRef} className="relative">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div ref={fieldLayer} className="sticky top-0 h-[100lvh] overflow-hidden">
            <LatentField
              state={fieldState}
              active={fieldActive}
              labelRefs={reducedMotion ? null : labelRefs}
              reducedMotion={reducedMotion}
            />
            {!reducedMotion && (
              <div className="hidden md:block">
                {FOCUS_AREAS.map((label, i) => (
                  <span
                    key={label}
                    ref={(el) => (labelRefs.current[i] = el)}
                    className="absolute left-0 top-0 whitespace-nowrap text-sm text-gold-light opacity-0"
                  >
                    {label}
                  </span>
                ))}
              </div>
            )}
            {/* keeps text legible over the field */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
          </div>
        </div>

        <About />
      </div>

      <ProjectFolders />
      <SelectedWork />
      <Experience />
      <Capabilities />
      <Recognition />
      <Contact />
    </main>
  );
}

