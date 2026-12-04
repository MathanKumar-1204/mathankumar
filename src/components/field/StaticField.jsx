import { useEffect, useMemo, useRef } from "react";
import {
  buildField,
  cameraAt,
  CLUSTER_CENTRES,
  FIELD_COLOURS,
  project,
  smoothstep,
} from "./fieldModel";

const rgb = (c, a) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;

/**
 * 2D canvas rendition of the latent field for devices without WebGL,
 * weak hardware or reduced motion. Redraws only when progress changes
 * (or never, when `frozenProgress` is given).
 */
export default function StaticField({ state, labelRefs, frozenProgress, active }) {
  const canvasRef = useRef(null);
  const field = useMemo(() => buildField(1400), []);
  const last = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let w = 0;
    let h = 0;

    const draw = (progress) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cam = cameraAt(progress);
      const { diffuse, cluster, near, hot, seed, count } = field;
      for (let i = 0; i < count; i += 1) {
        const i3 = i * 3;
        const s = seed[i] * 0.4;
        const p = smoothstep(s, s + 0.6, progress);
        const pos = [
          diffuse[i3] + (cluster[i3] - diffuse[i3]) * p,
          diffuse[i3 + 1] + (cluster[i3 + 1] - diffuse[i3 + 1]) * p,
          diffuse[i3 + 2] + (cluster[i3 + 2] - diffuse[i3 + 2]) * p,
        ];
        const pt = project(pos, cam, w, h);
        if (pt.depth <= 0.5) continue;
        const gold = hot[i] * (1 - p) + near[i] * near[i] * p;
        const r = Math.max(0.6, (14 / pt.depth) * (0.8 + 0.4 * near[i] * p));
        ctx.fillStyle = gold > 0.45 ? rgb(FIELD_COLOURS.gold, 0.85) : rgb(FIELD_COLOURS.lavender, 0.35 + 0.4 * near[i] * p);
        ctx.fillRect(pt.x - r / 2, pt.y - r / 2, r, r);
      }

      if (labelRefs?.current) {
        const labelAlpha = smoothstep(0.7, 0.95, progress);
        CLUSTER_CENTRES.forEach((c, i) => {
          const el = labelRefs.current[i];
          if (!el) return;
          const pt = project([c[0], c[1] + 0.95, c[2]], cam, w, h);
          el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
          el.style.opacity = labelAlpha.toFixed(3);
        });
      }
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      last.current = -1;
      draw(frozenProgress ?? state.current.progress);
    };

    const loop = () => {
      const p = frozenProgress ?? state.current.progress;
      if (Math.abs(p - last.current) > 0.002) {
        last.current = p;
        draw(p);
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (frozenProgress == null && active) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [field, frozenProgress, labelRefs, state, active]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
