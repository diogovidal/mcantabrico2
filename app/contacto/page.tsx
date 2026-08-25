import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MapConsent } from "@/components/MapConsent";
import { business, waHref, waMessages } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Llámanos o escríbenos por WhatsApp para pedir cita. Estamos en el centro de Asturias.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Inicio", item: "https://emcantabrico.es/" }, { name: "Contacto" }])),
        }}
      />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary text-balance sm:text-5xl">Contacto</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-secondary">
            Llámanos o escríbenos por WhatsApp para pedir cita. Estamos en el centro de Asturias.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <a
              href={waHref(waMessages.cita)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-btn bg-brand-accent px-6 py-4 text-base font-semibold text-white transition-[background-color,transform] duration-150 active:scale-[0.97] hover:bg-brand-accent/90"
            >
              WhatsApp · Pedir cita o consultar
            </a>

            <dl className="mt-10 space-y-6 border-t border-border pt-8">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold tracking-widest text-text-secondary uppercase">Teléfono</dt>
                  <dd className="mt-1">
                    <a href={business.phoneHref} className="font-mono text-lg text-text-primary hover:text-brand-accent">
                      {business.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold tracking-widest text-text-secondary uppercase">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${business.email}`} className="text-text-primary hover:text-brand-accent">
                      {business.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold tracking-widest text-text-secondary uppercase">Dirección</dt>
                  <dd className="mt-1 text-text-primary">{business.address.full}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 border-t border-border pt-8">
              <p className="mb-3 text-xs font-bold tracking-widest text-text-secondary uppercase">Horario</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-sm">
                {business.hours.map((h) => (
                  <div key={h.day} className="contents">
                    <dt className="text-text-secondary">{h.day}</dt>
                    <dd className={h.label === "Cerrado" ? "text-text-secondary" : "text-text-primary"}>{h.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal>
            <MapConsent />
          </Reveal>
        </div>
      </section>
    </>
  );
}
