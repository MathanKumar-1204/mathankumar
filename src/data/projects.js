import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { categorizeProject, resolveProjectImage } from "./portfolioData";
import { CASE_STUDIES } from "./caseStudies";

const CACHE_KEY = "projects";

// Featured projects, in order (by slug). The first five are "Selected work".
export const FEATURED_SLUGS = [
  "brain-docs",
  "multimodal-med-ai",
  "invoblock",
  "asthra2k25",
  "job-scout",
  "trade",
];

export const CATEGORY_LABELS = {
  fullstack: "Full stack",
  mobile: "Mobile",
  ai: "AI & ML",
};

// Category pages (/projects/:path), opened from the homepage folders
export const CATEGORIES = [
  {
    id: "fullstack",
    path: "full-stack",
    title: "Full-stack projects",
    label: "Full stack",
    description:
      "Scalable web platforms, 3D WebGL experiences, real-time apps, and blockchain-powered solutions.",
  },
  {
    id: "mobile",
    path: "mobile",
    title: "Mobile apps",
    label: "Mobile",
    description:
      "Cross-platform Flutter & Android applications with real-time backends and AI-assisted workflows.",
  },
  {
    id: "ai",
    path: "ai",
    title: "AI & ML projects",
    label: "AI & ML",
    description:
      "Production RAG pipelines, multimodal medical AI, LLM systems, and predictive ML applications.",
  },
];

export function slugify(value = "") {
  return value
    .toString()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Canonical display names for stack entries typed inconsistently in Firestore.
const TECH_NAMES = {
  reactjs: "React",
  react: "React",
  nextjs: "Next.js",
  threejs: "Three.js",
  tailwind: "Tailwind CSS",
  tailwindcss: "Tailwind CSS",
  postgressql: "PostgreSQL",
  postgresql: "PostgreSQL",
  nodejs: "Node.js",
  web3js: "Web3.js",
  "web socket": "WebSocket",
  javascript: "JavaScript",
  llama: "Llama",
  mongodb: "MongoDB",
};

export function normalizeTech(name = "") {
  const key = name.trim().toLowerCase();
  return TECH_NAMES[key] || name.trim();
}

// Grouping of a project's real stack into architecture layers.
const LAYER_RULES = [
  { id: "client", label: "Interface", test: /react|next|flutter|html|css|tailwind|three|javascript/i },
  { id: "server", label: "Application & API", test: /flask|node|express|python|socket|solidity|web3|next/i },
  { id: "data", label: "Data & intelligence", test: /postgres|mongo|firebase|pinecone|rag|llama|alpha|alpaca|supabase|sql/i },
  { id: "platform", label: "Platform", test: /vercel|gcp|docker|render/i },
];

export function getStackLayers(stack = []) {
  const layers = LAYER_RULES.map((r) => ({ ...r, items: [] }));
  stack.map(normalizeTech).forEach((tech) => {
    // A tech may legitimately live in more than one layer (e.g. Next.js)
    let placed = false;
    layers.forEach((layer) => {
      if (layer.test.test(tech)) {
        if (!layer.items.includes(tech)) layer.items.push(tech);
        placed = true;
      }
    });
    if (!placed) layers[1].items.push(tech);
  });
  return layers.filter((l) => l.items.length > 0).map((l) => ({ id: l.id, label: l.label, items: l.items }));
}

// Firestore titles are stored in capitals; these are their display forms.
const TITLE_OVERRIDES = {
  ASTHRA2K25: "Asthra2K25",
  EASEMIND: "EaseMind",
  JOBSEEK: "JobSeek",
};

export function displayTitle(raw = "") {
  const key = raw.trim().toUpperCase();
  if (TITLE_OVERRIDES[key]) return TITLE_OVERRIDES[key];
  if (raw !== raw.toUpperCase()) return raw.trim(); // already mixed case
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => (w === "AI" ? w : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(" ");
}

function firstSentence(text = "") {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
}

function isGithub(url = "") {
  return /github\.com/i.test(url);
}

/** Shape a raw Firestore document into the view model used by the UI. */
export function toProject(doc) {
  const rawTitle = (doc.Title || doc.id || "Project").trim();
  const slug = slugify(rawTitle);
  const title = displayTitle(rawTitle);
  const description = (doc.Description || "").replace(/\s+/g, " ").trim();
  const link = doc.Link || "";
  const github = doc.Github || "";
  const extra = CASE_STUDIES[slug] || {};
  return {
    id: doc.id,
    slug,
    title,
    description,
    summary: firstSentence(description),
    image: resolveProjectImage(doc.Img),
    stack: (doc.TechStack || []).map(normalizeTech),
    features: (doc.Features || []).map((f) => f.trim()).filter(Boolean),
    categories: categorizeProject(doc),
    // A "Link" that just points back to GitHub is not a live demo
    live: link && !isGithub(link) ? link : "",
    github: github && github !== "Private" ? github : "",
    ...extra,
  };
}

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "[]");
    return Array.isArray(cached) ? cached : [];
  } catch {
    return [];
  }
}

let inflight = null;
async function fetchProjectDocs() {
  if (!inflight) {
    // Firestore is loaded on demand so it never blocks the first paint
    inflight = Promise.all([import("firebase/firestore"), import("../firebase")])
      .then(([{ getDocs }, { db, collection }]) => getDocs(collection(db, "projects")))
      .then((snapshot) =>
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          TechStack: d.data().TechStack || [],
          Features: d.data().Features || [],
        }))
      )
      .finally(() => {
        // allow a retry later if this one failed
        setTimeout(() => (inflight = null), 0);
      });
  }
  return inflight;
}

/**
 * Projects from Firestore, served from localStorage first so the page
 * renders immediately, then refreshed in the background.
 */
export function useProjects() {
  const [docs, setDocs] = useState(readCache);
  const [status, setStatus] = useState(() => (readCache().length ? "ready" : "loading"));

  const load = useCallback(async () => {
    try {
      const data = await fetchProjectDocs();
      if (data.length > 0) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        setDocs(data);
      }
      setStatus("ready");
    } catch (err) {
      console.error("Could not load projects from Firestore:", err);
      setStatus(() => (readCache().length ? "ready" : "error"));
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const projects = useMemo(
    () => docs.map(toProject).sort((a, b) => a.title.localeCompare(b.title)),
    [docs]
  );

  const featured = useMemo(() => {
    const bySlug = new Map(projects.map((p) => [p.slug, p]));
    const list = FEATURED_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
    return list.length ? list : projects.slice(0, 6);
  }, [projects]);

  return { projects, featured, status, retry: load };
}

export const ProjectsContext = createContext({ projects: [], featured: [], status: "loading" });
export const useProjectStore = () => useContext(ProjectsContext);
