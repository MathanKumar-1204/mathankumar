import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../../motion/gsap";
import { getStackLayers } from "../../data/projects";

/**
 * The project's real stack, grouped into layers and drawn as a flow.
 * Built only from the technologies listed for the project.
 */
export default function ArchitectureDiagram({ stack }) {
  const root = useRef(null);
  const layers = getStackLayers(stack);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          defaults: { ease: "expo.out", duration: 0.9 },
        });
        tl.from(".arch-layer", { autoAlpha: 0, y: 24, stagger: 0.16 }).from(
          ".arch-link",
          { scaleX: 0, scaleY: 0, stagger: 0.16, duration: 0.6, ease: "power2.inOut" },
          0.2
        );
      });
    },
    { scope: root }
  );

  if (layers.length === 0) return null;

  return (
    <figure ref={root}>
      <ol className="flex flex-col items-stretch md:flex-row">
        {layers.map((layer, i) => (
          <li key={layer.id} className="flex flex-col md:flex-1 md:flex-row md:items-stretch">
            <div className="arch-layer flex-1 border border-ink-high bg-ink-raised p-5">
              <p className="text-sm text-lavender">{layer.label}</p>
              <ul className="mt-4 space-y-2">
                {layer.items.map((t) => (
                  <li key={t} className="token text-ivory">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 && (
              <span aria-hidden="true" className="flex items-center justify-center py-2 md:px-2 md:py-0">
                <span className="arch-link block h-6 w-px origin-top bg-gold md:h-px md:w-8 md:origin-left" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm text-silver">
        Stack grouped by layer, from the technologies listed for this project.
      </figcaption>
    </figure>
  );
}
