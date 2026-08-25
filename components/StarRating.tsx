import { Star } from "lucide-react";

export function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < rating ? "fill-google-star text-google-star" : "fill-none text-border"}
        />
      ))}
    </div>
  );
}

export function EyebrowLabel({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`mb-4 text-xs font-bold tracking-widest uppercase ${
        onDark ? "text-brand-accent-on-dark" : "text-brand-accent"
      }`}
    >
      {children}
    </p>
  );
}
