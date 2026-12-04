import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { rememberOrigin } from "../motion/transitionStore";
import { CATEGORIES, useProjectStore } from "../data/projects";
import NotFound from "./NotFound";

/** Every project in one discipline, opened from a homepage folder. */
export default function Category() {
  const { category: path } = useParams();
  const category = CATEGORIES.find((c) => c.path === path);
  const { projects, status, retry } = useProjectStore();
  const root = useRef(null);
  const list = category ? projects.filter((p) => p.categories.includes(category.id)) : [];

  useEffect(() => {
    if (category) document.title = `${category.title} | G. Mathan Kumar`;
  }, [category]);

  useGSAP(
    () => {
      if (!category) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".cat-line", { yPercent: 105, duration: 1.1, ease: "expo.out" });
        gsap.from(".cat-meta", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.08, delay: 0.2 });
      });
    },
    { scope: root, dependencies: [path] }
  );

  // Cards fade up as they enter, once the list is known
  useGSAP(
    () => {
      if (!list.length) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray(".cat-card").forEach((card) => {
          gsap.from(card, {
            autoAlpha: 0,
            y: 50,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 92%", once: true },
          });
        });
      });
    },
    { scope: root, dependencies: [path, list.length], revertOnUpdate: true }
  );

  if (!category) return <NotFound />;

  return (
    <main id="main" ref={root}>
      <header className="frame pt-[calc(var(--nav-h)+5vh)]">
        <nav aria-label="Disciplines" className="cat-meta flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-silver">
          <Link to="/#work" className="link link-quiet">
            All work
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/projects/${c.path}`}
              aria-current={c.id === category.id ? "page" : undefined}
              className={c.id === category.id ? "text-gold-light" : "hover:text-ivory"}
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <h1
          className="display mt-[6vh] font-bold text-ivory"
          style={{ "--wdth": 112, fontSize: "clamp(3rem, 9vw, 9rem)", lineHeight: 0.9 }}
        >
          <span className="mask-line">
            <span className="cat-line block">{category.title}</span>
          </span>
        </h1>
        <div className="cat-meta mt-8 flex flex-wrap items-baseline justify-between gap-4 border-b rule pb-8">
          <p className="max-w-measure text-lg text-silver">{category.description}</p>
          <p className="token">{list.length} projects</p>
        </div>
      </header>

      <section className="frame pb-21 pt-14" aria-label={`${category.title}`}>
        {status === "loading" && list.length === 0 && <p className="text-silver">Loading projects…</p>}
        {status === "error" && list.length === 0 && (
          <p className="text-silver">
            Projects couldn&apos;t load from the database.{" "}
            <button type="button" className="link" onClick={retry}>
              Try again
            </button>
          </p>
        )}

        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {list.map((p, i) => (
            <li key={p.slug} className={`cat-card ${i % 2 === 1 ? "md:mt-24" : ""}`}>
              <Link
                to={`/work/${p.slug}`}
                onClick={(e) => rememberOrigin(p.slug, e.currentTarget.querySelector("img"))}
                className="group block"
              >
                <span className="block overflow-hidden rounded bg-ink-raised">
                  <img
                    src={p.image}
                    alt=""
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-5 flex items-baseline justify-between gap-4">
                  <span
                    className="display text-2xl font-semibold text-ivory transition-colors group-hover:text-gold-light"
                    style={{ "--wdth": 92 }}
                  >
                    {p.title}
                  </span>
                  <span className="text-sm text-silver transition-colors group-hover:text-ivory">Read case study</span>
                </span>
                {p.summary && <span className="mt-2 block max-w-measure text-base text-silver">{p.summary}</span>}
                {p.stack.length > 0 && (
                  <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {p.stack.slice(0, 6).map((t) => (
                      <span key={t} className="token">
                        {t}
                      </span>
                    ))}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-21 border-t rule pt-10">
          <p className="text-sm text-silver">Other disciplines</p>
          <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
            {CATEGORIES.filter((c) => c.id !== category.id).map((c) => (
              <li key={c.id}>
                <Link
                  to={`/projects/${c.path}`}
                  className="display text-3xl font-semibold text-ivory hover:text-gold-light"
                  style={{ "--wdth": 95 }}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
