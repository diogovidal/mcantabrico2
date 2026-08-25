import Image from "next/image";
import { Ear, MessageSquareText, Settings2, Users, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { whyUs, reviews } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Ear, MessageSquareText, Settings2, Users };
// eva ruiz garcia's review names the mechanic directly — used here instead of
// Carmen Pastor's, which is reserved as the full featured quote in Reviews.
const featured = reviews[1];

export function WhyUs() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-card-lg lg:aspect-auto lg:h-full">
            <Image
              src="/images/nave4.jpg"
              alt="Vehículo en el elevador durante una revisión en el taller EMCantábrico"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-4 text-xs font-bold tracking-widest text-brand-accent uppercase">Por qué EMCantábrico</p>
              <blockquote className="border-l-2 border-brand-accent pl-5 text-xl leading-snug text-text-primary text-balance">
                “David un excelente profesional muy ordenado, meticuloso y preciso.”
              </blockquote>
              <p className="mt-3 pl-5 text-sm text-text-secondary">
                {featured.name} · reseña verificada de Google
              </p>
            </Reveal>

            <Reveal group className="mt-10 divide-y divide-border border-t border-border">
              {whyUs.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <div key={item.title} data-reveal-item className="flex gap-4 py-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-text-primary">{item.title}</h3>
                      <p className="mt-1 text-sm text-text-secondary">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
