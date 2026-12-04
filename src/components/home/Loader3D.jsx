import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../../motion/gsap";
import { getSequence } from "../../motion/frameSequence";

const POINTS = 120;
const MIN_MS = 900; // long enough to read, short enough not to annoy
const MAX_MS = 2600; // never hold the page hostage to the network
const ENOUGH = 0.34; // first ~20 frames: enough to start scrubbing

// Even spread of points on a sphere (Fibonacci lattice)
const SPHERE = Array.from({ length: POINTS }, (_, i) => {
  const y = 1 - (i / (POINTS - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const theta = i * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, gold: i % 5 === 0 };
});

/**
 * Opening loader: a rotating point-sphere (the "latent space" motif) with a
 * real percentage from the hero frames loading. It exits by flying through
 * the sphere, then the panel lifts away. Click or any key skips it.
 */
export default function Loader3D({ onDone }) {
  const root = useRef(null);
  const dots = useRef([]);
  const [pct, setPct] = useState(0);

  // Spin the sphere: project each point, scale and fade by depth
  useEffect(() => {
    const state = { a: 0, b: 0.45 };
    const size = () => Math.min(window.innerWidth, window.innerHeight) * 0.2;
    let radius = size();
    const onResize = () => (radius = size());
    window.addEventListener("resize", onResize);

    const tick = (time) => {
      state.a = time * 0.6;
      const ca = Math.cos(state.a);
      const sa = Math.sin(state.a);
      const cb = Math.cos(state.b);
      const sb = Math.sin(state.b);
      for (let i = 0; i < POINTS; i += 1) {
        const el = dots.current[i];
        if (!el) continue;
        const p = SPHERE[i];
        const x = p.x * ca - p.z * sa;
        const z1 = p.x * sa + p.z * ca;
        const y = p.y * cb - z1 * sb;
        const z = p.y * sb + z1 * cb;
        const depth = (z + 1) / 2; // 0 back, 1 front
        const persp = 1 / (1.9 - z * 0.6);
        el.style.transform = `translate3d(${x * radius * persp * 1.5}px, ${y * radius * persp * 1.5}px, 0) scale(${0.45 + depth * 0.9})`;
        el.style.opacity = String(0.18 + depth * 0.82);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useGSAP(
    () => {
      const seq = getSequence();
      const started = performance.now();
      const shown = { v: 0 };
      let finished = false;

      const exit = gsap.timeline({ paused: true, onComplete: onDone });
      exit
        .to(".loader-meta", { autoAlpha: 0, y: -12, duration: 0.3, ease: "power2.in" })
        .to(".loader-sphere", { scale: 7, autoAlpha: 0, duration: 0.9, ease: "expo.in" }, 0)
        .to(root.current, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, 0.55);

      const finish = () => {
        if (finished) return;
        finished = true;
        unsubscribe();
        gsap.to(shown, {
          v: 100,
          duration: 0.25,
          overwrite: true,
          onUpdate: () => setPct(Math.round(shown.v)),
        });
        exit.play(); // the meta fade covers the last few percent
      };

      let unsubscribe = () => {};
      unsubscribe = seq.subscribe((p) => {
        if (finished) return;
        const target = Math.min(1, p / ENOUGH) * 100;
        gsap.to(shown, { v: target, duration: 0.4, overwrite: true, onUpdate: () => setPct(Math.round(shown.v)) });
        if (target >= 100) {
          const wait = Math.max(0, MIN_MS - (performance.now() - started));
          gsap.delayedCall(wait / 1000, finish);
        }
      });
      const cap = gsap.delayedCall(MAX_MS / 1000, finish);

      const skip = () => {
        finished = true;
        exit.progress(1);
      };
      const el = root.current;
      window.addEventListener("keydown", skip, { once: true });
      el.addEventListener("pointerdown", skip, { once: true });
      return () => {
        unsubscribe();
        cap.kill();
        window.removeEventListener("keydown", skip);
        el.removeEventListener("pointerdown", skip);
      };
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-ink"
    >
      <div className="loader-sphere relative h-0 w-0" aria-hidden="true">
        {SPHERE.map((p, i) => (
          <span
            key={i}
            ref={(el) => (dots.current[i] = el)}
            className={`absolute -left-[3px] -top-[3px] block h-[6px] w-[6px] rounded-full will-change-transform ${
              p.gold ? "bg-gold-light" : "bg-lavender"
            }`}
            style={{ opacity: 0 }}
          />
        ))}
      </div>

      <div className="loader-meta absolute inset-x-0 bottom-[12vh] flex flex-col items-center gap-3 text-center">
        <p className="display text-xl font-semibold text-ivory" style={{ "--wdth": 110 }}>
          Mathan Kumar
        </p>
        <p className="font-mono text-sm tabular-nums text-silver">{String(pct).padStart(3, "0")}%</p>
      </div>
    </div>
  );
}
