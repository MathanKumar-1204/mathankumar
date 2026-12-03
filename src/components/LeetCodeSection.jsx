import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, Trophy, Flame, CheckCircle2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PERSONAL_INFO } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../theme/motionVariants";

const LeetCodeSection = () => {
  const [stats, setStats] = useState(null);
  const [cardError, setCardError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("https://leetcode-stats-api.herokuapp.com/mathanmsecit")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("LeetCode API"))))
      .then((data) => {
        if (active && data && data.status === "success") {
          setStats(data);
        }
      })
      .catch(() => {
        // Graceful fallback without fabricating numbers
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="leetcode" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Problem Solving"
        number="09"
        title="Algorithms, Logic, Consistency."
        subtitle="Practicing data structures, algorithms, and competitive problem solving on LeetCode."
      />

      <div className="space-y-8">
        {/* Main LeetCode Card */}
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
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F0F5]">
                  @mathanmsecit
                </h3>
                <p className="font-mono text-xs text-[#77717E]">
                  LeetCode Profile &amp; Submission Heatmap
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 text-xs font-medium text-[#E0C58F] hover:border-[#C6A76B] transition-colors self-start sm:self-auto"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {!cardError ? (
            <div className="overflow-x-auto rounded-xl bg-[#17151B] border border-[#A995B8]/10 p-4 flex justify-center">
              <img
                src="https://leetcard.jacoblin.cool/mathanmsecit?theme=dark&font=Space%20Grotesk&ext=heatmap"
                alt="mathanmsecit LeetCode stats and heatmap"
                loading="lazy"
                onError={() => setCardError(true)}
                className="max-w-full h-auto rounded-lg"
              />
            </div>
          ) : (
            <div className="rounded-xl bg-[#17151B] border border-[#A995B8]/10 p-6 text-center text-xs sm:text-sm text-[#AAA2AF]">
              LeetCode heatmap card is currently unavailable.{" "}
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E0C58F] underline"
              >
                View live submissions directly on LeetCode
              </a>
              .
            </div>
          )}
        </motion.div>

        {/* Live Problem Solving Breakdown (shown when API responds) */}
        {stats && (
          <motion.div
            variants={staggerContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              {
                icon: CheckCircle2,
                label: "Total Solved",
                value: stats.totalSolved,
                sub: `of ${stats.totalQuestions} problems`,
              },
              {
                icon: Flame,
                label: "Easy / Medium",
                value: `${stats.easySolved} / ${stats.mediumSolved}`,
                sub: "Core & Intermediate",
              },
              {
                icon: Trophy,
                label: "Hard Solved",
                value: stats.hardSolved,
                sub: "Advanced Algorithms",
              },
              {
                icon: Code2,
                label: "Acceptance Rate",
                value: `${stats.acceptanceRate}%`,
                sub: stats.ranking ? `Rank #${stats.ranking.toLocaleString()}` : "Verified",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={staggerItemVariant}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-[#211D26] border border-[#A995B8]/15 hover:border-[#C6A76B]/45 p-5 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#AAA2AF]">
                      {item.label}
                    </span>
                    <Icon className="w-4 h-4 text-[#C6A76B]" />
                  </div>
                  <p className="font-display text-2xl font-bold text-[#E0C58F]">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#77717E] mt-1">{item.sub}</p>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default LeetCodeSection;
