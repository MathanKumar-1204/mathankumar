import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Cpu, Database, BrainCircuit, Cloud, FolderGit2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import { EASE_OUT_EXPO } from "../theme/motionVariants";

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Cpu,
  backend: Database,
  ai: BrainCircuit,
  cloud: Cloud,
};

const SkillsSection = ({ projects = [] }) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTech, setSelectedTech] = useState(null);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const matchingProjects = useMemo(() => {
    if (!selectedTech) return [];
    const needle = selectedTech.toLowerCase().replace(/\.js|js/g, "").trim();
    return projects.filter((p) => {
      const stack = (p.TechStack || []).join(" ").toLowerCase();
      const desc = (p.Description || "").toLowerCase();
      return stack.includes(needle) || desc.includes(needle);
    });
  }, [selectedTech, projects]);

  return (
    <section id="skills" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Capabilities"
        title="Technical Skills"
        subtitle="Core languages, frameworks, databases, AI/ML tooling, and cloud platforms. Click any technology to see related portfolio projects."
      />

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-wrap gap-2 mb-10"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-xl font-mono text-xs transition-all border ${
            activeCategory === "all"
              ? "bg-[#C6A76B] text-[#17151B] border-[#C6A76B] font-semibold"
              : "bg-[#211D26] text-[#AAA2AF] border-[#A995B8]/15 hover:border-[#C6A76B]/40 hover:text-[#F4F0F5]"
          }`}
        >
          All Categories
        </button>
        {SKILL_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all border ${
                isSelected
                  ? "bg-[#C6A76B] text-[#17151B] border-[#C6A76B] font-semibold"
                  : "bg-[#211D26] text-[#AAA2AF] border-[#A995B8]/15 hover:border-[#C6A76B]/40 hover:text-[#F4F0F5]"
              }`}
            >
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Selected Tech -> Related Projects Banner */}
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-8 p-4 rounded-2xl bg-[#211D26] border border-[#C6A76B]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start sm:items-center gap-3">
              <FolderGit2 className="w-4 h-4 text-[#C6A76B] flex-shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-xs sm:text-sm text-[#AAA2AF]">
                <span className="text-[#E0C58F] font-semibold">{selectedTech}:</span>{" "}
                {matchingProjects.length > 0 ? (
                  <span>
                    Used in{" "}
                    <span className="text-[#F4F0F5]">
                      {matchingProjects.map((p) => p.Title).join(", ")}
                    </span>
                  </span>
                ) : (
                  <span>Applied in professional engineering &amp; R&amp;D workflows.</span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTech(null)}
              className="self-start sm:self-center font-mono text-[11px] text-[#C6A76B] hover:underline"
            >
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categorized Grids */}
      <div className="space-y-10">
        {visibleCategories.map((category) => {
          const CatIcon = CATEGORY_ICONS[category.id] || Code2;
          return (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-2.5">
                <CatIcon className="w-4 h-4 text-[#C6A76B]" />
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F0F5]">
                  {category.label}
                </h3>
                <span className="font-mono text-xs text-[#77717E]">
                  ({category.items.length})
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {category.items.map((tech) => {
                  const isActive = selectedTech === tech.name;
                  return (
                    <motion.button
                      key={tech.name}
                      type="button"
                      onClick={() =>
                        setSelectedTech(isActive ? null : tech.name)
                      }
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className={`group relative rounded-xl p-4 text-left transition-all duration-200 border ${
                        isActive
                          ? "bg-[#29232F] border-[#C6A76B] shadow-gold-glow"
                          : "bg-[#211D26]/90 border-[#A995B8]/15 hover:border-[#C6A76B]/50 hover:bg-[#29232F]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#F4F0F5]/90 border border-[#C6A76B]/25 flex items-center justify-center flex-shrink-0 overflow-hidden p-1.5">
                          {tech.icon ? (
                            <img
                              src={tech.icon}
                              alt=""
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <span className="font-mono text-xs font-bold text-[#17151B]">
                              {tech.name.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors truncate">
                            {tech.name}
                          </p>
                          <p className="font-mono text-[10px] text-[#77717E] truncate">
                            {tech.label}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
