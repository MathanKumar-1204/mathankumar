import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { CERTIFICATIONS_DATA } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import {
  modalBackdropVariant,
  modalPanelVariant,
  EASE_OUT_EXPO,
} from "../theme/motionVariants";

const INITIAL_VISIBLE = 6;

const CertificationsSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? CERTIFICATIONS_DATA
    : CERTIFICATIONS_DATA.slice(0, INITIAL_VISIBLE);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % CERTIFICATIONS_DATA.length
    );
  }, []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + CERTIFICATIONS_DATA.length) % CERTIFICATIONS_DATA.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleClose, handleNext, handlePrev]);

  const activeCert =
    selectedIndex !== null ? CERTIFICATIONS_DATA[selectedIndex] : null;

  return (
    <section id="certifications" className={SECTION_SPACING}>
      <SectionHeading
        eyebrow="Credentials"
        number="05"
        title="Verified Certifications"
        subtitle="Industry, academic, and competition credentials across database systems, cloud computing, React architecture, generative AI, and algorithms."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCertificates.map((cert, idx) => (
          <motion.button
            key={cert.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: Math.min((idx % 6) * 0.05, 0.25),
              ease: EASE_OUT_EXPO,
            }}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedIndex(idx)}
            data-cursor="View"
            className="group text-left rounded-2xl bg-[#211D26] border border-[#A995B8]/18 hover:border-[#C6A76B]/60 overflow-hidden transition-all duration-300 shadow-lg hover:shadow-gold-glow"
          >
            {/* Certificate Preview Frame */}
            <div className="relative h-44 bg-[#17151B] overflow-hidden border-b border-[#C6A76B]/15">
              <img
                src={cert.image}
                alt={`${cert.title} — ${cert.issuer}`}
                loading="lazy"
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17151B]/80 via-transparent to-transparent" />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#17151B]/80 backdrop-blur-sm border border-[#C6A76B]/30 flex items-center justify-center text-[#E0C58F] opacity-80 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-[#29232F]/90 border border-[#C6A76B]/25 font-mono text-[10px] uppercase tracking-wider text-[#E0C58F]">
                {cert.category}
              </span>
            </div>

            {/* Metadata */}
            <div className="p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C6A76B]">
                <Award className="w-3.5 h-3.5" />
                <span>{cert.issuer}</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F0F5] group-hover:text-[#E0C58F] transition-colors leading-snug">
                {cert.title}
              </h3>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Show More / Show Less Toggle */}
      {CERTIFICATIONS_DATA.length > INITIAL_VISIBLE && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#211D26] border border-[#C6A76B]/35 hover:border-[#C6A76B] text-sm font-medium text-[#E0C58F] hover:bg-[#29232F] transition-all"
          >
            {showAll ? (
              <>
                <span>Show Fewer Certificates</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>
                  Show All Certificates ({CERTIFICATIONS_DATA.length - INITIAL_VISIBLE} more)
                </span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Certificate Modal Preview */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            variants={modalBackdropVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-[70] bg-[#0D0C10]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              variants={modalPanelVariant}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl bg-[#211D26] border border-[#C6A76B]/35 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#A995B8]/15">
                <div>
                  <p className="font-mono text-xs text-[#C6A76B]">
                    {activeCert.issuer} • {activeCert.category}
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[#F4F0F5]">
                    {activeCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg bg-[#29232F] text-[#AAA2AF] hover:text-[#F4F0F5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-[#17151B] flex items-center justify-center max-h-[72vh] overflow-auto">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[65vh] w-auto rounded-lg object-contain border border-[#C6A76B]/20"
                />
              </div>

              <div className="flex items-center justify-between px-5 py-3 border-t border-[#A995B8]/15">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#29232F] text-xs text-[#F4F0F5] hover:border-[#C6A76B] border border-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="font-mono text-xs text-[#77717E]">
                  {selectedIndex + 1} / {CERTIFICATIONS_DATA.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#29232F] text-xs text-[#F4F0F5] hover:border-[#C6A76B] border border-transparent"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificationsSection;
