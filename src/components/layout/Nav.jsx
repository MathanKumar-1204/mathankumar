import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { scrollToTarget, useLenis } from "../../motion/SmoothScroll";
import { downloadResume } from "../../utils/resumeDownload";
import { PERSONAL_INFO } from "../../data/portfolioData";

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Navigate to a homepage section from anywhere in the app. */
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  return (id, e) => {
    if (pathname === "/") {
      e?.preventDefault();
      scrollToTarget(lenis, `#${id}`);
      window.history.replaceState(null, "", `#${id}`);
    } else {
      e?.preventDefault();
      navigate(`/#${id}`);
    }
  };
}

export default function Nav() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const goTo = useSectionNav();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that spans the middle of the viewport
  useEffect(() => {
    if (!isHome) {
      setActive("");
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      // The section whose top is closest above the middle line wins
      let current = "";
      let best = -Infinity;
      NAV_LINKS.forEach(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= mid && top > best) {
          best = top;
          current = id;
        }
      });
      // "Contact" also wins when the page is scrolled to the very bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  // Mobile menu: lock scroll, close on Escape, return focus
  useEffect(() => {
    if (!open) return undefined;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a,button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open, lenis]);

  useEffect(() => setOpen(false), [pathname]);

  const onLink = (id) => (e) => {
    setOpen(false);
    goTo(id, e);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/90 backdrop-blur-[2px]" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="frame flex h-[var(--nav-h)] items-center justify-between gap-6"
      >
        <Link
          to="/"
          data-nav-wordmark
          aria-label={`${PERSONAL_INFO.name}, home`}
          className="display text-lg font-semibold tracking-tight text-ivory"
          style={{ "--wdth": 80 }}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollToTarget(lenis, 0);
            }
          }}
        >
          Mathan Kumar
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                onClick={onLink(l.id)}
                aria-current={active === l.id ? "true" : undefined}
                className={`link link-quiet text-sm ${
                  active === l.id ? "text-gold-light" : "text-silver hover:text-ivory"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={downloadResume}
              className="text-sm text-ivory link link-quiet"
            >
              Résumé (PDF)
            </button>
          </li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="md:hidden min-h-[44px] px-1 text-sm text-ivory"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="frame flex h-[calc(100svh-var(--nav-h))] flex-col justify-between pb-10 pt-6 md:hidden"
        >
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  onClick={onLink(l.id)}
                  className="display block py-1 text-5xl font-semibold text-ivory"
                  style={{ "--wdth": 90 }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-4 text-silver">
            <button type="button" onClick={downloadResume} className="btn btn-ghost w-full justify-center">
              Download résumé (PDF)
            </button>
            <a className="link block w-fit" href={`mailto:${PERSONAL_INFO.email}`}>
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
