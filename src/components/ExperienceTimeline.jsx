import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronDown, CheckCircle2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { EXPERIENCE_DATA } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import { fadeUpVariant, VIEWPORT_ONCE, EASE_OUT_EXPO } from "../theme/motionVariants";

const ExperienceCard = ({ item, index }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.article
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      custom={index * 0.12}
      className="relative pl-10 sm:pl-14"
    >
      {/* Glowing Gold Timeline Node */}
      <div
        className="absolute left-0 top-6 w-6 h-6 rounded-full bg-[#17151B] border-2 border-[#C6A76B] flex items-center justify-center shadow-[0_0_16px_rgba(198,167,107,0.45)]"
        aria-hidden="true"
      >
        <span className="w-2 h-2 rounded-full bg-[#E0C58F]" />
      </div>

      <div className="group rounded-2xl bg-[#211D26]/95 border border-[#A995B8]/18 hover:border-[#C6A76B]/45 p-6 sm:p-8 transition-all duration-300 shadow-xl">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#C6A76B]">
                <Briefcase className="w-3.5 h-3.5" />
                {item.company}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#29232F] border border-[#A995B8]/20 font-mono text-[10px] uppercase tracking-wider text-[#AAA2AF]">
                {item.status}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors">
              {item.role}
            </h3>
          </div>

          <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[#AAA2AF]">
            <span className="inline-flex items-center gap-1.5 text-[#E0C58F]">
              <Calendar className="w-3.5 h-3.5 text-[#C6A76B]" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#77717E]">
              <MapPin className="w-3.5 h-3.5" />
              {item.location}
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm sm:text-base text-[#AAA2AF] leading-relaxed">
          {item.summary}
        </p>

        {/* Expandable Responsibilities */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C6A76B] hover:text-[#E0C58F] transition-colors"
          >
            <span>{expanded ? "Hide key contributions" : "View key contributions"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <ul className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  {item.highlights.map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#17151B]/60 border border-[#A995B8]/10 text-xs sm:text-sm text-[#F4F0F5]/90 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C6A76B] flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tech Tags */}
        <div className="mt-5 pt-4 border-t border-[#A995B8]/12 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-[#29232F] border border-[#A995B8]/18 font-mono text-[11px] text-[#E0C58F]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

const ExperienceTimeline = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Career"
        title="Professional Experience"
        subtitle="Completed engineering roles focused on 3D WebGL, multimodal RAG architectures, full-stack systems, and production web applications."
      />

      <div ref={containerRef} className="relative space-y-10">
        {/* Static Background Rail */}
        <div
          className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-[#29232F]"
          aria-hidden="true"
        />
        {/* Animated Gold Progress Line */}
        <motion.div
          style={{ scaleY: lineScaleY, originY: 0 }}
          className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#C6A76B] via-[#A995B8] to-[#76627F]"
          aria-hidden="true"
        />

        {EXPERIENCE_DATA.map((item, idx) => (
          <ExperienceCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline;
