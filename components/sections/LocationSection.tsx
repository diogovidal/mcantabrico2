import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { MapConsent } from "@/components/MapConsent";
import { business } from "@/lib/data";

export function LocationSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent uppercase">Ubicación</p>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">
              Tu taller en el centro de Asturias
            </h2>
            <p className="mt-5 flex items-start gap-2 text-text-secondary">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
              {business.address.full}
            </p>

            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-border pt-6 font-mono text-sm">
              {business.hours.map((h) => (
                <div key={h.day} className="contents">
                  <dt className="text-text-secondary">{h.day}</dt>
                  <dd className={h.label === "Cerrado" ? "text-text-secondary" : "text-text-primary"}>{h.label}</dd>
                </div>
              ))}
            </dl>

            <Button href="/taller" className="mt-8">
              Conoce el taller
            </Button>
          </Reveal>

          <Reveal>
            <MapConsent />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
