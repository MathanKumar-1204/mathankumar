import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, FolderGit2, Award, Trophy } from "lucide-react";
import {
  EXPERIENCE_DATA,
  CERTIFICATIONS_DATA,
  ACHIEVEMENTS_DATA,
} from "../data/portfolioData";
import { staggerContainerVariant, staggerItemVariant, VIEWPORT_ONCE } from "../theme/motionVariants";

const AnimatedCounter = ({ target }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView || !target) {
      setCount(target || 0);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frame;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return <span ref={ref}>{count}</span>;
};

const Highlights = ({ projectCount }) => {
  const items = [
    {
      icon: Briefcase,
      value: EXPERIENCE_DATA.length,
      label: "Professional Roles",
      detail: "Strategyfox & Simplzone",
      href: "#experience",
    },
    {
      icon: FolderGit2,
      value: projectCount,
      label: "Featured Projects",
      detail: "Loaded from Firestore",
      href: "#projects",
    },
    {
      icon: Award,
      value: CERTIFICATIONS_DATA.length,
      label: "Technical Certifications",
      detail: "IIT-KGP, AWS, Infosys, Postman",
      href: "#certifications",
    },
    {
      icon: Trophy,
      value: ACHIEVEMENTS_DATA.length,
      label: "Hackathon & Honors",
      detail: "1st Place & National Finalist",
      href: "#achievements",
    },
  ];

  return (
    <section
      aria-label="Quick Professional Highlights"
      className="px-5 sm:px-8 lg:px-[9%] max-w-[1440px] mx-auto pb-10"
    >
      <motion.div
        variants={staggerContainerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.label}
              href={item.href}
              variants={staggerItemVariant}
              whileHover={{ y: -3 }}
              className="group relative rounded-2xl bg-[#211D26]/90 border border-[#A995B8]/15 hover:border-[#C6A76B]/45 p-5 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#29232F] border border-[#C6A76B]/20 flex items-center justify-center text-[#C6A76B] group-hover:border-[#C6A76B]/50 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-display text-3xl font-bold text-[#E0C58F]">
                  <AnimatedCounter target={item.value} />
                </span>
              </div>
              <h3 className="font-display text-sm font-semibold text-[#F4F0F5]">
                {item.label}
              </h3>
              <p className="text-xs text-[#77717E] mt-1">{item.detail}</p>
            </motion.a>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Highlights;
