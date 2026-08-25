import Image from "next/image";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/Button";
import { business, waHref, waMessages } from "@/lib/data";

// Poster Fold, not a text/image split: one full-bleed real photograph carries
// the whole opening screen, with the headline set directly over it.
export function PosterIntro() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-background-dark lg:min-h-screen">
      <Image
        src="/images/nave.jpg"
        alt="Fachada y nave del taller EMCantábrico en Bobes, Asturias"
        fill
        priority
        sizes="(min-width: 1024px) calc(100vw - 340px), 100vw"
        className="object-cover"
        style={{ objectPosition: "60% 45%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-background-dark/10" />

      <div className="relative w-full px-4 pb-12 sm:px-8 sm:pb-16 lg:px-14 lg:pb-20">
        <p className="mb-5 text-xs font-bold tracking-widest text-brand-accent-on-dark uppercase">
          Taller de electromecánica en Asturias
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight text-white text-balance sm:text-7xl lg:text-8xl">
          Tu coche, en manos de especialistas.
        </h1>
        <p className="mt-6 max-w-md text-lg text-text-on-dark-secondary">
          Diagnosis, electromecánica, mantenimiento y reparación profesional en el centro de Asturias.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Button href={waHref(waMessages.cita)} external>
            Pedir cita
          </Button>
          <Button href="/servicios" variant="outline-on-dark">
            Ver servicios
          </Button>
          <div className="flex items-center gap-2 text-sm text-white">
            <StarRating rating={5} size={14} />
            <span className="font-bold">{business.rating.value}</span>
            <span className="text-text-on-dark-secondary">· {business.rating.count} reseñas en Google</span>
          </div>
        </div>
      </div>
    </section>
  );
}
