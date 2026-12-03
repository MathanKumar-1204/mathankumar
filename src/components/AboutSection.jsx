import React from "react";
import { motion } from "framer-motion";
import { MapPin, Download, ArrowUpRight, Layers } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { ABOUT_CONTENT, PERSONAL_INFO } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
  EASE_OUT_EXPO,
} from "../theme/motionVariants";
import { downloadResume } from "../utils/resumeDownload";

const AboutSection = () => {
  return (
    <section id="about" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Background"
        title="Engineering with Clarity & Purpose"
        subtitle="Turning complex backend, AI, and frontend challenges into dependable digital products."
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Editorial Copy */}
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-7 space-y-6 order-2 lg:order-1"
        >
          <div className="space-y-4">
            {ABOUT_CONTENT.paragraphs.map((p, idx) => (
              <motion.p
                key={idx}
                variants={staggerItemVariant}
                className="text-base sm:text-lg text-[#AAA2AF] leading-relaxed"
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* Location & Focus Areas */}
          <motion.div
            variants={staggerItemVariant}
            className="pt-2 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#29232F] border border-[#C6A76B]/30 font-mono text-xs text-[#E0C58F]">
              <MapPin className="w-3.5 h-3.5 text-[#C6A76B]" />
              {PERSONAL_INFO.location}
            </span>
            {ABOUT_CONTENT.focusAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#211D26] border border-[#A995B8]/18 font-mono text-xs text-[#F4F0F5]"
              >
                <Layers className="w-3 h-3 text-[#A995B8]" />
                {area}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={staggerItemVariant}
            className="pt-3 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-sm hover:brightness-105 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#211D26] border border-[#C6A76B]/25 text-[#F4F0F5] hover:border-[#C6A76B] text-sm font-medium transition-colors"
            >
              <span>View Experience</span>
              <ArrowUpRight className="w-4 h-4 text-[#C6A76B]" />
            </a>
          </motion.div>
        </motion.div>

        {/* Real Portrait Frame */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.12}
          className="lg:col-span-5 flex justify-center lg:-mt-4 order-1 lg:order-2"
        >
          <div className="relative group w-64 h-64 sm:w-80 sm:h-80">
            {/* Soft Dusty Purple Halo */}
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#76627F]/30 via-[#C6A76B]/15 to-[#A995B8]/25 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              aria-hidden="true"
            />
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="relative w-full h-full rounded-3xl overflow-hidden bg-[#211D26] border border-[#C6A76B]/30 shadow-2xl"
            >
              <img
                src="/Photo.jpeg"
                alt="G. Mathan Kumar"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17151B]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-[#F4F0F5]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#E0C58F]">
                    AI &amp; Full Stack Developer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
