import { approach } from "@/data";

export default function Approach() {
  return (
    <section id="approach" className="py-28 border-t border-theme">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            Engineering Approach
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-700 mt-3 text-primary">
            How I think about software.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-card-subtle rounded-xl overflow-hidden border border-theme">
          {approach.map((item, idx) => (
            <div key={item.title} className="bg-card p-8 md:p-10 relative">
              <div className="absolute top-8 right-8 font-mono text-5xl font-800 text-primary/[0.04] select-none">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-xl font-700 text-primary mb-4">
                {item.title}
              </h3>
              <p className="text-muted leading-relaxed text-sm">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
