import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP } from "../../motion/gsap";
import { useFinePointer } from "../../motion/useMedia";
import { rememberOrigin } from "../../motion/transitionStore";
import { CATEGORY_LABELS, useProjectStore } from "../../data/projects";

/** Five projects picked out, with a screenshot that follows the cursor. */
export default function SelectedWork() {
  const { featured } = useProjectStore();
  const top = featured.slice(0, 5);
  const fine = useFinePointer();
  const [hovered, setHovered] = useState(null);
  const root = useRef(null);
  const preview = useRef(null);
  const movers = useRef(null);

  useGSAP(
    () => {
      if (!fine || !preview.current) return;
      movers.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.55, ease: "power3" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.55, ease: "power3" }),
        r: gsap.quickTo(preview.current, "rotation", { duration: 0.8, ease: "power3" }),
      };
    },
    { scope: root, dependencies: [fine, top.length > 0] }
  );

  const last = useRef(0);
  const onMove = (e) => {
    const m = movers.current;
    if (!m) return;
    m.x(e.clientX + 28);
    m.y(e.clientY - 120);
    // lean slightly into the direction of travel
    m.r(gsap.utils.clamp(-6, 6, (e.clientX - last.current) * 0.4));
    last.current = e.clientX;
  };

  if (top.length === 0) return null;

  return (
    <section ref={root} id="selected" aria-labelledby="selected-title" className="frame pt-21">
      <h2 id="selected-title" className="display text-4xl font-semibold" style={{ "--wdth": 90 }}>
        Selected work
      </h2>

      <ol className="mt-8 border-t rule" onPointerMove={fine ? onMove : undefined} onPointerLeave={() => setHovered(null)}>
        {top.map((p, i) => (
          <li key={p.slug} className="border-b rule">
            <Link
              to={`/work/${p.slug}`}
              onPointerEnter={() => setHovered(p)}
              onClick={(e) =>
                rememberOrigin(p.slug, fine ? preview.current?.querySelector("img.block") : e.currentTarget.querySelector("img"))
              }
              className={`group grid grid-cols-12 items-center gap-x-6 gap-y-3 py-6 transition-opacity duration-300 md:py-8 ${
                hovered && hovered.slug !== p.slug ? "md:opacity-40" : ""
              }`}
            >
              <span className="token col-span-2 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span
                className="display col-span-10 font-semibold text-ivory transition-[color,font-variation-settings] duration-500 group-hover:text-gold-light md:col-span-6"
                style={{ fontSize: "clamp(1.9rem, 4.6vw, 4.4rem)", lineHeight: 1, "--wdth": 85 }}
              >
                <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                  {p.title}
                </span>
              </span>
              <span className="col-span-12 line-clamp-3 text-sm text-silver md:col-span-3">{p.summary}</span>
              <span className="token col-span-12 md:col-span-2 md:text-right">
                {p.categories.map((c) => CATEGORY_LABELS[c]).join(", ")}
              </span>
              {!fine && (
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="col-span-12 aspect-[16/9] w-full rounded object-cover object-top"
                />
              )}
            </Link>
          </li>
        ))}
      </ol>

      {fine && (
        <div
          ref={preview}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 w-[380px] transition-[opacity,scale] duration-300"
          style={{ opacity: hovered ? 1 : 0, scale: hovered ? "1" : "0.85" }}
        >
          {top.map((p) => (
            <img
              key={p.slug}
              src={p.image}
              alt=""
              decoding="async"
              className={`aspect-[16/10] w-full rounded object-cover object-top shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] ${
                hovered?.slug === p.slug ? "block" : "hidden"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
