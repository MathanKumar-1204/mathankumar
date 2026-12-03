import React from "react";
import { motion } from "framer-motion";
import { fadeUpVariant, lineDrawVariant, VIEWPORT_ONCE } from "../../theme/motionVariants";

const SectionHeading = ({ eyebrow, number, title, subtitle, align = "left" }) => {
  const isCenter = align === "center";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={`mb-12 sm:mb-16 ${isCenter ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}`}
    >
      {eyebrow && (
        <motion.div
          variants={fadeUpVariant}
          custom={0}
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          {number && (
            <span className="font-mono text-xs font-semibold text-[#E0C58F]/80 px-2 py-0.5 rounded bg-[#211D26] border border-[#C6A76B]/25">
              {number}
            </span>
          )}
          <span className="h-px w-6 bg-[#C6A76B]" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6A76B]">
            {eyebrow}
          </span>
          {isCenter && <span className="h-px w-6 bg-[#C6A76B]" aria-hidden="true" />}
        </motion.div>
      )}

      <motion.h2
        variants={fadeUpVariant}
        custom={0.08}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F0F5]"
      >
        {title}
      </motion.h2>

      <motion.div
        variants={lineDrawVariant}
        className={`mt-4 h-[2px] w-20 bg-gradient-to-r from-[#C6A76B] via-[#76627F] to-transparent ${
          isCenter ? "mx-auto" : ""
        }`}
      />

      {subtitle && (
        <motion.p
          variants={fadeUpVariant}
          custom={0.14}
          className="mt-4 text-sm sm:text-base text-[#AAA2AF] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
