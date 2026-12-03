import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  ChevronDown,
  Code2,
} from "lucide-react";
import { HERO_CONTENT, PERSONAL_INFO } from "../data/portfolioData";
import { EASE_OUT_EXPO } from "../theme/motionVariants";
import { downloadResume } from "../utils/resumeDownload";
import Magnetic from "./ui/Magnetic";

const Hero = () => {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 60]);
  const words = HERO_CONTENT.headline.split(" ");

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-5 sm:px-8 lg:px-[9%] max-w-[1440px] mx-auto overflow-hidden"
    >
      {/* Subtle Purple Radial Glow behind Hero */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full pointer-events-none opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(118, 98, 127, 0.55) 0%, rgba(23, 21, 27, 0) 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-8 space-y-7">
          {/* Top Metadata Bar: Location & Availability */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211D26] border border-[#C6A76B]/25 text-xs font-mono text-[#E0C58F]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A76B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C6A76B]" />
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#211D26]/70 border border-[#A995B8]/15 text-xs font-mono text-[#AAA2AF]">
              <MapPin className="w-3.5 h-3.5 text-[#C6A76B]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </motion.div>

          {/* Supporting Designation */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#A995B8]"
          >
            {HERO_CONTENT.supportingHeading}
          </motion.p>

          {/* Main Animated Headline with Word Stagger */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.4rem] font-bold leading-[1.08] tracking-tight text-[#F4F0F5]">
            {words.map((word, idx) => {
              const isHighlight = word.toLowerCase().includes("intelligent") || word.toLowerCase().includes("experiences");
              return (
                <span key={idx} className="inline-block overflow-hidden mr-[0.26em] pb-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14 + idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`inline-block ${
                      isHighlight
                        ? "bg-gradient-to-r from-[#E0C58F] via-[#C6A76B] to-[#A995B8] bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Animated Gold Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT_EXPO }}
            style={{ originX: 0 }}
            className="h-[2px] w-28 bg-gradient-to-r from-[#C6A76B] via-[#A995B8] to-transparent"
          />

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE_OUT_EXPO }}
            className="text-base sm:text-lg text-[#AAA2AF] max-w-2xl leading-relaxed font-normal"
          >
            {HERO_CONTENT.intro}
          </motion.p>

          {/* CTA Buttons & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Magnetic>
              <a
                href="#projects"
                onClick={scrollToProjects}
                data-cursor="Explore"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-sm shadow-gold-glow hover:brightness-105 transition-all duration-200 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={downloadResume}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#211D26] border border-[#C6A76B]/30 text-[#F4F0F5] font-medium text-sm hover:border-[#C6A76B] hover:bg-[#29232F] transition-all duration-200 active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-[#C6A76B]" />
                <span>Download Resume</span>
              </button>
            </Magnetic>

            <div className="flex items-center gap-2.5 sm:ml-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-3 rounded-xl bg-[#211D26] border border-[#A995B8]/15 text-[#AAA2AF] hover:text-[#E0C58F] hover:border-[#C6A76B]/45 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 rounded-xl bg-[#211D26] border border-[#A995B8]/15 text-[#AAA2AF] hover:text-[#E0C58F] hover:border-[#C6A76B]/45 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                title="LeetCode (@mathanmsecit)"
                className="p-3 rounded-xl bg-[#211D26] border border-[#A995B8]/15 text-[#AAA2AF] hover:text-[#E0C58F] hover:border-[#C6A76B]/45 transition-all"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="p-3 rounded-xl bg-[#211D26] border border-[#A995B8]/15 text-[#AAA2AF] hover:text-[#E0C58F] hover:border-[#C6A76B]/45 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Code-Inspired Profile Card & Floating Technical Keywords */}
        <motion.div
          style={{ y: parallaxY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42, ease: EASE_OUT_EXPO }}
          className="lg:col-span-4 hidden md:block"
        >
          <div className="relative rounded-2xl bg-[#211D26]/90 backdrop-blur-xl border border-[#C6A76B]/20 p-6 shadow-purple-glow">
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#A995B8]/12">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#76627F]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#A995B8]/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#C6A76B]" />
              </div>
              <span className="font-mono text-[11px] text-[#77717E] flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-[#C6A76B]" />
                engineer.config.ts
              </span>
            </div>

            {/* Code Snippet */}
            <pre className="font-mono text-xs leading-relaxed text-[#AAA2AF] overflow-x-auto">
              <code>
                <span className="text-[#A995B8]">const</span>{" "}
                <span className="text-[#E0C58F]">engineer</span> = {"{\n"}
                {"  "}name: <span className="text-[#F4F0F5]">"G. Mathan Kumar"</span>,{"\n"}
                {"  "}role: <span className="text-[#F4F0F5]">"Software & AI Engineer"</span>,{"\n"}
                {"  "}base: <span className="text-[#F4F0F5]">"Chennai, India"</span>,{"\n"}
                {"  "}focus: [{"\n"}
                {"    "}<span className="text-[#C6A76B]">"Full Stack Systems"</span>,{"\n"}
                {"    "}<span className="text-[#C6A76B]">"Multimodal RAG"</span>,{"\n"}
                {"    "}<span className="text-[#C6A76B]">"3D WebGL"</span>{"\n"}
                {"  "}],{"\n"}
                {"};"}
              </code>
            </pre>

            {/* Floating Technical Keywords */}
            <div className="mt-5 pt-4 border-t border-[#A995B8]/12 flex flex-wrap gap-2">
              {HERO_CONTENT.floatingKeywords.map((kw, idx) => (
                <motion.span
                  key={kw}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65 + idx * 0.06 }}
                  whileHover={{ y: -2, borderColor: "rgba(198,167,107,0.5)" }}
                  className="px-2.5 py-1 rounded-md bg-[#29232F] border border-[#A995B8]/20 font-mono text-[11px] text-[#E0C58F]"
                >
                  {kw}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile Technical Keywords Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 flex md:hidden flex-wrap gap-2"
      >
        {HERO_CONTENT.floatingKeywords.map((kw) => (
          <span
            key={kw}
            className="px-2.5 py-1 rounded-md bg-[#211D26] border border-[#C6A76B]/20 font-mono text-[11px] text-[#E0C58F]"
          >
            {kw}
          </span>
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-12 lg:mt-16 flex items-center gap-3 text-xs font-mono text-[#77717E]"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-7 h-7 rounded-full border border-[#C6A76B]/30 flex items-center justify-center text-[#C6A76B]"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
