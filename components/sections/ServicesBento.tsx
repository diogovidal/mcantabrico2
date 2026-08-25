import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { getService } from "@/lib/data";

// Bento Showcase: mixed-span tiles instead of a repeated card grid. Rhythm
// comes from tile size (which service matters more gets more room), not
// from nine identical boxes.
const tiles = [
  { slug: "mecanica", span: 2 as const },
  { slug: "frenos", span: 1 as const },
  { slug: "suspension-amortiguadores", span: 1 as const },
  { slug: "distribucion", span: 2 as const },
  { slug: "electromecanica", span: 2 as const },
  { slug: "baterias", span: 2 as const },
  { slug: "mantenimiento", span: 2 as const },
  { slug: "cambio-aceite-filtros", span: 1 as const },
  { slug: "aire-acondicionado", span: 1 as const },
  { slug: "pre-itv", span: 2 as const },
];

export function ServicesBento() {
  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="px-4 sm:px-8 lg:px-14">
        <Reveal className="mb-10 max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary text-balance sm:text-3xl">
            Nuestros servicios
          </h2>
          <p className="mt-3 text-text-secondary">
            Mecánica, electromecánica y mantenimiento para tu vehículo, con explicación clara en cada paso.
          </p>
        </Reveal>

        <Reveal group className="grid grid-cols-2 border-t border-l border-border lg:grid-cols-4">
          {tiles.map(({ slug, span }) => {
            const s = getService(slug);
            if (!s) return null;
            return (
              <Link
                key={slug}
                href={`/servicios/${slug}`}
                data-reveal-item
                className={`group relative flex flex-col justify-between border-r border-b border-border p-6 transition-colors hover:bg-surface sm:p-8 ${
                  span === 2 ? "col-span-2" : "col-span-1"
                }`}
              >
                <div>
                  <h3 className={`font-bold text-text-primary ${span === 2 ? "text-xl sm:text-2xl" : "text-base"}`}>
                    {s.navTitle}
                  </h3>
                  {span === 2 && <p className="mt-2 max-w-sm text-sm text-text-secondary">{s.shortDesc}</p>}
                </div>
                <ArrowUpRight
                  className="mt-6 h-5 w-5 shrink-0 text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-accent"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-text-secondary">¿No sabes qué servicio necesitas? Cuéntanos qué le pasa a tu coche.</p>
          <Button href="/servicios" variant="outline">
            Ver todos los servicios
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
