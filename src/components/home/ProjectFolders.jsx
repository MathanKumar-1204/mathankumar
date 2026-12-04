import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, useProjectStore } from "../../data/projects";

// Where each of the three papers lands when the folder opens
const FAN = [
  { fx: "-24%", fy: "-40%", fr: "-9deg", z: 1 },
  { fx: "0%", fy: "-56%", fr: "0deg", z: 3 },
  { fx: "24%", fy: "-40%", fr: "9deg", z: 2 },
];

function Folder({ category, projects }) {
  const papers = projects.slice(0, 3);
  return (
    <Link
      to={`/projects/${category.path}`}
      className="folder group relative block aspect-[5/4] w-full"
      aria-label={`${category.title}: ${projects.length} projects`}
    >
      {/* back of the folder, with its tab */}
      <span className="absolute left-0 top-0 h-[12%] w-[42%] rounded-t-[6px] bg-ink-high" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 top-[9%] rounded-[6px] rounded-tl-none bg-ink-high" aria-hidden="true" />

      {/* project screenshots tucked inside */}
      {papers.map((p, i) => (
        <span
          key={p.slug}
          className="folder-paper absolute left-[14%] right-[14%] top-[16%] h-[56%] overflow-hidden rounded-[4px] bg-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]"
          style={{ "--fx": FAN[i].fx, "--fy": FAN[i].fy, "--fr": FAN[i].fr, "--i": i, zIndex: FAN[i].z }}
          aria-hidden="true"
        >
          <img src={p.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        </span>
      ))}

      {/* front flap */}
      <span className="folder-front absolute inset-x-0 bottom-0 z-10 flex h-[60%] flex-col justify-between rounded-[6px] border-t border-lavender/25 bg-ink-raised p-5 shadow-[0_-12px_30px_-18px_rgba(0,0,0,0.8)] sm:p-6">
        <span className="flex items-baseline justify-between gap-4">
          <span className="display text-2xl font-semibold text-ivory transition-colors group-hover:text-gold-light" style={{ "--wdth": 95 }}>
            {category.label}
          </span>
          <span className="token text-sm">{projects.length} projects</span>
        </span>
        <span className="text-sm leading-snug text-silver">{category.description}</span>
      </span>
    </Link>
  );
}

/** The whole body of work, filed by discipline. Each folder opens a page. */
export default function ProjectFolders() {
  const { projects, status, retry } = useProjectStore();
  const byCategory = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c.id, projects.filter((p) => p.categories.includes(c.id))])),
    [projects]
  );

  return (
    <section id="work" aria-labelledby="work-title" className="frame pt-21">
      <h2 id="work-title" className="section-title mb-4">
        Work
      </h2>
      <p className="max-w-measure text-lg text-silver">
        {projects.length > 0 ? `${projects.length} projects, filed by discipline.` : "Projects, filed by discipline."} Open a
        folder to see every project in it.
      </p>

      {status === "error" && projects.length === 0 && (
        <p className="pt-8 text-silver">
          Projects couldn&apos;t load from the database.{" "}
          <button type="button" className="link" onClick={retry}>
            Try again
          </button>
        </p>
      )}

      <ul className="mt-24 grid gap-x-8 gap-y-24 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <Folder category={c} projects={byCategory[c.id] || []} />
          </li>
        ))}
      </ul>
    </section>
  );
}
