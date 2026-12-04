// Shared geometry for the "latent field": a point cloud that starts as
// diffuse noise and resolves into clusters, like documents settling into
// an embedding space. Used by both the WebGL scene and the 2D fallback.

export const FOCUS_AREAS = [
  "Software engineering",
  "Full stack development",
  "Applied AI",
  "Cloud engineering",
];

// Cluster centres sit to the right of the About text on wide screens.
export const CLUSTER_CENTRES = [
  [2.3, 1.75, 0.2],
  [5.0, 0.55, -0.8],
  [2.6, -1.35, 0.6],
  [5.3, -2.15, -0.3],
];

export const CAMERA = {
  fov: 40,
  startZ: 15,
  endZ: 10.5,
};

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand) {
  // Box–Muller
  const u = 1 - rand();
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Build the point data.
 *  diffuse  : start positions (wide, shallow noise volume)
 *  cluster  : end positions (around one of the cluster centres)
 *  near     : 0..1, how close the point lands to its centre (drives gold)
 *  hot      : 1 for a few "retrieved" points that glow in the diffuse state
 *  seed     : 0..1 per point, staggers the transition
 */
export function buildField(count) {
  const rand = mulberry32(1204);
  const diffuse = new Float32Array(count * 3);
  const cluster = new Float32Array(count * 3);
  const near = new Float32Array(count);
  const hot = new Float32Array(count);
  const seed = new Float32Array(count);
  const group = new Uint8Array(count);

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    diffuse[i3] = (rand() * 2 - 1) * 11;
    diffuse[i3 + 1] = (rand() * 2 - 1) * 6.5;
    diffuse[i3 + 2] = -7 + rand() * 9;

    const g = Math.floor(rand() * CLUSTER_CENTRES.length);
    group[i] = g;
    const [cx, cy, cz] = CLUSTER_CENTRES[g];
    // ~14% of points stay as background noise even when clustered
    const isNoise = rand() < 0.14;
    if (isNoise) {
      cluster[i3] = diffuse[i3] * 0.9;
      cluster[i3 + 1] = diffuse[i3 + 1] * 0.9;
      cluster[i3 + 2] = diffuse[i3 + 2] - 1.5;
      near[i] = 0;
    } else {
      const spread = 0.5 + rand() * 0.25;
      const dx = gaussian(rand) * spread;
      const dy = gaussian(rand) * spread * 0.85;
      const dz = gaussian(rand) * spread;
      cluster[i3] = cx + dx;
      cluster[i3 + 1] = cy + dy;
      cluster[i3 + 2] = cz + dz;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      near[i] = Math.max(0, 1 - d / 1.1);
    }
    hot[i] = rand() < 0.035 ? 1 : 0;
    seed[i] = rand();
  }

  return { count, diffuse, cluster, near, hot, seed, group };
}

/** Same projection the WebGL camera uses, for DOM labels and 2D fallback. */
export function project([x, y, z], cam, width, height) {
  const f = 1 / Math.tan(((cam.fov / 2) * Math.PI) / 180);
  const aspect = width / height;
  const depth = cam.z - z;
  const ndcX = ((x - cam.x) * f) / aspect / depth;
  const ndcY = ((y - cam.y) * f) / depth;
  return {
    x: (ndcX * 0.5 + 0.5) * width,
    y: (1 - (ndcY * 0.5 + 0.5)) * height,
    depth,
  };
}

export const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Camera state for a given scroll progress (0 = hero, 1 = About). */
export function cameraAt(progress, pointer = { x: 0, y: 0 }) {
  const t = smoothstep(0, 1, progress);
  return {
    fov: CAMERA.fov,
    x: t * 1.1 + pointer.x * 0.35,
    y: pointer.y * 0.25,
    z: CAMERA.startZ + (CAMERA.endZ - CAMERA.startZ) * t,
  };
}

// Brand colours as linear-ish RGB triplets for the shader / canvas
export const FIELD_COLOURS = {
  violet: [0x76 / 255, 0x62 / 255, 0x7f / 255],
  lavender: [0xa9 / 255, 0x95 / 255, 0xb8 / 255],
  gold: [0xe0 / 255, 0xc5 / 255, 0x8f / 255],
};
