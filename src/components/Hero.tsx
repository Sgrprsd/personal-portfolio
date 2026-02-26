import { Github, Linkedin, FileDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-line overflow-hidden pt-16">
      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-theme bg-card text-xs text-muted font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Available for full-time roles
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl font-800 leading-[1.05] tracking-tight mb-6">
            <span className="text-primary">Frontend Engineer</span>
            <br />
            <span className="text-faint">who ships products,</span>
            <br />
            <span className="text-primary">not prototypes.</span>
          </h1>

          {/* Value prop */}
          <p className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-xl mb-10">
            2.7 years building scalable React + TypeScript applications. Focused
            on clean architecture, predictable state, and interfaces that hold
            up in production.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium px-5 py-2.5 rounded-md text-sm transition-colors duration-200"
            >
              View Projects <ArrowRight size={15} />
            </a>
            <a
              href="/My_Resume.pdf"
              download
              className="inline-flex items-center gap-2 border border-theme hover:border-theme text-muted hover:text-primary font-medium px-5 py-2.5 rounded-md text-sm transition-all duration-200 bg-card"
            >
              <FileDown size={15} /> Download Resume
            </a>
            <a
              href="https://github.com/Sgrprsd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-theme text-muted hover:text-primary font-medium px-5 py-2.5 rounded-md text-sm transition-all duration-200 bg-card"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sagar-prasad-2204/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-theme text-muted hover:text-primary font-medium px-5 py-2.5 rounded-md text-sm transition-all duration-200 bg-card"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 pt-8 border-t border-theme flex flex-wrap gap-10">
            {[
              { value: "2.7 yrs", label: "Production Experience" },
              { value: "8+", label: "Tech Stack Depth" },
              // { value: "100%", label: "Remote-Ready" },
              { value: "12+", label: "Features Shipped" },
              { value: "40%+", label: "Performance Optimizations" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-display text-2xl font-700 text-primary">
                  {value}
                </div>
                <div className="text-xs text-faint mt-0.5 font-mono">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
