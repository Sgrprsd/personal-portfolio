import { useState } from "react";
import { ChevronUp, Calendar, MapPin } from "lucide-react";
import { experience, education } from "@/data";

// ─── Accordion Card ───────────────────────────────────────────────────────────

function ExperienceCard({
  item,
  isOpen,
  onToggle,
  isLast,
}: {
  item: (typeof experience)[number];
  isOpen: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  return (
    <div className="relative pl-10">
      {/* Timeline dot */}
      <span
        className={`absolute left-0 top-5 w-3 h-3 rounded-full border-2 transition-colors duration-300 z-10 ${
          isOpen ? "bg-accent border-accent" : "bg-page border-muted"
        }`}
      />
      {/* Vertical connector (hidden for last item when closed) */}
      {!isLast && (
        <span className="absolute left-[5px] top-5 bottom-0 w-px bg-[var(--border)]" />
      )}

      {/* Card */}
      <div
        className={`rounded-xl border transition-colors duration-200 ${
          isOpen ? "border-accent/30 bg-card" : "border-theme bg-card"
        } mb-4`}
      >
        {/* ─ Header (always visible, clickable) ─ */}
        <button
          onClick={onToggle}
          className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
          aria-expanded={isOpen}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2">
              <span className="font-display text-base font-700 text-primary leading-snug">
                {item.role}
              </span>
              <span className="font-medium text-sm text-accent">
                @ {item.company}
              </span>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <Calendar size={10} className="text-faint" />
                {item.period}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <MapPin size={10} className="text-faint" />
                {item.location}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-accent/10 text-accent border border-accent/20">
                Full-time
              </span>
            </div>
          </div>

          {/* Chevron */}
          <ChevronUp
            size={16}
            className={`flex-shrink-0 mt-1 text-muted transition-transform duration-300 ${
              isOpen ? "rotate-0" : "rotate-180"
            }`}
          />
        </button>

        {/* ─ Expandable body ─ */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-6 pb-6 border-t border-theme pt-5">
            <ul className="space-y-2.5 mb-6">
              {item.highlights.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-muted leading-relaxed"
                >
                  <span className="mt-[7px] w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            {/* Stack badges */}
            <div className="flex flex-wrap gap-1.5">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md bg-page border border-theme text-[11px] font-mono text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Experience() {
  // Default: first entry open
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? -1 : i));

  return (
    <section id="experience" className="py-28 border-t border-theme">
      <div className="max-w-6xl mx-auto px-6">
        {/* ── Work Experience ── */}
        <div className="mb-20">
          <div className="mb-12">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">
              Work
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-700 mt-3 text-primary">
              Where I've shipped.
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical backbone line */}
            <span className="absolute left-[5px] top-5 bottom-5 w-px bg-[var(--border)]" />

            <div className="space-y-0">
              {experience.map((item, i) => (
                <ExperienceCard
                  key={item.company}
                  item={item}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                  isLast={i === experience.length - 1}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Education ── */}
        <div>
          <div className="mb-8">
            <span className="font-mono text-xs text-accent uppercase tracking-widest">
              Education
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-700 mt-3 text-primary">
              Background.
            </h2>
          </div>

          <div className="bg-card rounded-xl border border-theme overflow-hidden divide-y divide-[var(--border)]">
            {education.map((item) => (
              <div
                key={item.institution}
                className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 px-6 md:px-8 py-5"
              >
                <p className="font-mono text-xs text-accent font-medium pt-0.5">
                  {item.period}
                </p>
                <div>
                  <p className="font-medium text-sm text-primary">
                    {item.degree}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {item.institution}
                  </p>
                  {item.note && (
                    <p className="text-xs text-faint mt-2 leading-relaxed">
                      {item.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
