// Holds the on-screen rect of a project image the user clicked, so the
// case-study page can expand its hero image out of exactly that spot.
let pending = null;

export function setPendingTransition(slug, rect) {
  pending = { slug, rect, at: performance.now() };
}

export function takePendingTransition(slug) {
  if (!pending || pending.slug !== slug) return null;
  // Ignore stale entries (e.g. the user navigated elsewhere first)
  if (performance.now() - pending.at > 3000) {
    pending = null;
    return null;
  }
  const p = pending;
  pending = null;
  return p.rect;
}

/** Remember where a clicked project image was, for the case-study transition. */
export function rememberOrigin(slug, imgEl) {
  if (!imgEl) return;
  const r = imgEl.getBoundingClientRect();
  if (r.width > 0 && r.bottom > 0 && r.top < window.innerHeight) {
    setPendingTransition(slug, { top: r.top, left: r.left, width: r.width, height: r.height });
  }
}
