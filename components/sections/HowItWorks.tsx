import { Reveal } from "@/components/Reveal";
import { howItWorks } from "@/lib/data";

export function HowItWorks() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">Cómo funciona</h2>
        </Reveal>

        <Reveal group className="relative grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-4">
          {/* Connecting rail, desktop only */}
          <div className="pointer-events-none absolute top-4 right-[10%] left-[10%] hidden h-px bg-border sm:block" aria-hidden="true" />

          {howItWorks.map((step, i) => (
            <div key={step.title} data-reveal-item className="relative flex flex-col items-start gap-3 sm:items-center sm:text-center">
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-accent font-mono text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-bold text-text-primary">{step.title}</h3>
                <p className="mt-1.5 text-sm text-text-secondary">{step.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
