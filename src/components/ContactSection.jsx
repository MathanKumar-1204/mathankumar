import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Download,
  Send,
  User,
  MessageSquare,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import Swal from "sweetalert2";
import SectionHeading from "./ui/SectionHeading";
import { PERSONAL_INFO } from "../data/portfolioData";
import { SECTION_SPACING } from "../theme/designTokens";
import { fadeUpVariant, VIEWPORT_ONCE } from "../theme/motionVariants";
import { downloadResume } from "../utils/resumeDownload";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    Swal.fire({
      title: "Sending Message...",
      html: "Please wait while your message is being delivered.",
      allowOutsideClick: false,
      background: "#211D26",
      color: "#F4F0F5",
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      await fetch("https://formsubmit.co/mathanmsecit@gmail.com", {
        method: "POST",
        body: new URLSearchParams(formData),
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      Swal.fire({
        title: "Message Sent",
        text: "Thank you for reaching out. I will get back to you soon.",
        icon: "success",
        confirmButtonColor: "#C6A76B",
        background: "#211D26",
        color: "#F4F0F5",
        timer: 2500,
        timerProgressBar: true,
      });

      setFormData({ name: "", email: "", message: "" });
    } catch {
      Swal.fire({
        title: "Unable to Send",
        text: "Please email me directly at mathanmsecit@gmail.com.",
        icon: "error",
        confirmButtonColor: "#C6A76B",
        background: "#211D26",
        color: "#F4F0F5",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`${SECTION_SPACING} relative`}>
      <SectionHeading
        eyebrow="Get in Touch"
        title="Have an Interesting Opportunity in Mind?"
        subtitle="I'm always interested in connecting with people working on meaningful software products, AI applications, and engineering challenges."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels & Resume CTA */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-5 space-y-5"
        >
          {/* Prominent Gold Email CTA */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="group block rounded-2xl bg-gradient-to-br from-[#29232F] to-[#211D26] border border-[#C6A76B]/45 hover:border-[#E0C58F] p-6 shadow-gold-glow transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-[#C6A76B] text-[#17151B] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#E0C58F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B]">
              Direct Email
            </span>
            <p className="font-display text-lg sm:text-xl font-semibold text-[#F4F0F5] mt-1 break-all">
              {PERSONAL_INFO.email}
            </p>
          </a>

          {/* Location & Socials */}
          <div className="rounded-2xl bg-[#211D26] border border-[#A995B8]/18 p-6 space-y-4">
            <div className="flex items-center gap-3 text-sm text-[#AAA2AF]">
              <MapPin className="w-4 h-4 text-[#C6A76B]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#29232F] border border-[#A995B8]/18 hover:border-[#C6A76B]/50 text-xs font-medium text-[#F4F0F5] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#C6A76B]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#29232F] border border-[#A995B8]/18 hover:border-[#C6A76B]/50 text-xs font-medium text-[#F4F0F5] transition-colors"
              >
                <Github className="w-4 h-4 text-[#C6A76B]" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#29232F] border border-[#A995B8]/18 hover:border-[#C6A76B]/50 text-xs font-medium text-[#F4F0F5] transition-colors"
              >
                <Code2 className="w-4 h-4 text-[#C6A76B]" />
                <span>LeetCode</span>
              </a>
            </div>

            <button
              type="button"
              onClick={downloadResume}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-sm hover:brightness-105 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </button>
          </div>
        </motion.div>

        {/* Right: Preserved Working Contact Form */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.12}
          className="lg:col-span-7 rounded-2xl bg-[#211D26] border border-[#A995B8]/18 p-6 sm:p-8 shadow-xl"
        >
          <h3 className="font-display text-xl font-bold text-[#F4F0F5] mb-1">
            Send a Message
          </h3>
          <p className="text-xs sm:text-sm text-[#77717E] mb-6">
            Prefer a quick note? Fill out the form below and it will land straight in my inbox.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-3.5 w-4 h-4 text-[#77717E]" />
              <input
                type="text"
                name="name"
                aria-label="Your Name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#17151B] border border-[#A995B8]/20 focus:border-[#C6A76B] text-sm text-[#F4F0F5] placeholder-[#77717E] outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-4 h-4 text-[#77717E]" />
              <input
                type="email"
                name="email"
                aria-label="Your Email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#17151B] border border-[#A995B8]/20 focus:border-[#C6A76B] text-sm text-[#F4F0F5] placeholder-[#77717E] outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-[#77717E]" />
              <textarea
                name="message"
                aria-label="Your Message"
                placeholder="Tell me about the role, project, or collaboration..."
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                rows={4}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#17151B] border border-[#A995B8]/20 focus:border-[#C6A76B] text-sm text-[#F4F0F5] placeholder-[#77717E] outline-none resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#29232F] border border-[#C6A76B]/45 hover:bg-[#C6A76B] hover:text-[#17151B] text-[#E0C58F] font-semibold text-sm transition-all duration-200 disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
