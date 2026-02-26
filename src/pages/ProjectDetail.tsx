import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  Zap,
  AlertTriangle,
  Layers,
  Monitor,
} from "lucide-react";
import { projects } from "@/data";

// ─── Browser Window Mock ──────────────────────────────────────────────────────

function BrowserMock({
  label,
  description,
  accentClass,
  imageSrc,
  index,
}: {
  label: string;
  description: string;
  accentClass: string;
  imageSrc?: string;
  index: number;
}) {
  const barHeights = [
    [55, 80, 40, 65, 90, 50],
    [70, 45, 85, 60, 35, 75],
    [40, 90, 60, 30, 70, 55],
  ][index % 3];

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-card-subtle rounded-xl border border-theme overflow-hidden shadow-lg">
        {/* Browser chrome title bar */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-theme bg-card">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <div className="ml-3 flex-1 h-5 bg-card-subtle rounded text-[9px] font-mono text-faint flex items-center justify-center border border-theme">
            {label.toLowerCase().replace(/ /g, "-")}.app
          </div>
        </div>

        {/* Real screenshot OR animated placeholder */}
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={label}
            className="w-full object-cover object-top"
            style={{ maxHeight: "220px" }}
          />
        ) : (
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-5 w-24 bg-primary/10 rounded" />
              <div className="flex-1" />
              <div className={`h-5 w-16 ${accentClass} opacity-20 rounded`} />
            </div>
            <div className="flex items-end gap-1 h-14">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-card border border-theme rounded-sm overflow-hidden flex items-end"
                >
                  <div
                    className={`w-full ${accentClass} opacity-40 rounded-sm transition-all`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-1.5">
              {[80, 60, 45].map((w, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${accentClass} opacity-60`}
                  />
                  <div
                    className="h-1.5 bg-primary/8 rounded flex-1"
                    style={{ maxWidth: `${w}%` }}
                  />
                  <div className="h-1.5 bg-primary/5 rounded w-8" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Caption */}
      <div>
        <p className="text-xs font-mono text-accent tracking-wide">{label}</p>
        <p className="text-xs text-muted mt-0.5">{description}</p>
      </div>
    </div>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────

function SectionHeading({
  eyebrow,
  title,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex items-start gap-4 mb-8">
      <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
        <Icon size={14} className="text-accent" />
      </div>
      <div>
        <span className="font-mono text-xs text-accent uppercase tracking-widest">
          {eyebrow}
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-700 text-primary mt-1">
          {title}
        </h2>
      </div>
    </div>
  );
}

// ─── Not Found ────────────────────────────────────────────────────────────────

function NotFound({ slug }: { slug: string }) {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
          404
        </p>
        <h1 className="font-display text-4xl font-700 text-primary mb-3">
          Project not found
        </h1>
        <p className="text-muted text-sm mb-8">
          No project with slug{" "}
          <code className="font-mono text-accent">"{slug}"</code> exists.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium px-5 py-2.5 rounded-md text-sm transition-colors duration-200"
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NotFound slug={slug ?? ""} />;

  return (
    <div className="min-h-screen bg-page text-primary">
      {/* ── Top nav bar ── */}
      <div className="sticky top-0 z-40 border-b border-theme bg-page/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors duration-200 font-medium"
          >
            <ArrowLeft size={15} /> Back to Projects
          </button>

          <div className="flex items-center gap-3">
            {project.github && (
              <a
                target="_blank"
                href={project.github}
                className="inline-flex items-center gap-1.5 text-xs font-medium border border-theme px-3 py-1.5 rounded-md text-muted hover:text-primary transition-all bg-card"
              >
                <Github size={12} /> Code
              </a>
            )}

            <a
              target="_blank"
              href={project.demo}
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-accent hover:bg-accent-hover text-white px-3 py-1.5 rounded-md transition-colors"
            >
              <ExternalLink size={12} /> Live Demo
            </a>
          </div>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="border-b border-theme">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          {/* Meta pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[{ label: project.role }, { label: project.year }].map(
              ({ label }) => (
                <span
                  key={label}
                  className="inline-flex items-center px-3 py-1 rounded-full border border-theme bg-card text-xs font-mono text-muted"
                >
                  {label}
                </span>
              ),
            )}
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-800 leading-tight tracking-tight text-primary mb-4">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-2xl mb-10">
            {project.tagline}
          </p>

          {/* Stack summary badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-card border border-theme text-xs font-mono text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Body sections wrapper ── */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* ── 1. Screenshots ── */}
        {project?.screenshots && (
          <section>
            <SectionHeading
              eyebrow="Screenshots"
              title="What it looks like"
              icon={Monitor}
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project?.screenshots?.map((shot, i) => (
                <BrowserMock
                  key={shot.label}
                  label={shot.label}
                  description={shot.description}
                  accentClass={shot.accentClass}
                  imageSrc={shot.imageSrc}
                  index={i}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── 2. Tech stack grouped ── */}
        <section>
          <SectionHeading
            eyebrow="Tech Stack"
            title="Tools & technologies"
            icon={Layers}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-card-subtle rounded-xl overflow-hidden border border-theme">
            {project.stackGroups.map((group) => (
              <div key={group.category} className="bg-card p-6">
                <h3 className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted font-medium"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3. Architecture ── */}
        <section>
          <SectionHeading
            eyebrow="Architecture"
            title="How it's structured"
            icon={Layers}
          />
          <div className="grid md:grid-cols-2 gap-4">
            {project.architecture.map((item, idx) => (
              <div
                key={item.title}
                className="relative bg-card rounded-xl border border-theme p-7 overflow-hidden"
              >
                {/* Watermark number */}
                <div className="absolute top-5 right-5 font-mono text-4xl font-800 text-primary/[0.04] select-none">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-base font-700 text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. Key Challenges ── */}
        <section>
          <SectionHeading
            eyebrow="Key Challenges"
            title="What made this hard"
            icon={AlertTriangle}
          />
          <div className="bg-card rounded-xl border border-theme divide-y divide-[var(--border)]">
            {project.challenges.map((challenge, i) => (
              <div key={i} className="flex gap-4 p-6">
                <CheckCircle2
                  size={16}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <p className="text-sm text-muted leading-relaxed">
                  {challenge}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Performance Decisions ── */}
        <section>
          <SectionHeading
            eyebrow="Performance"
            title="Numbers that matter"
            icon={Zap}
          />
          <div className="bg-card rounded-xl border border-theme overflow-hidden">
            {project.performance.map((item, i) => (
              <div
                key={item.metric}
                className={`grid md:grid-cols-[200px_1fr] gap-4 p-6 ${
                  i < project.performance.length - 1
                    ? "border-b border-theme"
                    : ""
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="font-mono text-xs text-accent font-medium leading-relaxed">
                    {item.metric}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer CTA ── */}
        <div className="pt-4 pb-8 border-t border-theme flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors font-medium"
          >
            <ArrowLeft size={14} /> Back to Projects
          </button>

          <div className="flex items-center gap-3">
            {project.github && (
              <a
                target="_blank"
                href={project.github}
                className="inline-flex items-center gap-2 border border-theme hover:border-accent/40 text-muted hover:text-primary font-medium px-4 py-2 rounded-md text-sm transition-all duration-200"
              >
                <Github size={13} /> View Code
              </a>
            )}

            <a
              target="_blank"
              href={project.demo}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium px-4 py-2 rounded-md text-sm transition-colors duration-200"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
