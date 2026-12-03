import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Cpu,
  CheckCircle2,
  Maximize2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import {
  getProjectDetailsMeta,
  resolveProjectImage,
} from "../data/portfolioData";
import {
  modalBackdropVariant,
  modalPanelVariant,
  EASE_OUT_EXPO,
} from "../theme/motionVariants";

const ProjectShowcaseModal = ({ isOpen, folder, projects, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedDetail, setExpandedDetail] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setExpandedDetail(false);
  }, [folder, isOpen]);

  const handleNext = useCallback(() => {
    if (!projects.length) return;
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

  const handlePrev = useCallback(() => {
    if (!projects.length) return;
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  // Body scroll lock & keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (expandedDetail) {
          setExpandedDetail(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, expandedDetail, onClose, handleNext, handlePrev]);

  if (!isOpen || !folder) return null;

  const currentProject = projects[currentIndex];
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;
  const meta = currentProject ? getProjectDetailsMeta(currentProject) : null;

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -60) handleNext();
    else if (info.offset.x > 60) handlePrev();
  };

  return (
    <AnimatePresence>
      <motion.div
        variants={modalBackdropVariant}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${folder.title} project showcase`}
        className="fixed inset-0 z-[70] bg-[#0D0C10]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          variants={modalPanelVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl max-h-[92vh] rounded-3xl bg-[#1C1922] border border-[#C6A76B]/25 shadow-[0_30px_90px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#A995B8]/15 bg-[#211D26]/90">
            <div className="flex items-center gap-3 min-w-0">
              {expandedDetail && (
                <button
                  type="button"
                  onClick={() => setExpandedDetail(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#29232F] border border-[#C6A76B]/30 text-xs font-medium text-[#E0C58F] hover:border-[#C6A76B] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Carousel</span>
                </button>
              )}
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6A76B]">
                  {folder.title}
                </p>
                <p className="text-xs text-[#AAA2AF] truncate">
                  {projects.length} {projects.length === 1 ? "project" : "projects"} • Use{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-[#29232F] text-[#F4F0F5]">←</kbd>{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-[#29232F] text-[#F4F0F5]">→</kbd> or swipe
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project showcase"
              className="p-2 rounded-xl bg-[#29232F] border border-[#A995B8]/20 text-[#AAA2AF] hover:text-[#F4F0F5] hover:border-[#C6A76B]/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8">
            {!currentProject ? (
              <div className="py-16 text-center text-[#AAA2AF]">
                No projects found in this collection yet.
              </div>
            ) : expandedDetail ? (
              /* EXPANDED PROJECT DETAIL VIEW */
              <motion.div
                key={`detail-${currentProject.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="space-y-8"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Large Project Screenshot */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="rounded-2xl overflow-hidden border border-[#C6A76B]/25 bg-[#131117] shadow-xl flex items-center justify-center p-2">
                      <img
                        src={resolveProjectImage(currentProject.Img)}
                        alt={meta.title}
                        className="w-full h-auto max-h-[380px] object-contain rounded-xl"
                      />
                    </div>

                    {/* 3-Layer Architecture Diagram */}
                    <div className="rounded-2xl bg-[#211D26] border border-[#A995B8]/15 p-5">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A76B] mb-4 flex items-center gap-2">
                        <Cpu className="w-4 h-4" />
                        System Architecture
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {meta.architectureNodes.map((node, i) => (
                          <div
                            key={node.layer}
                            className="relative rounded-xl bg-[#29232F] border border-[#C6A76B]/20 p-3"
                          >
                            <span className="font-mono text-[10px] text-[#77717E]">
                              0{i + 1} / {node.layer}
                            </span>
                            <p className="text-xs font-semibold text-[#F4F0F5] mt-1">
                              {node.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Details & Actions */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {meta.categoryLabels.map((cat) => (
                        <span
                          key={cat}
                          className="px-3 py-1 rounded-full bg-[#29232F] border border-[#C6A76B]/30 font-mono text-[11px] text-[#E0C58F]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F0F5]">
                      {meta.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#AAA2AF] leading-relaxed">
                      {meta.overview}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#211D26] border border-[#A995B8]/15">
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B] mb-1.5">
                          Problem Statement
                        </h4>
                        <p className="text-xs text-[#AAA2AF] leading-relaxed">
                          {meta.problem}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-[#211D26] border border-[#A995B8]/15">
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B] mb-1.5">
                          My Contribution
                        </h4>
                        <p className="text-xs text-[#AAA2AF] leading-relaxed">
                          {meta.contribution}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#211D26] border border-[#A995B8]/15 space-y-3">
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B]">
                        Solution &amp; Implementation
                      </h4>
                      <p className="text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                        {meta.solution} {meta.challenges}
                      </p>
                      <p className="text-xs text-[#E0C58F] font-medium">
                        Outcome: {meta.results}
                      </p>
                    </div>

                    {/* Key Features */}
                    {currentProject.Features?.length > 0 && (
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A76B] mb-2.5 flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5" />
                          Key Technical Features
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {currentProject.Features.map((feat, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 text-xs text-[#F4F0F5] bg-[#211D26] px-3 py-2 rounded-lg border border-[#A995B8]/10"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A76B] flex-shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {(currentProject.TechStack || []).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-[#29232F] border border-[#A995B8]/20 font-mono text-xs text-[#F4F0F5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {currentProject.Link && (
                        <a
                          href={currentProject.Link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-xs sm:text-sm"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {currentProject.Github &&
                        currentProject.Github !== "Private" && (
                          <a
                            href={currentProject.Github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 text-[#F4F0F5] hover:border-[#C6A76B] text-xs sm:text-sm font-medium"
                          >
                            <Github className="w-4 h-4 text-[#C6A76B]" />
                            <span>Source Code</span>
                          </a>
                        )}
                      <Link
                        to={`/project/${encodeURIComponent(currentProject.id)}`}
                        onClick={onClose}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211D26] border border-[#A995B8]/20 text-[#AAA2AF] hover:text-[#F4F0F5] text-xs sm:text-sm"
                      >
                        <span>Full Page View</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* HORIZONTAL PROJECT CAROUSEL VIEW */
              <div className="space-y-6">
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                  {/* Main Prominent Project Card */}
                  <motion.div
                    key={currentProject.id}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className={`${
                      nextProject ? "lg:col-span-9" : "lg:col-span-12"
                    } rounded-2xl bg-[#211D26] border border-[#C6A76B]/25 overflow-hidden grid md:grid-cols-12 shadow-xl`}
                  >
                    {/* Screenshot */}
                    <div className="md:col-span-6 relative bg-[#131117] min-h-[220px] sm:min-h-[300px] flex items-center justify-center p-3">
                      <img
                        src={resolveProjectImage(currentProject.Img)}
                        alt={meta.title}
                        className="w-full h-full max-h-[340px] object-contain rounded-lg"
                      />
                    </div>

                    {/* Content */}
                    <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B]">
                            {folder.shortTitle} • {String(currentIndex + 1).padStart(2, "0")}/
                            {String(projects.length).padStart(2, "0")}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedDetail(true)}
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#E0C58F] hover:underline"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Deep Dive</span>
                          </button>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F0F5]">
                          {meta.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                          {currentProject.Description}
                        </p>

                        <div className="pt-1 space-y-1.5 text-xs text-[#AAA2AF]">
                          <p>
                            <span className="text-[#E0C58F] font-medium">Contribution:</span>{" "}
                            {meta.contribution}
                          </p>
                          <p>
                            <span className="text-[#E0C58F] font-medium">Outcome:</span>{" "}
                            {meta.results}
                          </p>
                        </div>

                        {currentProject.Features?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {currentProject.Features.slice(0, 4).map((f, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-0.5 rounded-md bg-[#29232F] text-[11px] text-[#A995B8] border border-[#A995B8]/15"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(currentProject.TechStack || []).map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md bg-[#17151B] border border-[#C6A76B]/20 font-mono text-[11px] text-[#E0C58F]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Links */}
                      <div className="pt-3 border-t border-[#A995B8]/12 flex flex-wrap items-center gap-2.5">
                        {currentProject.Link && (
                          <a
                            href={currentProject.Link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-xs"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {currentProject.Github &&
                          currentProject.Github !== "Private" && (
                            <a
                              href={currentProject.Github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#29232F] border border-[#C6A76B]/25 text-[#F4F0F5] hover:border-[#C6A76B] text-xs font-medium"
                            >
                              <Github className="w-3.5 h-3.5 text-[#C6A76B]" />
                              <span>GitHub</span>
                            </a>
                          )}
                        <button
                          type="button"
                          onClick={() => setExpandedDetail(true)}
                          className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#29232F]/70 border border-[#A995B8]/20 text-[#E0C58F] hover:border-[#C6A76B]/45 text-xs font-medium"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Architecture</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>

                  {/* Next Project Preview Card (Desktop) */}
                  {nextProject && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="hidden lg:flex lg:col-span-3 flex-col justify-between rounded-2xl bg-[#211D26]/60 border border-[#A995B8]/15 hover:border-[#C6A76B]/40 p-4 text-left transition-all opacity-75 hover:opacity-100 group"
                    >
                      <div className="space-y-3 w-full">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#C6A76B]">
                          Up Next →
                        </span>
                        <div className="h-36 rounded-xl overflow-hidden bg-[#17151B] border border-[#A995B8]/10">
                          <img
                            src={resolveProjectImage(nextProject.Img)}
                            alt={nextProject.Title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h4 className="font-display text-base font-semibold text-[#F4F0F5] truncate">
                          {nextProject.Title}
                        </h4>
                        <p className="text-xs text-[#AAA2AF] line-clamp-3">
                          {nextProject.Description}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#E0C58F] mt-3">
                        Click to view next
                      </span>
                    </button>
                  )}
                </div>

                {/* Carousel Controls: Prev/Next + Pagination + Thumbnail Strip */}
                {projects.length > 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous project"
                        className="p-2.5 rounded-xl bg-[#29232F] border border-[#A995B8]/20 text-[#F4F0F5] hover:border-[#C6A76B] transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-1.5 px-2">
                        {projects.map((p, idx) => (
                          <button
                            key={p.id || idx}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Go to ${p.Title}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              idx === currentIndex
                                ? "w-6 bg-[#C6A76B]"
                                : "w-2 bg-[#76627F]/50 hover:bg-[#A995B8]"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next project"
                        className="p-2.5 rounded-xl bg-[#29232F] border border-[#A995B8]/20 text-[#F4F0F5] hover:border-[#C6A76B] transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                      {projects.map((p, idx) => (
                        <button
                          key={p.id || idx}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          title={p.Title}
                          className={`relative w-12 h-9 rounded-lg overflow-hidden border transition-all flex-shrink-0 ${
                            idx === currentIndex
                              ? "border-[#C6A76B] ring-2 ring-[#C6A76B]/30 scale-105"
                              : "border-[#A995B8]/20 opacity-55 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={resolveProjectImage(p.Img)}
                            alt={p.Title}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectShowcaseModal;
