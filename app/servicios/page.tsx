import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { categories, servicesByCategory, waHref, waMessages, type Category } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Servicios de taller en Asturias",
  description: "Mecánica, electromecánica y mantenimiento del automóvil en Asturias, explicado con claridad en cada paso.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  const cats = Object.keys(categories) as Category[];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([{ name: "Inicio", item: "https://emcantabrico.es/" }, { name: "Servicios" }])
          ),
        }}
      />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary text-balance sm:text-5xl">Servicios</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-secondary">
            Mecánica, electromecánica y mantenimiento del automóvil en Asturias, explicado con claridad en cada paso.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-3">
            {cats.map((cat) => (
              <Reveal key={cat}>
                <p className="mb-1 font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
                  {categories[cat]}
                </p>
                <div className="mt-4 divide-y divide-border border-t border-border">
                  {servicesByCategory(cat).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/servicios/${s.slug}`}
                      className="group flex items-start justify-between gap-3 py-4 transition-colors hover:bg-surface"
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
            ))}
          </div>

          <Reveal className="mt-16 flex flex-col items-center gap-4 rounded-card-lg border border-border bg-surface p-8 text-center">
            <p className="text-lg font-bold text-text-primary">¿No sabes qué servicio necesitas?</p>
            <p className="max-w-md text-sm text-text-secondary">
              Cuéntanos qué le pasa a tu coche y te orientamos hacia el servicio adecuado.
            </p>
            <a
              href={waHref(waMessages.problema)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-accent px-6 py-3.5 text-base font-semibold text-white transition-[background-color,transform] duration-150 active:scale-[0.97] hover:bg-brand-accent/90"
            >
              Contarnos el problema por WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
