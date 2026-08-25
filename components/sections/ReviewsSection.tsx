import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StarRating } from "@/components/StarRating";
import { business, reviews } from "@/lib/data";

const [featured, ...rest] = reviews;

export function ReviewsSection() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">
            Lo que dicen en Google
          </h2>
          <div className="mt-4 flex items-center gap-2">
            <StarRating rating={5} />
            <span className="text-sm font-bold text-text-primary">{business.rating.value}</span>
            <span className="text-sm text-text-secondary">({business.rating.count} reseñas)</span>
          </div>
        </Reveal>

        {/* Featured pull-quote — full text, editorial scale. */}
        <Reveal className="mx-auto mb-10 max-w-3xl rounded-card-lg border border-border bg-surface-elevated p-8 sm:p-10">
          <Quote className="h-8 w-8 text-brand-accent/30" aria-hidden="true" />
          <p className="mt-4 whitespace-pre-line text-xl leading-relaxed text-text-primary text-balance sm:text-2xl">
            {featured.text}
          </p>
          <footer className="mt-6 flex items-center gap-3">
            <StarRating rating={featured.rating} size={14} />
            <span className="text-sm font-semibold text-text-primary">{featured.name}</span>
            <span className="text-sm text-text-secondary">· {featured.timeLabel}</span>
          </footer>
        </Reveal>

        <div role="region" aria-label="Más reseñas de clientes en Google" className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 scrollbar-hide">
          {rest.map((r) => (
            <article key={r.name} className="w-[85%] shrink-0 snap-start rounded-card border border-border bg-surface-elevated p-6 sm:w-[46%] lg:w-[31%]">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-text-primary">{r.name}</p>
                <p className="text-xs text-text-secondary">{r.timeLabel}</p>
              </div>
              <StarRating rating={r.rating} size={14} />
              <p className="mt-3 line-clamp-5 text-sm text-text-secondary">{r.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-text-secondary">Reseñas verificadas de Google</p>
      </div>
    </section>
  );
}
