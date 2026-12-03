import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { downloadResume } from "../utils/resumeDownload";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const top = target.offsetTop - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[#17151B]/85 backdrop-blur-xl border-b border-[#C6A76B]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[9%] h-16 flex items-center justify-between"
      >
        {/* Minimal Logo + Availability Dot */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="flex items-center gap-3 group"
          aria-label="G. Mathan Kumar Home"
        >
          <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#211D26] border border-[#C6A76B]/30 group-hover:border-[#C6A76B] transition-colors">
            <span className="font-display font-bold text-sm tracking-wider text-[#F4F0F5]">
              MK
            </span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-[#AAA2AF]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A76B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C6A76B]" />
            </span>
            <span className="hidden xl:inline text-[#AAA2AF]">Available</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isActive
                    ? "text-[#E0C58F]"
                    : "text-[#AAA2AF] hover:text-[#F4F0F5]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#C6A76B] to-[#E0C58F]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={downloadResume}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#211D26] text-[#E0C58F] border border-[#C6A76B]/35 hover:border-[#C6A76B] hover:bg-[#29232F] transition-all duration-200"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="lg:hidden p-2 rounded-lg bg-[#211D26] border border-[#C6A76B]/20 text-[#F4F0F5] hover:border-[#C6A76B]/50 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100vh - 64px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-y-auto bg-[#17151B]/98 backdrop-blur-2xl border-t border-[#C6A76B]/15"
          >
            <div className="px-6 py-8 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium border transition-colors ${
                      isActive
                        ? "bg-[#29232F] border-[#C6A76B]/40 text-[#E0C58F]"
                        : "bg-transparent border-transparent text-[#AAA2AF] hover:bg-[#211D26] hover:text-[#F4F0F5]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76B]" />
                    )}
                  </motion.a>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#C6A76B]/15">
                <button
                  type="button"
                  onClick={() => {
                    downloadResume();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
