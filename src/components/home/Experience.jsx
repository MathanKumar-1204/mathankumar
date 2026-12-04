import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../../motion/gsap";
import { EDUCATION_DATA, EXPERIENCE_DATA } from "../../data/portfolioData";

function Entry({ item }) {
  const [open, setOpen] = useState(false);
  const panelId = `exp-${item.id}`;
  return (
    <li className="exp-entry relative grid grid-cols-12 gap-x-6 gap-y-3 pb-16 pl-10 md:pl-0">
      <span
        className="exp-node absolute left-0 top-2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border border-violet bg-ink transition-colors duration-500 md:left-[calc(25%+3px)]"
        aria-hidden="true"
      />
      <p className="token col-span-12 pt-1 md:col-span-3">{item.period}</p>
      <div className="col-span-12 md:col-span-8 md:col-start-5">
        <h3 className="display text-3xl font-semibold text-ivory" style={{ "--wdth": 92 }}>
          {item.company}
        </h3>
        <p className="mt-1 text-base text-lavender">
          {item.role}, {item.location}
        </p>
        <p className="prose-read mt-4">{item.summary}</p>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="link link-quiet mt-5 min-h-[44px] text-sm"
        >
          {open ? "Hide contributions" : `Show ${item.highlights.length} contributions`}
        </button>

        <div
          id={panelId}
          className="grid transition-[grid-template-rows] duration-500 ease-out-expo"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
          onTransitionEnd={() => ScrollTrigger.refresh()}
        >
          <div className="overflow-hidden" inert={open ? undefined : ""}>
            <ul className="mt-4 space-y-3 border-l rule pl-5 text-base text-silver">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1" aria-label="Technology">
              {item.tags.map((t) => (
                <li key={t} className="token">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}

/** A commit-log style timeline: the rail draws as you read down it. */
export default function Experience() {
  const root = useRef(null);
  const [degree, ...school] = EDUCATION_DATA;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".exp-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".exp-list", start: "top 60%", end: "bottom 60%", scrub: true },
          }
        );
        gsap.utils.toArray(".exp-node").forEach((node) => {
          ScrollTrigger.create({
            trigger: node,
            start: "top 60%",
            onEnter: () => node.classList.add("is-on"),
            onLeaveBack: () => node.classList.remove("is-on"),
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="experience" aria-labelledby="exp-title" className="frame pt-21">
      <h2 id="exp-title" className="section-title mb-12">
        Experience and education
      </h2>

      <ol className="exp-list relative">
        <span
          className="absolute bottom-16 left-0 top-3 w-px bg-ink-high md:left-[calc(25%+3px)]"
          aria-hidden="true"
        >
          <span className="exp-rail-fill absolute inset-0 origin-top bg-gold motion-reduce:hidden" />
        </span>

        {EXPERIENCE_DATA.map((item) => (
          <Entry key={item.id} item={item} />
        ))}

        <li className="exp-entry relative grid grid-cols-12 gap-x-6 gap-y-3 pb-16 pl-10 md:pl-0">
          <span
            className="exp-node absolute left-0 top-2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border border-violet bg-ink transition-colors duration-500 md:left-[calc(25%+3px)]"
            aria-hidden="true"
          />
          <p className="token col-span-12 pt-1 md:col-span-3">{degree.period}</p>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <h3 className="display text-3xl font-semibold text-ivory" style={{ "--wdth": 92 }}>
              {degree.institution}
            </h3>
            <p className="mt-1 text-base text-lavender">
              {degree.degree}, {degree.location}
            </p>
            <p className="mt-3 text-base text-silver">
              {degree.scoreLabel} {degree.scoreValue}
            </p>
            <dl className="mt-8 grid gap-4 border-t rule pt-6 text-sm sm:grid-cols-2">
              {school.map((s) => (
                <div key={s.id}>
                  <dt className="text-silver">
                    {s.degree} <span className="token text-xs">{s.period}</span>
                  </dt>
                  <dd className="mt-1 text-ivory">
                    {s.institution}, {s.scoreValue}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      </ol>
    </section>
  );
}
