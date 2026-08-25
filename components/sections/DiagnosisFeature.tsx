import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { diagnosisFlow, diagnosisHomeChecklist } from "@/lib/data";

export function DiagnosisFeature() {
  return (
    <section className="bg-background-dark py-16 text-text-on-dark-secondary sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent-on-dark uppercase">
            Diagnosis electrónica
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-text-on-dark-primary text-balance sm:text-4xl">
            Encontrar la avería es el primer paso para repararla correctamente.
          </h2>
        </Reveal>

        {/* The flow: Síntoma → Diagnosis → Causa real → Solución */}
        <Reveal group className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border-on-dark bg-border-on-dark sm:grid-cols-4">
          {diagnosisFlow.map((step, i) => (
            <div key={step} data-reveal-item className="flex items-center gap-3 bg-background-dark px-5 py-6">
              <span className="font-mono text-xs text-brand-accent-on-dark">0{i + 1}</span>
              <span className="text-sm font-semibold text-text-on-dark-primary">{step}</span>
            </div>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-base leading-relaxed">
              Una diagnosis adecuada ayuda a identificar el origen real del problema antes de sustituir cualquier
              componente. Así se evita cambiar piezas que no eran la causa de la avería y se llega a la solución de
              forma más directa.
            </p>
            <Link
              href="/servicios/diagnosis-electronica"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-btn border border-white/30 bg-transparent px-6 py-3.5 text-base font-semibold text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-white/10"
            >
              Saber más sobre diagnosis
            </Link>
          </Reveal>

          <Reveal group className="space-y-4">
            {diagnosisHomeChecklist.map((item) => (
              <li key={item} data-reveal-item className="flex list-none items-start gap-3 rounded-card border border-border-on-dark bg-white/5 p-4">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent-on-dark" aria-hidden="true" />
                <span className="text-sm text-text-on-dark-primary">{item}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
