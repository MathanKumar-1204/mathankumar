import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found | G. Mathan Kumar";
  }, []);
  return (
    <main id="main" className="frame flex min-h-[100svh] flex-col justify-center pt-[var(--nav-h)]">
      <p className="token">404</p>
      <h1 className="display mt-4 text-5xl font-bold" style={{ "--wdth": 110 }}>
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 max-w-measure text-lg text-silver">
        The link may be out of date. The projects are all listed on the homepage.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className="btn btn-primary">
          Go to the homepage
        </Link>
        <Link to="/#work" className="btn btn-ghost">
          See all projects
        </Link>
      </div>
    </main>
  );
}
