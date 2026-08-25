import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { categories, servicesByCategory, type Category } from "@/lib/data";

export function ServicesSection() {
  const cats = Object.keys(categories) as Category[];

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">
            Nuestros servicios
          </h2>
          <p className="mt-3 text-text-secondary">
            Mecánica, electromecánica y mantenimiento para tu vehículo, con explicación clara en cada paso.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-3">
          {cats.map((cat) => {
            // Diagnosis already has its own dedicated section on the homepage.
            const items = servicesByCategory(cat).filter((s) => s.slug !== "diagnosis-electronica");
            return (
              <Reveal key={cat}>
                <p className="mb-1 font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
                  {categories[cat]}
                </p>
                <div className="mt-4 divide-y divide-border border-t border-border">
                  {items.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/servicios/${s.slug}`}
                      className="group flex items-start justify-between gap-3 py-4 transition-colors hover:bg-surface-elevated/60"
                    >
                      <span>
                        <span className="block text-base font-bold text-text-primary">{s.navTitle}</span>
                        <span className="mt-1 block text-sm text-text-secondary">{s.shortDesc}</span>
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-brand-accent"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Button href="/servicios" variant="outline">
            Ver todos los servicios
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
