import React from "react";
import { PERSONAL_INFO } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="border-t border-[#C6A76B]/15 bg-[#17151B]/90">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[9%] py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77717E]">
        <p className="font-mono">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineered in{" "}
          {PERSONAL_INFO.location}.
        </p>
        <div className="flex items-center gap-5 font-mono">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E0C58F] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E0C58F] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E0C58F] transition-colors"
          >
            LeetCode
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#E0C58F] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
