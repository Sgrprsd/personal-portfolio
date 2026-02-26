import { Link } from "react-router-dom";
import { ExternalLink, Github, CheckCircle2, ArrowRight } from "lucide-react";
import { projects } from "@/data";

export default function Projects() {
  return (
    <section id="projects" className="py-28 max-w-6xl mx-auto px-6">
      <div className="mb-16">
        <span className="font-mono text-xs text-accent uppercase tracking-widest">
          Featured Work
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-700 mt-3 text-primary">
          Built for production.
        </h2>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-xl border border-theme bg-card overflow-hidden"
          >
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-0">
              {/* Screenshot placeholder */}
              <div className="relative bg-page min-h-[280px] md:min-h-0 flex items-center justify-center border-b md:border-b-0 md:border-r border-theme">
                <div className="absolute inset-0 grid-line opacity-60" />
                <div className="relative z-10 text-center px-8">
                  {/* Mock browser chrome */}
                  <div className="w-full mx-auto bg-card-subtle rounded-lg border border-theme overflow-hidden shadow-2xl">
                    <img
                      src={project?.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  {/* Clickable title → detail page */}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group inline-block"
                  >
                    <h3 className="font-display text-2xl font-700 text-primary mb-1 group-hover:text-accent transition-colors duration-200">
                      {project.title}
                    </h3>
                  </Link>
                  {/* Role + year metadata */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-[10px] text-muted border border-theme rounded-full px-2 py-0.5">
                      {project.role}
                    </span>
                    <span className="font-mono text-[10px] text-faint">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-muted leading-relaxed text-sm mb-7">
                    {project.summary}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
                        Technical Decisions
                      </h4>
                      <ul className="space-y-2">
                        {project.decisions.map((d, i) => (
                          <li
                            key={i}
                            className="flex gap-2.5 text-sm text-muted"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-accent mt-0.5 flex-shrink-0"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono text-accent uppercase tracking-widest mb-3">
                        Challenges Solved
                      </h4>
                      <ul className="space-y-2">
                        {project.challenges.slice(0, 2).map((c, i) => (
                          <li
                            key={i}
                            className="flex gap-2.5 text-sm text-muted"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-faint mt-0.5 flex-shrink-0"
                            />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-page border border-theme text-xs font-mono text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      target="_blank"
                      href={project.demo}
                      className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium px-4 py-2 rounded-md text-sm transition-colors duration-200"
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                    {project.github && (
                      <a
                        target="_blank"
                        href={project.github}
                        className="inline-flex items-center gap-2 border border-theme hover:border-accent/40 text-muted hover:text-primary font-medium px-4 py-2 rounded-md text-sm transition-all duration-200"
                      >
                        <Github size={13} /> Code
                      </a>
                    )}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent font-medium px-4 py-2 transition-colors duration-200"
                    >
                      View Details <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
