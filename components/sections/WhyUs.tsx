import Image from "next/image";
import { Ear, MessageSquareText, Settings2, Users, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { whyUs, reviews } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Ear, MessageSquareText, Settings2, Users };
// eva ruiz garcia's review names the mechanic directly — real, verified.
const featured = reviews[1];

export function WhyUs() {
  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="px-4 sm:px-8 lg:px-14">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent uppercase">Por qué EMCantábrico</p>
          <blockquote className="border-l-2 border-brand-accent pl-5 text-xl leading-snug text-text-primary text-balance sm:text-2xl">
            “David un excelente profesional muy ordenado, meticuloso y preciso.”
          </blockquote>
          <p className="mt-3 pl-5 text-sm text-text-secondary">{featured.name} · reseña verificada de Google</p>
        </Reveal>

        <Reveal group className="mt-12 grid grid-cols-1 border-t border-l border-border sm:grid-cols-3">
          <div data-reveal-item className="relative min-h-[240px] border-r border-b border-border sm:row-span-2">
            <Image
              src="/images/nave4.jpg"
              alt="Vehículo en el elevador durante una revisión en el taller EMCantábrico"
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          {whyUs.map((item) => {
            const Icon = icons[item.icon];
            return (
              <div key={item.title} data-reveal-item className="border-r border-b border-border p-6 sm:p-8">
                <Icon className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.desc}</p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
