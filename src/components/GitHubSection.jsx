import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, GitFork, Star, ExternalLink, Code2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PERSONAL_INFO } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import { fadeUpVariant, staggerContainerVariant, staggerItemVariant, VIEWPORT_ONCE } from "../theme/motionVariants";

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

const GitHubSection = () => {
  const [repos, setRepos] = useState([]);
  const [chartError, setChartError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(
      `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?sort=updated&per_page=6`
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("GitHub API"))))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
        }
      })
      .catch(() => {
        if (active) setRepos(FALLBACK_REPOS);
      });

    return () => {
      active = false;
    };
  }, []);

  const displayRepos = repos.length > 0 ? repos : FALLBACK_REPOS;

  return (
    <section id="github" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Open Source"
        title="Code, Commit, Repeat."
        subtitle="Consistent engineering across full-stack web apps, AI pipelines, and mobile prototypes."
      />

      <div className="space-y-8">
        {/* Contribution Graph Card */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="rounded-2xl bg-[#211D26] border border-[#A995B8]/18 p-5 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 flex items-center justify-center text-[#E0C58F]">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F0F5]">
                  @{PERSONAL_INFO.githubUsername}
                </h3>
                <p className="font-mono text-xs text-[#77717E]">
                  Public Contribution Activity
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 text-xs font-medium text-[#E0C58F] hover:border-[#C6A76B] transition-colors self-start sm:self-auto"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {!chartError ? (
            <div className="overflow-x-auto rounded-xl bg-[#17151B] border border-[#A995B8]/10 p-4">
              <img
                src={`https://ghchart.rshah.org/C6A76B/${PERSONAL_INFO.githubUsername}`}
                alt={`${PERSONAL_INFO.githubUsername} GitHub contribution graph`}
                loading="lazy"
                onError={() => setChartError(true)}
                className="min-w-[640px] w-full h-auto opacity-90"
              />
            </div>
          ) : (
            <div className="rounded-xl bg-[#17151B] border border-[#A995B8]/10 p-6 text-center text-xs sm:text-sm text-[#AAA2AF]">
              Contribution graph is currently unavailable.{" "}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0C58F] underline"
              >
                View live activity directly on GitHub
              </a>
              .
            </div>
          )}
        </motion.div>

        {/* Selected Public Repositories */}
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {displayRepos.map((repo) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItemVariant}
              whileHover={{ y: -3 }}
              className="group rounded-2xl bg-[#211D26] border border-[#A995B8]/15 hover:border-[#C6A76B]/50 p-5 flex flex-col justify-between transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors truncate">
                    <Code2 className="w-4 h-4 text-[#C6A76B] flex-shrink-0" />
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#77717E] group-hover:text-[#E0C58F] flex-shrink-0" />
                </div>
                <p className="text-xs text-[#AAA2AF] leading-relaxed line-clamp-2">
                  {repo.description || "Software engineering repository on GitHub."}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#A995B8]/10 flex items-center justify-between text-[11px] font-mono text-[#77717E]">
                <span>{repo.language || "Code"}</span>
                <div className="flex items-center gap-3">
                  {typeof repo.stargazers_count === "number" && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-[#C6A76B]" />
                      {repo.stargazers_count}
                    </span>
                  )}
                  {typeof repo.forks_count === "number" && (
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </span>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;
