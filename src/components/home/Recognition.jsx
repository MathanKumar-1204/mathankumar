import { useCallback, useEffect, useRef, useState } from "react";
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  PERSONAL_INFO,
  resolveCertImage,
} from "../../data/portfolioData";

const PLACEMENT_ORDER = ["First Place", "Third Place", "Finalist", "Web Development Lead"];
const achievements = [...ACHIEVEMENTS_DATA].sort(
  (a, b) => PLACEMENT_ORDER.indexOf(a.award) - PLACEMENT_ORDER.indexOf(b.award)
);

const medal = (award) => (/Place/.test(award) ? "text-gold-light" : "text-lavender");

// Certificates with a verified title vs. those only stored as images
const isNamed = (c) => !/^Technical Certification #/.test(c.title);
const namedCerts = CERTIFICATIONS_DATA.filter(isNamed);
const otherCerts = CERTIFICATIONS_DATA.filter((c) => !isNamed(c));

const FALLBACK_REPOS = [
  {
    name: "braindocs",
    description: "AI-powered document chatbot with custom RAG knowledge assistant, PostgreSQL, and Pinecone.",
    html_url: "https://github.com/MathanKumar-1204/braindocs",
    language: "Python",
  },
  {
    name: "invoblock",
    description: "Blockchain MSME invoice tokenization platform built with Next.js, Solidity, and Web3.js.",
    html_url: "https://github.com/MathanKumar-1204/invoblock",
    language: "JavaScript",
  },
  {
    name: "invengo",
    description: "Flutter mobile retail & AI inventory prediction platform.",
    html_url: "https://github.com/MathanKumar-1204/invengo",
    language: "Dart",
  },
];

function useRepos() {
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (active && Array.isArray(data) && data.length) setRepos(data.slice(0, 6));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return repos;
}

