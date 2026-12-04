import { lazy, Suspense, useState } from "react";
import { getDeviceTier } from "../../motion/deviceTier";
import StaticField from "./StaticField";

// three.js + R3F are only downloaded on devices that will use them
const LatentFieldGL = lazy(() => import("./LatentFieldGL"));

/**
 * The latent field behind the hero and About sections.
 * `state.current.progress` (0..1) is written by a ScrollTrigger in Home.
 */
export default function LatentField({ state, active, labelRefs, reducedMotion }) {
  const [tier] = useState(getDeviceTier);

  if (reducedMotion) {
    return <StaticField state={state} frozenProgress={0.35} active={false} />;
  }

  if (tier === "static") {
    return <StaticField state={state} labelRefs={labelRefs} active={active} />;
  }

  const full = tier === "full";
  return (
    <Suspense fallback={<StaticField state={state} labelRefs={labelRefs} active={active} />}>
      <LatentFieldGL
        state={state}
        active={active}
        labelRefs={labelRefs}
        count={full ? 4200 : 1500}
        dpr={full ? [1, 1.75] : [1, 1.25]}
      />
    </Suspense>
  );
}
