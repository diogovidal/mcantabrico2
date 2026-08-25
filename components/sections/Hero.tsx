import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { StarRating } from "@/components/StarRating";
import { business, waHref, waMessages } from "@/lib/data";

export function Hero() {
  return (
    <section className="overflow-hidden bg-surface">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-20 lg:px-8">
        {/* Asymmetric: image takes the wider column and bleeds toward the edge. */}
        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card-lg sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image
              src="/images/nave.jpg"
              alt="Fachada y nave del taller EMCantábrico en Bobes, Asturias"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "60% 45%" }}
            />
          </div>

          {/* Editorial caption overlap — rating badge, not buried below. */}
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-card border border-border bg-surface-elevated px-4 py-3 shadow-lg shadow-black/10 sm:left-8">
            <StarRating rating={5} size={14} />
            <div className="text-xs leading-tight">
              <span className="font-bold text-text-primary">{business.rating.value}</span>{" "}
              <span className="text-text-secondary">en Google · {business.rating.count} reseñas</span>
            </div>
          </div>

          <p className="absolute right-5 top-5 rounded-btn bg-background-dark/80 px-3 py-1.5 text-[11px] font-bold tracking-widest text-white uppercase backdrop-blur-sm sm:right-8">
            Bobes · Asturias
          </p>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-5">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent uppercase">
            Taller de electromecánica en Asturias
          </p>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-text-primary text-balance sm:text-5xl lg:text-6xl">
            Tu coche, en manos de especialistas.
          </h1>
          <p className="mt-6 max-w-md text-lg text-text-secondary">
            Diagnosis, electromecánica, mantenimiento y reparación profesional en el centro de Asturias.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={waHref(waMessages.cita)} external>
              Pedir cita
            </Button>
            <Button href="/servicios" variant="outline">
              Ver servicios
            </Button>
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-border pt-6 text-sm text-text-secondary">
            <a href={business.phoneHref} className="flex items-center gap-2 hover:text-brand-accent">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {business.address.full}
            </span>
          </div>
        </div>
      </div>

      <div className="border-y border-border bg-background-dark py-4">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-bold tracking-widest text-text-on-dark-primary/80 uppercase">
            {["Diagnosis avanzada", "Mecánica", "Electromecánica", "Mantenimiento"].map((item, i, arr) => (
              <span key={item} className="flex items-center gap-8">
                {item}
                {i < arr.length - 1 && (
                  <span className="hidden text-text-on-dark-primary/40 sm:inline" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