/** Native <dialog>: focus trapping and Escape come from the browser. */
function Lightbox({ index, onClose, onStep }) {
  const ref = useRef(null);
  const cert = index !== null ? CERTIFICATIONS_DATA[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (cert && !dialog.open) dialog.showModal();
    if (!cert && dialog.open) dialog.close();
  }, [cert]);

  useEffect(() => {
    if (!cert) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cert, onStep]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={cert ? cert.title : "Certificate"}
      className="m-auto max-h-[92svh] w-[min(92vw,1000px)] bg-ink-raised p-0 text-ivory backdrop:bg-ink/90"
    >
      {cert && (
        <figure className="flex flex-col">
          <img src={resolveCertImage(cert.image)} alt={isNamed(cert) ? cert.title : "Certificate"} className="max-h-[72svh] w-full object-contain bg-ink" />
          <figcaption className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              {isNamed(cert) && <p className="text-base text-ivory">{cert.title}</p>}
              <p className="text-sm text-silver">
                {isNamed(cert) ? cert.issuer : `Certificate ${index + 1} of ${CERTIFICATIONS_DATA.length}`}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" className="btn btn-ghost" onClick={() => onStep(-1)}>
                Previous
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onStep(1)}>
                Next
              </button>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Close
              </button>
            </div>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}

export default function Recognition() {
  const repos = useRepos();
  const [open, setOpen] = useState(null);
  const [current, setCurrent] = useState(0);
  const active = achievements[current];
  const [showAll, setShowAll] = useState(false);
  const [chartOk, setChartOk] = useState(true);
  const [leetOk, setLeetOk] = useState(true);
  const total = CERTIFICATIONS_DATA.length;
  const step = useCallback((dir) => setOpen((i) => (i === null ? null : (i + dir + total) % total)), [total]);
  const indexOf = (c) => CERTIFICATIONS_DATA.indexOf(c);

  return (
    <section id="achievements" aria-labelledby="rec-title" className="frame pt-21">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 id="rec-title" className="section-title">
          Recognition
        </h2>
        <p className="text-sm text-silver">
          {achievements.filter((a) => /Place/.test(a.award)).length} podium finishes,{" "}
          {achievements.filter((a) => a.award === "Finalist").length} hackathon finals
        </p>
      </div>

      {/* Achievements: master list + detail panel (inline on small screens) */}
      <div className="grid-12 gap-y-6">
        <ol className="col-span-12 border-t rule lg:col-span-7">
          {achievements.map((a, i) => {
            const on = i === current;
            return (
              <li key={a.id} className="border-b rule">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`ach-${a.id}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setCurrent(i)}
                  onFocus={() => setCurrent(i)}
                  onClick={() => setCurrent(i)}
                  className="group grid w-full grid-cols-12 items-baseline gap-x-4 py-4 text-left"
                >
                  <span className={`col-span-12 text-sm sm:col-span-3 ${medal(a.award)}`}>{a.award}</span>
                  <span
                    className={`display col-span-12 text-xl font-medium transition-colors sm:col-span-9 ${
                      on ? "text-ivory" : "text-silver group-hover:text-ivory"
                    }`}
                    style={{ "--wdth": 90 }}
                  >
                    <span
                      className={`mr-3 inline-block h-px align-middle transition-all duration-500 ease-out-expo ${
                        on ? "w-6 bg-gold" : "w-0 bg-transparent"
                      }`}
                      aria-hidden="true"
                    />
                    {a.event}
                  </span>
                </button>
                {/* small screens: the detail opens under its row */}
                <div
                  id={`ach-${a.id}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out-expo lg:hidden ${
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  inert={on ? undefined : ""}
                >
                  <p className="overflow-hidden text-base text-silver">
                    <span className="block pb-5">{a.description}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block" aria-live="polite">
          <div key={active.id} className="ach-detail sticky top-[calc(var(--nav-h)+2rem)] rounded bg-ink-raised p-7">
            <p
              className={`display font-bold leading-none ${medal(active.award)}`}
              style={{ "--wdth": 110, fontSize: "clamp(2.4rem, 3.6vw, 3.6rem)" }}
            >
              {active.award}
            </p>
            <p className="mt-5 text-lg text-ivory">{active.event}</p>
            <p className="mt-3 text-base text-silver">{active.description}</p>
            <p className="token mt-6">
              {String(current + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div id="certifications" className="pt-21">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="display text-4xl font-semibold" style={{ "--wdth": 90 }}>
            Certifications
          </h3>
          <p className="text-sm text-silver">{total} certificates. Select one to view it.</p>
        </div>

        <ul className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {namedCerts.map((c) => (
            <li key={c.id} className="border-t rule">
              <button type="button" onClick={() => setOpen(indexOf(c))} className="group block w-full py-5 text-left">
                <span className="block text-lg text-ivory group-hover:text-gold-light">{c.title}</span>
                <span className="mt-1 block text-sm text-silver">
                  {c.issuer}. <span className="token text-xs">{c.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="more-certs"
          onClick={() => setShowAll((v) => !v)}
          className="link link-quiet mt-6 min-h-[44px] text-sm"
        >
          {showAll ? "Hide the other certificates" : `Show ${otherCerts.length} more certificates`}
        </button>

        {showAll && (
          <ul id="more-certs" className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {otherCerts.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setOpen(indexOf(c))}
                  aria-label={`View certificate ${indexOf(c) + 1}`}
                  className="block w-full overflow-hidden rounded bg-ink-raised ring-gold hover:ring-1"
                >
                  <img src={resolveCertImage(c.image, "thumb")} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Practice: GitHub + LeetCode */}
      <div id="github" className="grid-12 gap-y-12 pt-21">
        <div className="col-span-12 lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-4xl font-semibold" style={{ "--wdth": 90 }}>
              On GitHub
            </h3>
            <a className="link link-quiet text-sm" href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">
              @{PERSONAL_INFO.githubUsername}
            </a>
          </div>
          <ul className="mt-6 border-t rule">
            {repos.map((r) => (
              <li key={r.name} className="border-b rule">
                <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-12 gap-x-4 py-4">
                  <span className="col-span-8 text-base text-ivory group-hover:text-gold-light">{r.name}</span>
                  <span className="token col-span-4 text-right">{r.language || ""}</span>
                  {r.description && <span className="col-span-12 mt-1 text-sm text-silver">{r.description}</span>}
                </a>
              </li>
            ))}
          </ul>
          {chartOk && (
            <div className="mt-8 overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/C6A76B/${PERSONAL_INFO.githubUsername}`}
                alt={`GitHub contribution chart for ${PERSONAL_INFO.githubUsername}`}
                loading="lazy"
                onError={() => setChartOk(false)}
                // The chart service draws on white; invert it onto the dark page
                style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(1.4)" }}
                className="min-w-[640px] opacity-80"
              />
            </div>
          )}
        </div>

        <div id="leetcode" className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-4xl font-semibold" style={{ "--wdth": 90 }}>
              On LeetCode
            </h3>
            <a className="link link-quiet text-sm" href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer">
              View profile
            </a>
          </div>
          {leetOk ? (
            <img
              src="https://leetcard.jacoblin.cool/mathanmsecit?theme=dark&font=Mona%20Sans&ext=heatmap"
              alt="LeetCode solved-problem statistics and submission heatmap for mathanmsecit"
              loading="lazy"
              onError={() => setLeetOk(false)}
              className="mt-6 w-full"
            />
          ) : (
            <p className="mt-6 text-base text-silver">
              The LeetCode stats card isn&apos;t available right now.{" "}
              <a className="link" href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer">
                See submissions on LeetCode
              </a>
              .
            </p>
          )}
        </div>
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onStep={step} />
    </section>
  );
}
