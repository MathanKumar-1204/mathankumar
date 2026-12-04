import { useEffect, useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../../motion/gsap";
import { FRAME_COUNT, getSequence } from "../../motion/frameSequence";
import { scrollToTarget, useLenis } from "../../motion/SmoothScroll";
import { PERSONAL_INFO } from "../../data/portfolioData";

// Short lines narrating the network and dashboard parts of the sequence
const BEATS = [
  {
    id: "rag",
    text: "I architect RAG pipelines and AI chatbots, from vector search to deployment on Google Cloud.",
  },
  {
    id: "product",
    text: "And the full-stack products around them: dashboards, commerce platforms and interactive 3D web.",
  },
];

/**
 * Cover-fit. If a wide frame ends up on a tall screen (a landscape set on a
 * portrait window), keep more of it in view rather than a narrow strip.
 */
function draw(ctx, img, w, h) {
  const portrait = h > w * 1.1 && img.width > img.height;
  const scale = portrait
    ? Math.max(w / img.width, (h * 0.6) / img.height)
    : Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/**
 * Signature moment 1: a 60-frame sequence scrubbed by scroll. The name sits
 * over the opening frames, condenses along Mona Sans' width axis and hands
 * over to the nav wordmark; two beats narrate the rest of the film.
 */
export default function Hero({ ready }) {
  const root = useRef(null);
  const canvasRef = useRef(null);
  const frame = useRef({ target: 0, request: null });
  const lenis = useLenis();

  // Canvas: size to the viewport, paint only when the frame changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const seq = getSequence();
    let raf = 0;
    let w = 0;
    let h = 0;
    let drawn = null;

    const render = () => {
      raf = 0;
      const img = seq.nearest(Math.round(frame.current.target));
      if (!img || img === drawn) return;
      draw(ctx, img, w, h);
      drawn = img;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawn = null;
      request();
    };

    const state = frame.current;
    state.request = request;
    resize();
    window.addEventListener("resize", resize);
    const unsubscribe = seq.subscribe(() => {
      drawn = null; // a closer frame may have arrived
      request();
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      unsubscribe();
      state.request = null;
    };
  }, []);

  // Entrance, once the loader has gone
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.1 } })
          .from(".hero-line", { yPercent: 105, stagger: 0.08 })
          .from(".hero-meta", { autoAlpha: 0, y: 16, stagger: 0.08, duration: 0.8 }, "-=0.7");
      });
    },
    { scope: root, dependencies: [ready] }
  );

  // Scroll: pin, scrub the frames, narrate, hand the name to the nav
  useGSAP(
    () => {
      const wordmark = document.querySelector("[data-nav-wordmark]");
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (wordmark) gsap.set(wordmark, { opacity: 0 });
        gsap.set(".hero-beat", { autoAlpha: 0, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".hero-pin",
            start: "top top",
            end: "+=340%",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => {
              // reach the last frame slightly before the pin ends
              frame.current.target = Math.min(FRAME_COUNT - 1, self.progress * 1.06 * (FRAME_COUNT - 1));
              frame.current.request?.();
            },
          },
        });

        // Timeline runs 0 → 1 across the whole pinned range
        tl.fromTo(
          ".hero-name",
          { "--wdth": 125 },
          { "--wdth": 75, scale: 0.42, yPercent: -40, duration: 0.18 },
          0
        )
          .to(".hero-copy, .hero-cue", { autoAlpha: 0, y: -40, duration: 0.08 }, 0)
          .to(".hero-name", { autoAlpha: 0, duration: 0.05 }, 0.13);
        if (wordmark) tl.to(wordmark, { opacity: 1, duration: 0.05 }, 0.14);

        tl.to(".hero-beat-rag", { autoAlpha: 1, y: 0, duration: 0.06 }, 0.34)
          .to(".hero-beat-rag", { autoAlpha: 0, y: -30, duration: 0.06 }, 0.56)
          .to(".hero-beat-product", { autoAlpha: 1, y: 0, duration: 0.06 }, 0.7)
          .to(".hero-beat-product", { autoAlpha: 0, y: -30, duration: 0.05 }, 0.9)
          // hand over to the page colour, where the field takes over
          .to(".hero-fade", { opacity: 1, duration: 0.08 }, 0.92);

        return () => {
          if (wordmark) gsap.set(wordmark, { clearProps: "opacity" });
        };
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative bg-black">
      <div className="hero-pin relative h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {/* legibility where the text sits */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 md:bg-gradient-to-r md:from-black/75 md:via-black/15 md:to-transparent"
          aria-hidden="true"
        />
        <div className="hero-fade pointer-events-none absolute inset-0 bg-ink opacity-0" aria-hidden="true" />

        <div className="frame relative flex h-full flex-col justify-end pb-[9vh] pt-[calc(var(--nav-h)+4vh)]">
          <h1
            id="hero-title"
            className="hero-name display origin-bottom-left font-bold text-ivory will-change-transform"
            style={{ "--wdth": 125, fontSize: "clamp(4.2rem, 15.5vw, 15.5rem)", lineHeight: 0.86 }}
          >
            <span className="sr-only">G. </span>
            <span className="mask-line">
              <span className="hero-line block">Mathan</span>
            </span>
            <span className="mask-line">
              <span className="hero-line block">Kumar</span>
            </span>
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
            <button
              type="button"
              onClick={() => scrollToTarget(lenis, "#about")}
              className="hero-cue hero-meta order-2 flex items-center gap-3 self-end text-sm text-silver hover:text-ivory md:order-1 md:col-span-4"
            >
              <span className="relative block h-10 w-px overflow-hidden bg-ink-high" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.4s_ease-in-out_infinite] bg-gold" />
              </span>
              Scroll to explore
            </button>

            <div className="hero-copy order-1 md:order-2 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
              <p className="hero-meta text-lg leading-snug text-ivory">
                Software engineer and AI developer in {PERSONAL_INFO.location.split(",")[0]}. I build
                retrieval systems, full-stack products and interactive 3D web experiences.
              </p>
              <p className="hero-meta mt-5 flex items-center gap-3 text-sm text-silver">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                Open to software engineering and AI roles
              </p>
            </div>
          </div>

          {BEATS.map((b) => (
            <p
              key={b.id}
              className={`hero-beat hero-beat-${b.id} invisible absolute bottom-[12vh] left-[var(--gutter)] max-w-[min(36rem,80vw)] text-2xl font-medium leading-tight text-ivory motion-reduce:hidden`}
            >
              {b.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
