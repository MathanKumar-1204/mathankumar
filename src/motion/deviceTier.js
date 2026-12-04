// Decide how much 3D the device should get.
//  "full"   : desktop-class GPU budget
//  "lite"   : capable mobile / small screens, fewer points, low DPR
//  "static" : no WebGL, reduced motion, data saver or weak hardware
export function getDeviceTier() {
  if (typeof window === "undefined") return "static";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return "static";

  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "static";
  } catch {
    return "static";
  }

  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const small = window.matchMedia("(max-width: 899px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (cores <= 2 || memory <= 2) return "static";
  if (small || coarse || cores <= 4) return "lite";
  return "full";
}
