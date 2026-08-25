import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StarRating } from "@/components/StarRating";
import { business, reviews } from "@/lib/data";

const [featured, ...rest] = reviews;

export function ReviewsSection() {
  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="px-4 sm:px-8 lg:px-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary text-balance sm:text-3xl">
            Lo que dicen en Google
          </h2>
          <div className="flex items-center gap-2 text-right">
            <StarRating rating={5} />
            <span className="text-sm font-bold text-text-primary">{business.rating.value}</span>
          </div>
        </div>

        {/* Featured pull-quote — full text, editorial scale, no box. */}
        <Reveal className="mt-10 max-w-3xl">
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

        {/* The remaining four fit a static grid row — no carousel, nothing hidden. */}
        <Reveal group className="mt-12 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((r) => (
            <article key={r.name} data-reveal-item className="border-r border-b border-border p-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-text-primary">{r.name}</p>
                <p className="text-xs text-text-secondary">{r.timeLabel}</p>
              </div>
              <StarRating rating={r.rating} size={14} />
              <p className="mt-3 line-clamp-5 text-sm text-text-secondary">{r.text}</p>
            </article>
          ))}
        </Reveal>

        <p className="mt-4 text-xs text-text-secondary">Reseñas verificadas de Google</p>
      </div>
    </section>
  );
}
