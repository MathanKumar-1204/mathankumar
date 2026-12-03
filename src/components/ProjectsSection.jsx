import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FolderOpen, ArrowUpRight, Sparkles, AlertCircle } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import {
  PROJECT_FOLDERS,
  categorizeProject,
  resolveProjectImage,
} from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import {
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
  EASE_OUT_EXPO,
} from "../theme/motionVariants";
import ProjectShowcaseModal from "./ProjectShowcaseModal";

const PHOTO_OFFSETS = [
  { x: -46, y: -54, rotate: -11, z: 10 },
  { x: 0, y: -68, rotate: 2, z: 20 },
  { x: 46, y: -50, rotate: 11, z: 15 },
];

const ProjectFolderCard = ({ folder, projects, onOpen }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const previewProjects = projects.slice(0, 3);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 7);
    rotateY.set(px * 7);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={staggerItemVariant}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        handleMouseLeave();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group"
    >
      <button
        type="button"
        onClick={() => onOpen(folder, projects)}
        data-cursor="Open"
        aria-label={`Open ${folder.title} folder (${projects.length} projects)`}
        className="w-full text-left focus:outline-none"
      >
        {/* Ambient Glow Behind Folder */}
        <div
          className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 60%, ${folder.accent}28, rgba(118, 98, 127, 0.22), transparent 72%)`,
          }}
          aria-hidden="true"
        />

        <motion.div
          animate={{ y: isHovered ? -6 : 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="relative pt-14"
        >
          {/* Folder Back Tab + Pocket */}
          <div className="relative h-[300px] sm:h-[320px] rounded-2xl bg-[#211D26] border border-[#A995B8]/20 group-hover:border-[#C6A76B]/45 transition-colors duration-300 shadow-2xl">
            {/* Folder Top Tab */}
            <div
              className="absolute -top-6 left-0 h-7 w-40 rounded-t-xl bg-[#29232F] border-t border-l border-r border-[#A995B8]/20 group-hover:border-[#C6A76B]/45 px-4 flex items-center gap-2 transition-colors duration-300"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: folder.accent }}
              />
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#AAA2AF]">
                {folder.badge}
              </span>
            </div>

            {/* Emerging Stacked Project Screenshots */}
            <div className="absolute inset-x-4 top-2 h-36 flex items-center justify-center pointer-events-none">
              {previewProjects.map((proj, idx) => {
                const offset = PHOTO_OFFSETS[idx] || PHOTO_OFFSETS[1];
                return (
                  <motion.div
                    key={proj.id || idx}
                    initial={false}
                    animate={
                      isHovered
                        ? {
                            x: offset.x,
                            y: offset.y,
                            rotate: offset.rotate,
                            scale: 1.04,
                            opacity: 1,
                          }
                        : {
                            x: (idx - 1) * 16,
                            y: -14 + idx * 4,
                            rotate: (idx - 1) * 4,
                            scale: 0.92,
                            opacity: 0.92,
                          }
                    }
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.045,
                      ease: EASE_OUT_EXPO,
                    }}
                    style={{ zIndex: offset.z }}
                    className="absolute w-36 sm:w-40 h-24 sm:h-28 rounded-xl overflow-hidden bg-[#17151B] border border-[#C6A76B]/30 shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
                  >
                    <img
                      src={resolveProjectImage(proj.Img)}
                      alt={proj.Title || "Project preview"}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17151B]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-mono text-[#F4F0F5] truncate">
                      {proj.Title}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Folder Front Cover (3D Perspective Tilt Open on Hover) */}
            <motion.div
              animate={{
                rotateX: isHovered ? -14 : 0,
                y: isHovered ? 6 : 0,
              }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              style={{
                transformOrigin: "bottom center",
                transformStyle: "preserve-3d",
              }}
              className="absolute inset-x-0 bottom-0 top-[108px] z-30 rounded-2xl bg-gradient-to-br from-[#29232F] via-[#241F2B] to-[#1D1922] border-t border-[#C6A76B]/30 p-6 flex flex-col justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.4)]"
            >
              {/* Subtle Gold Top Highlight Line */}
              <div
                className="absolute top-0 inset-x-6 h-[1px] opacity-60"
                style={{
                  background: `linear-gradient(90deg, transparent, ${folder.accent}, transparent)`,
                }}
              />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex items-center gap-2 text-[#E0C58F]">
                    <FolderOpen className="w-4 h-4" />
                    <span className="font-mono text-xs">
                      {projects.length}{" "}
                      {projects.length === 1 ? "Project" : "Projects"}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-[#17151B]/70 border border-[#C6A76B]/25 flex items-center justify-center text-[#E0C58F] group-hover:bg-[#C6A76B] group-hover:text-[#17151B] transition-colors duration-200">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-[1.35rem] font-bold text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors truncate">
                  {folder.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#AAA2AF] leading-relaxed line-clamp-2">
                  {folder.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#A995B8]/12 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B] flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Explore Collection
                </span>
                <span className="text-[11px] font-mono text-[#77717E]">
                  Click to open
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
};

const ProjectsSection = ({ projects, isLoading, error }) => {
  const [activeFolder, setActiveFolder] = useState(null);
  const [activeProjects, setActiveProjects] = useState([]);

  const folderGroups = PROJECT_FOLDERS.map((folder) => {
    const matched = projects.filter((p) =>
      categorizeProject(p).includes(folder.id)
    );
    return { folder, projects: matched };
  });

  const handleOpenFolder = (folder, folderProjects) => {
    setActiveFolder(folder);
    setActiveProjects(folderProjects);
  };

  const handleCloseModal = () => {
    setActiveFolder(null);
    setActiveProjects([]);
  };

  return (
    <section id="projects" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Selected Works"
        title="Interactive Project Collections"
        subtitle="Projects are dynamically loaded from Firestore and organized into three focused engineering collections. Hover or tap a folder to preview and launch the interactive showcase."
      />

      {error && (
        <div className="mb-8 p-4 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 flex items-center gap-3 text-sm text-[#AAA2AF]">
          <AlertCircle className="w-5 h-5 text-[#C6A76B] flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-[340px] rounded-2xl bg-[#211D26] border border-[#A995B8]/10 animate-pulse p-6 flex flex-col justify-end"
            >
              <div className="h-5 w-32 bg-[#29232F] rounded mb-3" />
              <div className="h-7 w-56 bg-[#29232F] rounded mb-2" />
              <div className="h-4 w-full bg-[#29232F] rounded" />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9"
        >
          {folderGroups.map(({ folder, projects: groupProjects }) => (
            <ProjectFolderCard
              key={folder.id}
              folder={folder}
              projects={groupProjects}
              onOpen={handleOpenFolder}
            />
          ))}
        </motion.div>
      )}

      {/* Interactive Carousel & Expanded Project Detail Modal */}
      <ProjectShowcaseModal
        isOpen={Boolean(activeFolder)}
        folder={activeFolder}
        projects={activeProjects}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default ProjectsSection;
