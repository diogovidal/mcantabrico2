import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { iconMap } from "@/components/IconMap";
import { symptoms, waHref, waMessages } from "@/lib/data";

export function SymptomRouter() {
  return (
    <section className="border-b border-border py-16 sm:py-20">
      <div className="px-4 sm:px-8 lg:px-14">
        <Reveal className="mb-10 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary text-balance sm:text-3xl">
            ¿Qué necesita tu coche?
          </h2>
          <p className="hidden max-w-xs text-right text-sm text-text-secondary sm:block">
            Elige lo que te está pasando y te llevamos directos al servicio adecuado.
          </p>
        </Reveal>

        <Reveal group className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4">
          {symptoms.map((item) => {
            const Icon = iconMap[item.icon];
            const href = item.href === "wa:problema" ? waHref(waMessages.problema) : item.href;
            const external = item.href === "wa:problema";
            const content = (
              <>
                <Icon className="h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
                <span className="flex-1 text-sm font-semibold text-text-primary">{item.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-text-secondary opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </>
            );
            const className =
              "group flex items-center gap-3 border-r border-b border-border px-4 py-5 transition-colors hover:bg-surface";
            return (
              <div key={item.label} data-reveal-item>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {content}
                  </Link>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
