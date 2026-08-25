import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { iconMap } from "@/components/IconMap";
import { symptoms, waHref, waMessages } from "@/lib/data";

export function SymptomRouter() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold tracking-widest text-brand-accent uppercase">Empieza aquí</p>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">
            ¿Qué necesita tu coche?
          </h2>
          <p className="mt-3 text-text-secondary">
            Elige lo que te está pasando y te llevamos directos al servicio adecuado.
          </p>
        </Reveal>

        <Reveal group className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {symptoms.map((item) => {
            const Icon = iconMap[item.icon];
            const href = item.href === "wa:problema" ? waHref(waMessages.problema) : item.href;
            const external = item.href === "wa:problema";
            const content = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-text-primary">{item.label}</span>
              </>
            );
            const className =
              "group flex flex-col items-center gap-3 rounded-card border border-border bg-surface-elevated p-5 text-center transition-[border-color,background-color,transform] duration-150 hover:border-brand-accent hover:bg-brand-accent/5 active:scale-[0.98]";
            return (
              <div key={item.label} data-reveal-item>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {content}
                  </Link>
                )}
              </div>
            );
          })}
        </Reveal>

        <Reveal className="mt-8 text-center">
          <Link href="/servicios" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-accent hover:underline">
            Ver todos los servicios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
