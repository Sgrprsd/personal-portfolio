import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-28 border-t border-theme">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
          <div>
            <span className="font-mono text-xs text-accent uppercase tracking-widest">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-700 mt-3 text-primary mb-6">
              Let's build something.
            </h2>
            <p className="text-muted leading-relaxed max-w-md text-base">
              Open to full-time remote roles. If you're
              building something ambitious with React, I'd like to hear about
              it.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:min-w-[260px]">
            <a
              href="mailto:sagar.prasad2299@gmail.com"
              className="group flex items-center justify-between p-4 rounded-lg border border-theme bg-card hover:border-accent/40 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <span className="text-sm font-medium text-muted group-hover:text-primary transition-colors">
                  sagar.prasad2299@gmail.com
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-faint group-hover:text-accent transition-colors"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/sagar-prasad-2204/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg border border-theme bg-card hover:border-accent/40 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <Linkedin size={16} className="text-accent" />
                <span className="text-sm font-medium text-muted group-hover:text-primary transition-colors">
                  linkedin.com/in/sagar-prasad-2204/
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-faint group-hover:text-accent transition-colors"
              />
            </a>

            <a
              href="https://github.com/Sgrprsd"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg border border-theme bg-card hover:border-accent/40 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <Github size={16} className="text-accent" />
                <span className="text-sm font-medium text-muted group-hover:text-primary transition-colors">
                  github.com/Sgrprsd
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-faint group-hover:text-accent transition-colors"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-theme flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-faint">
          Built with React + Vite + TypeScript. Deployed on Vercel.
        </span>
        <span className="font-mono text-xs text-faint">
          © {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}
