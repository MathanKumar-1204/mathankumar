import { useEffect, useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import { useLenis } from "../motion/SmoothScroll";
import { CATEGORIES, CATEGORY_LABELS, useProjectStore } from "../data/projects";
import { rememberOrigin, takePendingTransition } from "../motion/transitionStore";
import ArchitectureDiagram from "../components/work/ArchitectureDiagram";
import NotFound from "./NotFound";

const pad = (n) => String(n).padStart(2, "0");

function Section({ number, title, children }) {
  return (
    <section className="grid-12 gap-y-6 border-t rule py-16 md:py-20" aria-labelledby={`cs-${number}`}>
      <h2 id={`cs-${number}`} className="col-span-12 md:col-span-3">
        <span className="token mr-3">{pad(number)}</span>
        <span className="text-base font-medium text-ivory">{title}</span>
      </h2>
      <div className="col-span-12 md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

function ProjectLinks({ project, className = "" }) {
  if (!project.live && !project.github) return null;
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Visit the live site
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          View the source on GitHub
        </a>
      )}
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const { projects, status } = useProjectStore();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const homeCategory = CATEGORIES.find((c) => project?.categories.includes(c.id));
  const backTo = homeCategory
    ? { href: `/projects/${homeCategory.path}`, label: homeCategory.title }
    : { href: "/#work", label: "All work" };
  const root = useRef(null);
  const heroImg = useRef(null);
  const pendingRect = useRef(null);
  const lenis = useLenis();

  // Before the first paint of this project: start at the top of the page
  // and grab the transition origin (measured on the previous page).
  const consumedFor = useRef(null);
  useLayoutEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    // Take the origin once per slug (effects can run twice in development)
    if (consumedFor.current !== slug) {
      consumedFor.current = slug;
      pendingRect.current = takePendingTransition(slug);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (project) document.title = `${project.title}, a case study | G. Mathan Kumar`;
  }, [project]);

  useGSAP(
    () => {
      if (!project) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1 } });
        const rect = pendingRect.current;
        const img = heroImg.current;
        if (rect && img) {
          // Signature moment 3: grow the image out of the card that was clicked
          const t = img.getBoundingClientRect();
          tl.fromTo(
            img,
            {
              x: rect.left - t.left,
              y: rect.top - t.top,
              scaleX: rect.width / t.width,
              scaleY: rect.height / t.height,
              transformOrigin: "0 0",
            },
            { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.05, ease: "expo.inOut" }
          );
          tl.from(".cs-line", { yPercent: 110, stagger: 0.06 }, 0.45);
        } else {
          tl.from(".cs-line", { yPercent: 110, stagger: 0.06 }).fromTo(
            img,
            { clipPath: "inset(12% 8% 12% 8%)", autoAlpha: 0 },
            { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.2 },
            0.15
          );
        }
        tl.from(".cs-meta", { autoAlpha: 0, y: 12, stagger: 0.05, duration: 0.7 }, "-=0.6");
      });
    },
    { scope: root, dependencies: [slug, !!project], revertOnUpdate: true }
  );

  if (!project) {
    if (status === "loading" || (status === "ready" && projects.length === 0)) {
      return (
        <main id="main" className="frame min-h-[100svh] pt-[calc(var(--nav-h)+10vh)] text-silver">
          Loading the case study…
        </main>
      );
    }
    return <NotFound />;
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  let n = 0;
  const sections = [];
  sections.push(
    <Section key="overview" number={++n} title="Overview">
      <p className="prose-read text-ivory/90">{project.description}</p>
      {project.problem && <p className="prose-read mt-6">{project.problem}</p>}
    </Section>
  );
  if (project.gallery?.length) {
    sections.push(
      <Section key="screens" number={++n} title="Screens">
        <div className="space-y-8">
          {project.gallery.map((g) => (
            <figure key={g.src}>
              <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full rounded" />
              {g.caption && <figcaption className="mt-3 text-sm text-silver">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </Section>
    );
  }
  if (project.stack.length) {
    sections.push(
      <Section key="arch" number={++n} title="Architecture and stack">
        <ArchitectureDiagram stack={project.stack} />
      </Section>
    );
  }
  if (project.features.length || project.approach?.length) {
    sections.push(
      <Section key="features" number={++n} title="Features and implementation">
        {project.approach?.map((p) => (
          <p key={p} className="prose-read mb-6">
            {p}
          </p>
        ))}
        {project.features.length > 0 && (
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="border-b rule py-4 text-lg text-ivory">
                {f}
              </li>
            ))}
          </ul>
        )}
      </Section>
    );
  }
  if (project.challenges?.length) {
    sections.push(
      <Section key="challenges" number={++n} title="Challenges and solutions">
        <div className="space-y-10">
          {project.challenges.map((c) => (
            <div key={c.title}>
              <h3 className="text-xl font-semibold text-ivory">{c.title}</h3>
              <p className="prose-read mt-3">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>
    );
  }
  if (project.results?.length) {
    sections.push(
      <Section key="results" number={++n} title="Results">
        <ul className="space-y-4">
          {project.results.map((r) => (
            <li key={r} className="prose-read text-ivory/90">
              {r}
            </li>
          ))}
        </ul>
      </Section>
    );
  }

  return (
    <main id="main" ref={root}>
      <header className="frame pt-[calc(var(--nav-h)+5vh)]">
        <div className="cs-meta flex items-center justify-between text-sm text-silver">
          <Link to={backTo.href} className="link link-quiet">
            {backTo.label}
          </Link>
          <span className="token">
            {pad(index + 1)} / {pad(projects.length)}
          </span>
        </div>

        <h1
          className="display mt-[6vh] font-bold text-ivory"
          style={{ "--wdth": 112, fontSize: "clamp(3.2rem, 10vw, 10rem)", lineHeight: 0.88 }}
        >
          <span className="mask-line">
            <span className="cs-line block">{project.title}</span>
          </span>
        </h1>

        <div className="mt-8 grid-12 gap-y-6">
          <p className="cs-meta col-span-12 text-lg text-silver md:col-span-6">{project.summary}</p>
          <dl className="cs-meta col-span-12 grid grid-cols-2 gap-6 text-sm md:col-span-5 md:col-start-8">
            <div>
              <dt className="text-lavender">Discipline</dt>
              <dd className="mt-1 text-ivory">{project.categories.map((c) => CATEGORY_LABELS[c]).join(", ")}</dd>
            </div>
            {project.role && (
              <div>
                <dt className="text-lavender">Role</dt>
                <dd className="mt-1 text-ivory">{project.role}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt className="text-lavender">Year</dt>
                <dd className="mt-1 text-ivory">{project.year}</dd>
              </div>
            )}
            <div className="col-span-2">
              <dt className="text-lavender">Stack</dt>
              <dd className="token mt-1">{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <ProjectLinks project={project} className="cs-meta mt-8" />
      </header>

      <div className="frame mt-14">
        <img
          ref={heroImg}
          src={project.image}
          alt={`${project.title} interface`}
          decoding="async"
          // React 18 passes only the lowercase attribute through to the DOM
          // eslint-disable-next-line react/no-unknown-property
          fetchpriority="high"
          className="aspect-[16/10] max-h-[82svh] w-full rounded bg-ink-raised object-cover object-top will-change-transform"
        />
      </div>

      <div className="frame mt-16">{sections}</div>

      <div className="frame border-t rule py-16">
        <ProjectLinks project={project} />
      </div>

      <nav aria-label="More projects" className="frame grid grid-cols-1 gap-10 border-t rule py-16 md:grid-cols-2">
        <Link to={`/work/${prev.slug}`} className="group block">
          <span className="text-sm text-silver">Previous project</span>
          <span className="display mt-2 block text-3xl font-semibold text-ivory group-hover:text-gold-light" style={{ "--wdth": 90 }}>
            {prev.title}
          </span>
        </Link>
        <Link
          to={`/work/${next.slug}`}
          onClick={(e) => rememberOrigin(next.slug, e.currentTarget.querySelector("img"))}
          className="group block md:text-right"
        >
          <span className="text-sm text-silver">Next project</span>
          <span className="display mt-2 block text-3xl font-semibold text-ivory group-hover:text-gold-light" style={{ "--wdth": 90 }}>
            {next.title}
          </span>
          <img
            src={next.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="mt-6 aspect-[16/10] w-full rounded object-cover object-top opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>
      </nav>
    </main>
  );
}
