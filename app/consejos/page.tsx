import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { consejos } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Consejos",
  description: "Información práctica para entender mejor a tu coche y anticiparte a las averías más comunes.",
  alternates: { canonical: "/consejos" },
};

export default function ConsejosPage() {
  const sorted = [...consejos].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Inicio", item: "https://emcantabrico.es/" }, { name: "Consejos" }])),
        }}
      />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary text-balance sm:text-5xl">Consejos</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-secondary">
            Información práctica para entender mejor a tu coche y anticiparte a las averías más comunes.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal group className="divide-y divide-border border-t border-border">
            {sorted.map((post) => (
              <Link key={post.slug} href={`/consejos/${post.slug}`} data-reveal-item className="group flex flex-col gap-2 py-8">
                <time dateTime={post.date} className="font-mono text-xs text-text-secondary">
                  {post.dateLabel}
                </time>
                <h2 className="text-xl font-bold text-text-primary group-hover:text-brand-accent">{post.title}</h2>
                <p className="text-sm text-text-secondary">{post.excerpt}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent">
                  Leer más
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
