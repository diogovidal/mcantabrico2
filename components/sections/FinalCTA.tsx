import { Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { business, waHref, waMessages } from "@/lib/data";

export function FinalCTA() {
  return (
    <section className="bg-background-dark py-16 sm:py-20">
      <Reveal className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-text-on-dark-primary text-balance sm:text-4xl">
          ¿Necesitas revisar tu coche? Pide cita hoy mismo.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button href={waHref(waMessages.cita)} external>
            Pedir cita por WhatsApp
          </Button>
          <Button href={business.phoneHref} variant="outline-on-dark">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phoneDisplay}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
