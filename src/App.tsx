import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import Home from "@/pages/Home";
import Navbar from "@/components/Navbar";

// Lazy-load detail page — keeps initial bundle lean
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center">
      <span className="font-mono text-xs text-muted animate-pulse">
        Loading…
      </span>
    </div>
  );
}

export default function App() {
  // Enable transitions only after initial paint — prevents flicker
  useEffect(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.add("theme-ready");
    });
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-page text-primary">
        {/* Navbar only shown on home — ProjectDetail has its own sticky back bar */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<PageLoader />}>
                <ProjectDetail />
              </Suspense>
            }
          />
        </Routes>
      </div>
    </ThemeProvider>
  );
}
