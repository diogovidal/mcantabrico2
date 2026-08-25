import { Reveal } from "@/components/Reveal";
import { howItWorks } from "@/lib/data";

export function HowItWorks() {
  return (
    <section className="border-b border-border bg-surface py-16 sm:py-20">
      <div className="px-4 sm:px-8 lg:px-14">
        <Reveal className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary text-balance sm:text-3xl">Cómo funciona</h2>
        </Reveal>

        <Reveal group className="mt-10 grid grid-cols-1 border-t border-l border-border sm:grid-cols-5">
          {howItWorks.map((step, i) => (
            <div key={step.title} data-reveal-item className="border-r border-b border-border p-6">
              <span className="block font-mono text-3xl font-bold text-brand-accent/25">0{i + 1}</span>
              <h3 className="mt-3 text-sm font-bold text-text-primary">{step.title}</h3>
              <p className="mt-1.5 text-sm text-text-secondary">{step.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
