import { PERSONAL_INFO } from "../../data/portfolioData";
import { scrollToTarget, useLenis } from "../../motion/SmoothScroll";

export const SOCIAL_LINKS = [
  { label: "GitHub", href: PERSONAL_INFO.github },
  { label: "LinkedIn", href: PERSONAL_INFO.linkedin },
  { label: "LeetCode", href: PERSONAL_INFO.leetcode },
];

export default function Footer() {
  const lenis = useLenis();
  return (
    <footer className="frame border-t rule py-10 text-sm text-silver">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. {PERSONAL_INFO.location}.
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a className="link link-quiet" href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a className="link link-quiet" href={`mailto:${PERSONAL_INFO.email}`}>
              Email
            </a>
          </li>
          <li>
            <button type="button" className="link link-quiet" onClick={() => scrollToTarget(lenis, 0)}>
              Back to top
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
