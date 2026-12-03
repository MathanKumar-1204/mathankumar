import React from "react";
import { motion } from "framer-motion";
import { Trophy, Medal } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { ACHIEVEMENTS_DATA } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import {
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../theme/motionVariants";

const AchievementsSection = () => {
  return (
    <section id="achievements" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements &amp; Hackathons"
        subtitle="Competitive hackathon finishes, national paper presentation honors, and technical leadership."
      />

      <motion.div
        variants={staggerContainerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {ACHIEVEMENTS_DATA.map((item) => {
          const isGold = item.tier === "gold";
          const Icon = isGold ? Trophy : Medal;

          return (
            <motion.article
              key={item.id}
              variants={staggerItemVariant}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl bg-[#211D26] border border-[#A995B8]/18 hover:border-[#C6A76B]/55 p-6 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                      isGold
                        ? "bg-[#C6A76B]/15 border-[#C6A76B]/40 text-[#E0C58F]"
                        : "bg-[#76627F]/20 border-[#A995B8]/30 text-[#A995B8]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border ${
                      isGold
                        ? "bg-[#C6A76B]/12 border-[#C6A76B]/35 text-[#E0C58F]"
                        : "bg-[#29232F] border-[#A995B8]/25 text-[#A995B8]"
                    }`}
                  >
                    {item.award}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors leading-snug">
                  {item.event}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};

export default AchievementsSection;
