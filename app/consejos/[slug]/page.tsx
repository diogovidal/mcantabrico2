import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { consejos, getConsejo, getService } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return consejos.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getConsejo(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/consejos/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

export default async function ConsejoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getConsejo(slug);
  if (!post) notFound();
  const service = getService(post.relatedService);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", item: "https://emcantabrico.es/" },
              { name: "Consejos", item: "https://emcantabrico.es/consejos" },
              { name: post.title },
            ])
          ),
        }}
      />

      <nav aria-label="Miga de pan" className="border-b border-border bg-surface py-3">
        <div className="mx-auto flex w-full max-w-3xl gap-2 px-4 text-xs text-text-secondary sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-brand-accent">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/consejos" className="hover:text-brand-accent">
            Consejos
          </Link>
        </div>
      </nav>

      <article className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <time dateTime={post.date} className="font-mono text-xs text-text-secondary">
            {post.dateLabel}
          </time>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary text-balance sm:text-4xl">
            {post.title}
          </h1>

          <Reveal group className="mt-8 space-y-5">
            {post.paragraphs.map((p, i) => (
              <p key={i} data-reveal-item className="leading-relaxed text-text-secondary">
                {p}
              </p>
            ))}
          </Reveal>

          {service && (
            <Reveal className="mt-14 flex flex-col items-start gap-3 rounded-card-lg border border-border bg-surface p-6">
              <p className="text-xs font-bold tracking-widest text-text-secondary uppercase">¿Necesitas este servicio?</p>
              <Link href={`/servicios/${service.slug}`} className="inline-flex items-center gap-1 text-lg font-bold text-brand-accent hover:underline">
                {service.navTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </article>
    </>
  );
}
