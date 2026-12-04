import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SKILL_CATEGORIES } from "../../data/portfolioData";
import { useProjectStore } from "../../data/projects";

// Extra search terms so a skill finds the projects that use it
const ALIASES = {
  "Retrieval-Augmented Generation": ["rag"],
  "Large Language Models": ["llama", "llm"],
  "Google Cloud Platform": ["gcp"],
  "Tailwind CSS": ["tailwind"],
  "Shopify Liquid": ["shopify"],
  "Multimodal AI": ["multimodal"],
};

function termsFor(name) {
  const base = name.toLowerCase().replace(/\.js$/, "").trim();
  return [base, ...(ALIASES[name] || [])];
}

function projectsUsing(name, projects) {
  const terms = termsFor(name);
  return projects.filter((p) => {
    const hay = `${p.stack.join(" ")} ${p.description}`.toLowerCase();
    return terms.some((t) => new RegExp(`(^|[^a-z])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`).test(hay));
  });
}

/**
 * Skills as a compact matrix: every category on one screen. Hovering or
 * focusing a skill shows the projects that use it.
 */
export default function Capabilities() {
  const { projects } = useProjectStore();
  // Sticky selection: the panel keeps the last skill you pointed at, so its
  // project links stay reachable when the pointer moves over to them
  const [active, setActive] = useState(null);

  const usage = useMemo(() => {
    const map = {};
    SKILL_CATEGORIES.forEach((c) => c.items.forEach((i) => (map[i.name] = projectsUsing(i.name, projects))));
    return map;
  }, [projects]);
  const activeItem = useMemo(() => {
    for (const c of SKILL_CATEGORIES) {
      const item = c.items.find((i) => i.name === active);
      if (item) return { ...item, category: c.label };
    }
    return null;
  }, [active]);
  const matches = active ? usage[active] || [] : [];
  const total = SKILL_CATEGORIES.reduce((n, c) => n + c.items.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="frame pt-21">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 id="skills-title" className="section-title">
          Capabilities
        </h2>
        <p className="text-sm text-silver">
          {total} skills. Hover or select one to see where it&apos;s used.
        </p>
      </div>

      <div className="grid-12 gap-y-10">
        <dl className="col-span-12 border-t rule lg:col-span-8">
          {SKILL_CATEGORIES.map((c) => (
            <div key={c.id} className="grid grid-cols-12 gap-x-6 gap-y-2 border-b rule py-5">
              <dt className="col-span-12 text-sm text-lavender md:col-span-3 md:pt-1">{c.shortLabel}</dt>
              <dd className="col-span-12 md:col-span-9">
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {c.items.map((item) => {
                    const count = usage[item.name]?.length || 0;
                    const isActive = active === item.name;
                    const dim = active && !isActive;
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item.name)}
                          onFocus={() => setActive(item.name)}
                          onClick={() => setActive(item.name)}
                          className={`display min-h-[44px] text-xl font-medium transition-[color,opacity] duration-300 md:text-2xl ${
                            isActive ? "text-gold-light" : "text-ivory hover:text-gold-light"
                          } ${dim ? "opacity-35" : ""}`}
                          style={{ "--wdth": 85 }}
                        >
                          {item.name}
                          {count > 0 && <sup className="token ml-1 align-super text-xs">{count}</sup>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-live="polite">
          <div className="min-h-[220px] rounded bg-ink-raised p-6 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            {!activeItem && (
              <>
                <p className="display text-2xl font-semibold text-ivory" style={{ "--wdth": 90 }}>
                  Skills, with evidence
                </p>
                <p className="mt-3 text-base text-silver">
                  The small number next to a skill counts the projects here that use it. Pick one to see them.
                </p>
              </>
            )}
            {activeItem && (
              <>
                <p className="text-sm text-lavender">
                  {activeItem.category}. {activeItem.label}
                </p>
                <p className="display mt-2 text-3xl font-semibold text-gold-light" style={{ "--wdth": 90 }}>
                  {activeItem.name}
                </p>
                {matches.length === 0 ? (
                  <p className="mt-4 text-base text-silver">
                    None of the projects listed here name {activeItem.name} in their stack.
                  </p>
                ) : (
                  <ul className="mt-5 grid grid-cols-2 gap-3">
                    {matches.slice(0, 6).map((p) => (
                      <li key={p.slug}>
                        <Link to={`/work/${p.slug}`} className="group block">
                          <img
                            src={p.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full rounded object-cover object-top opacity-80 transition-opacity group-hover:opacity-100"
                          />
                          <span className="mt-2 block text-sm text-ivory group-hover:text-gold-light">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {matches.length > 6 && <p className="mt-3 text-sm text-silver">And {matches.length - 6} more.</p>}
              </>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
