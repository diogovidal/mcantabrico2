import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { business, categories, servicesByCategory, waHref, waMessages } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border-on-dark bg-background-dark pb-24 text-text-on-dark-secondary lg:pb-0">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Image src="/brand/logo.png" alt={business.legalName} width={1200} height={321} className="mb-4 h-9 w-auto" />
          <p className="text-sm leading-relaxed">
            Taller de electromecánica en Asturias. Diagnosis, electromecánica, mantenimiento y reparación profesional
            en el centro de Asturias.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={business.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold tracking-wide text-text-on-dark-primary uppercase">Servicios</p>
          <ul className="space-y-2 text-sm">
            {(Object.keys(categories) as Array<keyof typeof categories>).map((cat) => (
              <li key={cat}>
                <span className="text-text-on-dark-primary/70">{categories[cat]}</span>
                <ul className="mt-1 space-y-1 pl-2">
                  {servicesByCategory(cat).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/servicios/${s.slug}`} className="hover:text-white">
                        {s.navTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold tracking-wide text-text-on-dark-primary uppercase">Contacto</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span>{business.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <a href={business.phoneHref} className="hover:text-white">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <a href={`mailto:${business.email}`} className="hover:text-white">
                {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold tracking-wide text-text-on-dark-primary uppercase">Enlaces</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/taller" className="hover:text-white">
                Taller
              </Link>
            </li>
            <li>
              <Link href="/consejos" className="hover:text-white">
                Consejos
              </Link>
            </li>
            <li>
              <a href={waHref(waMessages.cita)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Pedir cita por WhatsApp
              </a>
            </li>
            <li>
              <Link href="/aviso-legal" className="hover:text-white">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-white">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-white">
                Política de cookies
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-on-dark">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {business.legalName}. Todos los derechos reservados.
          </p>
          <p>{business.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
