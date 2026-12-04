// Preloads the hero image sequence and reports real progress, so the
// loader can wait on something meaningful (and never longer than a cap).

export const FRAME_COUNT = 60;

function framePath(size, i) {
  return `/sequence/${size}/frame_${String(i + 1).padStart(3, "0")}.webp`;
}

/** Load order: first frame, then a coarse pass, then everything else. */
function priorityOrder(count) {
  const order = [0];
  for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
    if (step === 1) break;
  }
  return order;
}

/**
 * Phones and portrait tablets get the 9:16 version of the film, so it fills
 * the screen instead of being cropped to a sliver of the 16:9 frames.
 */
function pickSize() {
  if (typeof window === "undefined") return "lg";
  const mq = (q) => window.matchMedia(q).matches;
  if (mq("(orientation: portrait) and (max-width: 1024px)")) return "portrait";
  return mq("(max-width: 767px)") ? "sm" : "lg";
}

let store = null;

export function getSequence() {
  if (store) return store;
  const size = pickSize();
  const images = new Array(FRAME_COUNT).fill(null);
  const listeners = new Set();
  let loaded = 0;

  const notify = () => listeners.forEach((fn) => fn(loaded / FRAME_COUNT));

  const order = priorityOrder(FRAME_COUNT);
  let cursor = 0;
  const PARALLEL = 6;

  const next = () => {
    if (cursor >= order.length) return;
    const i = order[cursor];
    cursor += 1;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      images[i] = img;
      loaded += 1;
      notify();
      next();
    };
    img.onerror = () => {
      loaded += 1;
      notify();
      next();
    };
    img.src = framePath(size, i);
  };

  if (typeof window !== "undefined") {
    for (let k = 0; k < PARALLEL; k += 1) next();
  }

  store = {
    size,
    images,
    get progress() {
      return loaded / FRAME_COUNT;
    },
    subscribe(fn) {
      listeners.add(fn);
      fn(loaded / FRAME_COUNT);
      return () => listeners.delete(fn);
    },
    /** Closest frame to `i` that has finished loading. */
    nearest(i) {
      if (images[i]) return images[i];
      for (let d = 1; d < FRAME_COUNT; d += 1) {
        if (images[i - d]) return images[i - d];
        if (images[i + d]) return images[i + d];
      }
      return null;
    },
  };
  return store;
}
