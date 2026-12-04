import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import "./index.css";

import SmoothScroll, { useLenis } from "./motion/SmoothScroll";
import { ScrollTrigger } from "./motion/gsap";
import { ProjectsContext, slugify, useProjectStore, useProjects } from "./data/projects";

import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Category from "./pages/Category";
import NotFound from "./pages/NotFound";

/** Old links used /project/<Firestore id>; send them to the new slug. */
function LegacyProjectRedirect() {
  const { id } = useParams();
  const { projects, status } = useProjectStore();
  const decoded = decodeURIComponent(id || "");
  const match = projects.find((p) => p.id === decoded || p.slug === slugify(decoded));
  if (match) return <Navigate to={`/work/${match.slug}`} replace />;
  if (status === "loading") return <main id="main" className="min-h-screen" />;
  return <Navigate to={`/work/${slugify(decoded)}`} replace />;
}

/** Each new page starts at the top, except history pops on the homepage. */
function RouteScrollReset() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);
  useEffect(() => {
    if (pathname === "/") return; // Home restores its own position
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    // New page, new layout: let ScrollTrigger measure again after paint
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, lenis]);
  return null;
}

function Shell() {
  const store = useProjects();
  return (
    <ProjectsContext.Provider value={store}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <RouteScrollReset />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:category" element={<Category />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/project/:id" element={<LegacyProjectRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </ProjectsContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SmoothScroll>
        <Shell />
      </SmoothScroll>
    </BrowserRouter>
  );
}
