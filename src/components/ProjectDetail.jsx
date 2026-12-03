import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDocs } from "firebase/firestore";
import { db, collection } from "../firebase";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Cpu,
  Layers,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import Swal from "sweetalert2";
import AmbientBackground from "./ui/AmbientBackground";
import {
  getProjectDetailsMeta,
  resolveProjectImage,
} from "../data/portfolioData";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const decodedId = decodeURIComponent(id || "");

    const loadProject = async () => {
      try {
        const stored = JSON.parse(localStorage.getItem("projects") || "[]");
        const foundLocal = stored.find((p) => String(p.id) === decodedId);
        if (foundLocal) {
          setProject(foundLocal);
          setLoading(false);
          return;
        }

        const snap = await getDocs(collection(db, "projects"));
        const all = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          TechStack: d.data().TechStack || [],
          Features: d.data().Features || [],
        }));
        localStorage.setItem("projects", JSON.stringify(all));
        const foundRemote = all.find((p) => String(p.id) === decodedId);
        setProject(foundRemote || null);
      } catch (err) {
        console.error("Error loading project details:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const handleGithubClick = (e, githubLink) => {
    if (githubLink === "Private") {
      e.preventDefault();
      Swal.fire({
        icon: "info",
        title: "Source Code Private",
        text: "This project's source repository is private.",
        confirmButtonColor: "#C6A76B",
        background: "#211D26",
        color: "#F4F0F5",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#17151B] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 mx-auto border-2 border-[#C6A76B]/30 border-t-[#C6A76B] rounded-full animate-spin" />
          <p className="font-mono text-sm text-[#AAA2AF]">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#17151B] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#F4F0F5]">
          Project Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A76B] text-[#17151B] font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    );
  }

  const meta = getProjectDetailsMeta(project);

  return (
    <div className="min-h-screen bg-[#17151B] text-[#F4F0F5] relative overflow-hidden">
      <AmbientBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
        {/* Top Breadcrumb */}
        <div className="flex items-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#211D26] border border-[#C6A76B]/25 hover:border-[#C6A76B] text-sm text-[#F4F0F5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C6A76B]" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#77717E] min-w-0">
            <span>Projects</span>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-[#E0C58F] truncate">{meta.title}</span>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Screenshot + Architecture */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl overflow-hidden bg-[#211D26] border border-[#C6A76B]/25 shadow-2xl">
              <img
                src={resolveProjectImage(project.Img)}
                alt={meta.title}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="rounded-2xl bg-[#211D26] border border-[#A995B8]/18 p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#C6A76B] mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Technical Architecture
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {meta.architectureNodes.map((node, i) => (
                  <div
                    key={node.layer}
                    className="rounded-xl bg-[#29232F] border border-[#C6A76B]/20 p-3.5"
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

          {/* Right: Structured Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {meta.categoryLabels.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1 rounded-full bg-[#29232F] border border-[#C6A76B]/30 font-mono text-xs text-[#E0C58F]"
                >
                  {c}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F0F5]">
              {meta.title}
            </h1>

            <p className="text-base text-[#AAA2AF] leading-relaxed">
              {meta.overview}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#211D26] border border-[#A995B8]/15">
                <h2 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B] mb-1.5">
                  Problem Statement
                </h2>
                <p className="text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                  {meta.problem}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#211D26] border border-[#A995B8]/15">
                <h2 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B] mb-1.5">
                  Contribution
                </h2>
                <p className="text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                  {meta.contribution}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#211D26] border border-[#A995B8]/15 space-y-2">
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-[#C6A76B]">
                Challenges &amp; Results
              </h2>
              <p className="text-xs sm:text-sm text-[#AAA2AF] leading-relaxed">
                {meta.solution} {meta.challenges}
              </p>
              <p className="text-xs sm:text-sm text-[#E0C58F] font-medium pt-1">
                {meta.results}
              </p>
            </div>

            {project.Features?.length > 0 && (
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#C6A76B] mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {project.Features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#211D26] border border-[#A995B8]/12 text-xs sm:text-sm text-[#F4F0F5]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C6A76B] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {(project.TechStack || []).map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-[#29232F] border border-[#A995B8]/20 font-mono text-xs text-[#E0C58F]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.Link && (
                <a
                  href={project.Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C6A76B] to-[#E0C58F] text-[#17151B] font-semibold text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.Github && (
                <a
                  href={project.Github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleGithubClick(e, project.Github)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#29232F] border border-[#C6A76B]/30 hover:border-[#C6A76B] text-[#F4F0F5] font-medium text-sm"
                >
                  <Github className="w-4 h-4 text-[#C6A76B]" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
