import { skills } from "@/data";

export default function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-theme">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            Technical Stack
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-700 mt-3 text-primary">
            Tools I trust in production.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-card-subtle rounded-xl overflow-hidden border border-theme">
          {skills.map((group) => (
            <div key={group.category} className="bg-card p-8">
              <h3 className="font-mono text-xs text-accent uppercase tracking-widest mb-6">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted font-medium flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
