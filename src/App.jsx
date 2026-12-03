import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig, AnimatePresence } from "framer-motion";
import { getDocs } from "firebase/firestore";
import { db, collection } from "./firebase";
import "./index.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import AboutSection from "./components/AboutSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import CertificationsSection from "./components/CertificationsSection";
import AchievementsSection from "./components/AchievementsSection";
import EducationSection from "./components/EducationSection";
import GitHubSection from "./components/GitHubSection";
import LeetCodeSection from "./components/LeetCodeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetail";

import AmbientBackground from "./components/ui/AmbientBackground";
import ScrollProgress from "./components/ui/ScrollProgress";
import CustomCursor from "./components/ui/CustomCursor";
import LoaderScreen from "./components/ui/LoaderScreen";

const PortfolioLanding = () => {
  const [showLoader, setShowLoader] = useState(true);
  const [projects, setProjects] = useState(() => {
    try {
      const cached = localStorage.getItem("projects");
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  const [isLoadingProjects, setIsLoadingProjects] = useState(projects.length === 0);
  const [firebaseError, setFirebaseError] = useState("");

  const fetchProjects = useCallback(async () => {
    try {
      const projectCollection = collection(db, "projects");
      const snapshot = await getDocs(projectCollection);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        TechStack: doc.data().TechStack || [],
        Features: doc.data().Features || [],
      }));

      if (data.length > 0) {
        setProjects(data);
        setFirebaseError("");
        localStorage.setItem("projects", JSON.stringify(data));
      }
    } catch (err) {
      console.error("Error fetching projects from Firestore:", err);
      if (projects.length === 0) {
        setFirebaseError(
          "Unable to reach Firestore right now. Please check your connection or try again shortly."
        );
      }
    } finally {
      setIsLoadingProjects(false);
    }
  }, [projects.length]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div className="relative min-h-screen bg-[#17151B] text-[#F4F0F5]">
      <AnimatePresence mode="wait">
        {showLoader && (
          <LoaderScreen key="loader" onComplete={() => setShowLoader(false)} />
        )}
      </AnimatePresence>

      <AmbientBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Highlights projectCount={projects.length} />
        <AboutSection />
        <ExperienceTimeline />
        <ProjectsSection
          projects={projects}
          isLoading={isLoadingProjects}
          error={firebaseError}
        />
        <SkillsSection projects={projects} />
        <CertificationsSection />
        <AchievementsSection />
        <EducationSection />
        <GitHubSection />
        <LeetCodeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioLanding />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
