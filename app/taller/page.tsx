import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { MapConsent } from "@/components/MapConsent";
import { business, waHref, waMessages } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "El taller",
  description:
    "Un taller de electromecánica pensado para explicarte lo que le pasa a tu coche con claridad, y resolverlo con criterio técnico.",
  alternates: { canonical: "/taller" },
};

const gallery = [
  { src: "/images/nave3.jpg", alt: "Zona de trabajo con varios vehículos en revisión" },
  { src: "/images/nave4.jpg", alt: "Vehículo en el elevador junto a la escalera al altillo" },
  { src: "/images/cafe.jpg", alt: "Zona de espera para clientes, con máquina de café" },
];

export default function TallerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Inicio", item: "https://emcantabrico.es/" }, { name: "Taller" }])),
        }}
      />

      <section className="relative overflow-hidden bg-background-dark">
        <div className="absolute inset-0">
          <Image src="/images/nave2.jpg" alt="" fill className="object-cover opacity-40" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-background-dark/40" />
        </div>
        <div className="relative mx-auto w-full max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent-on-dark uppercase">Nuestro taller</p>
          <h1 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Tu taller en el centro de Asturias
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-on-dark-secondary">
            Un taller de electromecánica pensado para explicarte lo que le pasa a tu coche con claridad, y resolverlo
            con criterio técnico.
          </p>
          <Button href={waHref(waMessages.cita)} external className="mt-8">
            Pedir cita por WhatsApp
          </Button>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">Nuestra historia</h2>
            <p className="mt-4 rounded-card border border-dashed border-border bg-surface p-5 text-sm leading-relaxed text-text-secondary">
              Esta sección está reservada para la historia real del taller (año de inicio, trayectoria y experiencia
              del equipo). Se actualizará con la información que confirme el propietario, sin publicar datos
              estimados.
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <h2 className="text-2xl font-bold text-text-primary">Filosofía de trabajo</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              En EMCantábrico priorizamos entender el problema antes de intervenir: escuchamos lo que describe el
              cliente, lo contrastamos con una revisión mecánica y, cuando es necesario, con una diagnosis
              electrónica. El objetivo es explicar con claridad qué se ha encontrado y qué opciones existen antes de
              reparar nada.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">Instalaciones</h2>
            <p className="mt-2 text-sm text-text-secondary">Zona de espera para clientes, con total confort.</p>
          </Reveal>
          <Reveal group className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {gallery.map((img) => (
              <div key={img.src} data-reveal-item className="relative aspect-[4/3] overflow-hidden rounded-card">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-12">
            <h2 className="text-2xl font-bold text-text-primary">Equipamiento y capacidades técnicas</h2>
            <p className="mt-4 rounded-card border border-dashed border-border bg-surface-elevated p-5 text-sm leading-relaxed text-text-secondary">
              El detalle de equipamiento y capacidades técnicas confirmadas se publicará aquí una vez validado por el
              propietario del taller.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-3 text-sm text-text-secondary">{business.address.full}</p>
            <MapConsent />
          </Reveal>
          <Reveal className="mt-10 flex flex-col items-center gap-4 text-center">
            <h2 className="text-2xl font-bold text-text-primary">Ven a conocernos</h2>
            <Button href={waHref(waMessages.cita)} external>
              Pedir cita por WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
