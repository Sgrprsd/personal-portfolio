import { useState, useEffect } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-page/90 backdrop-blur-md border-b border-theme"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-mono text-sm text-muted tracking-wider">
          <span className="text-accent">{">"}</span> sagar prasad
        </span>
        <div className="hidden md:flex items-center gap-8">
          {["Projects", "Skills", "Experience", "Approach", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted hover:text-primary transition-colors duration-200 font-medium"
              >
                {item}
              </a>
            ),
          )}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="mailto:sagar.prasad2299@gmail.com"
            className="text-sm font-medium bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-md transition-colors duration-200"
          >
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
}
