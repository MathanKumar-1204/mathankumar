import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { EDUCATION_DATA } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import { fadeUpVariant, VIEWPORT_ONCE } from "../theme/motionVariants";

const EducationSection = () => {
  return (
    <section id="education" className={SECTION_SPACING}>
      <SectionHeading eyebrow="Academic Foundation" title="Education" />

      <div className="relative space-y-6">
        {/* Continuous Academic Timeline Rail */}
        <div
          className="absolute left-[9px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#C6A76B] via-[#76627F]/60 to-transparent"
          aria-hidden="true"
        />

        {EDUCATION_DATA.map((edu, idx) => (
          <motion.div
            key={edu.id}
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={idx * 0.1}
            className="relative pl-8 sm:pl-12"
          >
            {/* Academic Timeline Marker */}
            <div
              className="absolute left-0 top-7 w-5 h-5 rounded-full bg-[#17151B] border-2 border-[#C6A76B] shadow-[0_0_12px_rgba(198,167,107,0.4)]"
              aria-hidden="true"
            />

            <div className="rounded-2xl bg-[#211D26] border border-[#A995B8]/18 hover:border-[#C6A76B]/45 p-6 sm:p-8 transition-colors duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C6A76B]">
                  <GraduationCap className="w-4 h-4" />
                  <span>{edu.boardOrLabel}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F0F5]">
                  {edu.institution}
                </h3>
                <p className="text-sm sm:text-base text-[#AAA2AF]">
                  {edu.degree}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[#77717E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C6A76B]" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C6A76B]" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0 px-6 py-4 rounded-2xl bg-[#29232F] border border-[#C6A76B]/30 text-center min-w-[120px]">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#AAA2AF]">
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-3xl font-bold text-[#E0C58F]">
                  {edu.scoreValue}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
