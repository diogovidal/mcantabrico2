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

      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-background-dark">
        <Image src="/images/nave2.jpg" alt="" fill className="object-cover" sizes="(min-width: 1024px) calc(100vw - 340px), 100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-background-dark/10" />
        <div className="relative px-4 pb-14 sm:px-8 sm:pb-16 lg:px-14">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent-on-dark uppercase">Nuestro taller</p>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white text-balance sm:text-6xl">
            Tu taller en el centro de Asturias
          </h1>
          <p className="mt-5 max-w-xl text-lg text-text-on-dark-secondary">
            Un taller de electromecánica pensado para explicarte lo que le pasa a tu coche con claridad, y resolverlo
            con criterio técnico.
          </p>
          <Button href={waHref(waMessages.cita)} external className="mt-8">
            Pedir cita por WhatsApp
          </Button>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-20">
        <div className="max-w-4xl px-4 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">Nuestra historia</h2>
            <p className="mt-4 border-l-2 border-dashed border-border pl-5 text-sm leading-relaxed text-text-secondary">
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

      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="px-4 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-2xl font-bold text-text-primary">Instalaciones</h2>
            <p className="mt-2 text-sm text-text-secondary">Zona de espera para clientes, con total confort.</p>
          </Reveal>
          <Reveal group className="mt-8 grid grid-cols-1 border-t border-l border-border sm:grid-cols-3">
            {gallery.map((img) => (
              <div key={img.src} data-reveal-item className="relative aspect-[4/3] border-r border-b border-border">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-12">
            <h2 className="text-2xl font-bold text-text-primary">Equipamiento y capacidades técnicas</h2>
            <p className="mt-4 border-l-2 border-dashed border-border pl-5 text-sm leading-relaxed text-text-secondary">
              El detalle de equipamiento y capacidades técnicas confirmadas se publicará aquí una vez validado por el
              propietario del taller.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-4xl px-4 sm:px-8 lg:px-14">
          <Reveal>
            <p className="mb-3 text-sm text-text-secondary">{business.address.full}</p>
            <MapConsent />
          </Reveal>
          <Reveal className="mt-10 flex flex-col items-start gap-4">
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
