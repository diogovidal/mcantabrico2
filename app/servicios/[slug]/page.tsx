import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { categories, getService, services, waHref, waMessages } from "@/lib/data";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.heroTitle,
    description: service.shortDesc,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: service.heroTitle, description: service.shortDesc },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", item: "https://emcantabrico.es/" },
              { name: "Servicios", item: "https://emcantabrico.es/servicios" },
              { name: service.navTitle },
            ])
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faq)) }} />

      <nav aria-label="Miga de pan" className="border-b border-border bg-surface py-3">
        <div className="mx-auto flex w-full max-w-6xl gap-2 px-4 text-xs text-text-secondary sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-brand-accent">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/servicios" className="hover:text-brand-accent">
            Servicios
          </Link>
          <span>/</span>
          <span className="text-text-primary">{service.navTitle}</span>
        </div>
      </nav>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent uppercase">
            {categories[service.category]}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-text-primary text-balance sm:text-5xl">
            {service.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-text-secondary">{service.shortDesc}</p>
          <Button href={waHref(waMessages.cita)} external className="mt-8">
            Pedir cita por WhatsApp
          </Button>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">¿En qué consiste?</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">{service.intro}</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-lg font-bold text-text-primary">Síntomas habituales</h2>
              <ul className="mt-4 space-y-3 border-t border-border pt-4">
                {service.sintomas.map((s) => (
                  <li key={s} className="text-sm text-text-secondary">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-lg font-bold text-text-primary">Qué revisamos o realizamos</h2>
              <ul className="mt-4 space-y-3 border-t border-border pt-4">
                {service.revisamos.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-text-secondary">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-background-dark py-14 text-text-on-dark-secondary sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-on-dark-primary">Cómo funciona el proceso</h2>
          </Reveal>
          <Reveal group className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.proceso.map((step, i) => (
              <div key={step.title} data-reveal-item className="rounded-card border border-border-on-dark bg-white/5 p-5">
                <span className="font-mono text-xs text-brand-accent-on-dark">0{i + 1}</span>
                <h3 className="mt-2 text-sm font-bold text-text-on-dark-primary">{step.title}</h3>
                <p className="mt-1.5 text-sm">{step.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">Preguntas frecuentes</h2>
          </Reveal>
          <Reveal group className="mt-6 divide-y divide-border border-t border-border">
            {service.faq.map((item) => (
              <div key={item.q} data-reveal-item className="py-5">
                <h3 className="text-base font-bold text-text-primary">{item.q}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.a}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-14 flex flex-col items-center gap-4 rounded-card-lg border border-border bg-surface p-8 text-center">
            <p className="text-lg font-bold text-text-primary">¿Necesitas este servicio para tu coche?</p>
            <Button href={waHref(waMessages.cita)} external>
              Pedir cita por WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
