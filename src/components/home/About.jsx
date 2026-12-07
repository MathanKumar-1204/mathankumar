import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../../motion/gsap";
import {
  ABOUT_CONTENT,
  ACHIEVEMENTS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
} from "../../data/portfolioData";
import { FOCUS_AREAS } from "../field/fieldModel";

const degree = EDUCATION_DATA[0];
const firstPlace = ACHIEVEMENTS_DATA.find((a) => a.award === "First Place");
const thirdPlace = ACHIEVEMENTS_DATA.find((a) => a.award === "Third Place");
const finalists = ACHIEVEMENTS_DATA.filter((a) => a.award === "Finalist");

const FACTS = [
  {
    term: "Education",
    detail: `B.Tech Information Technology, ${degree.institution}, ${degree.period}. CGPA ${degree.scoreValue}.`,
  },
  {
    term: "Experience",
    detail: EXPERIENCE_DATA.map((e) => `${e.role}, ${e.company}`).join(". ") + ".",
  },
  {
    term: "Recognition",
    detail: [
      firstPlace && `First place at ${firstPlace.event.replace(/ Hackathon$/, "")}`,
      thirdPlace && "third place for a paper at a national symposium",
      finalists.length &&
        `finalist at ${finalists.length} more hackathons, including ${finalists[0].event}`,
    ]
      .filter(Boolean)
      .join("; ") + ".",
  },
];

/**
 * Signature moment 1 (part B): the field resolves into four clusters,
 * one per focus area, while the philosophy line resolves word by word.
 */
export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(".about-quote", { type: "words" });
        gsap.fromTo(
          split.words,
          { color: "#76627F" },
          {
            color: "#F4F0F5",
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: ".about-quote",
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          ".about-portrait",
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: ".about-portrait", start: "top 85%", once: true },
          }
        );
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="about"
      aria-labelledby="about-title"
      className="frame relative pb-21 pt-[12vh] md:min-h-[140vh]"
    >
      <h2 id="about-title" className="section-title mb-10">
        About
      </h2>

      {/* Text keeps to the left half; the right half belongs to the field */}
      <div className="grid-12">
        <div className="col-span-12 space-y-14 md:col-span-6">
          <blockquote>
            <p className="about-quote font-serif text-3xl font-light leading-[1.15] text-ivory md:text-4xl">
              I enjoy turning complex problems into elegant, production-ready solutions.
            </p>
          </blockquote>

          <div className="space-y-6">
            {ABOUT_CONTENT.paragraphs.map((p) => (
              <p key={p} className="prose-read">
                {p}
              </p>
            ))}
          </div>

          <figure>
            <img
              src="/Photo.jpeg"
              alt="Portrait of G. Mathan Kumar"
              width="873"
              height="858"
              loading="lazy"
              decoding="async"
              className="about-portrait w-40 rounded grayscale md:w-48"
            />
          </figure>

          <dl className="grid gap-8 border-t rule pt-8 sm:grid-cols-3">
            {FACTS.filter((f) => f.detail).map((f) => (
              <div key={f.term}>
                <dt className="text-sm text-lavender">{f.term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-silver">{f.detail}</dd>
              </div>
            ))}
          </dl>

          {/* On small screens the cluster labels live in the flow instead */}
          <div className="md:hidden">
            <h3 className="text-sm text-lavender">Focus areas</h3>
            <ul className="mt-3 space-y-1 text-lg text-ivory">
              {FOCUS_AREAS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
