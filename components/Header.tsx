"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { business, categories, nav, servicesByCategory, waHref, waMessages } from "@/lib/data";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-on-dark bg-background-dark/95 backdrop-blur supports-[backdrop-filter]:bg-background-dark/90">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label={business.name} className="flex shrink-0 items-center">
          <Image src="/brand/logo.png" alt={business.legalName} width={1200} height={321} className="h-9 w-auto sm:h-10" priority />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.label === "Servicios" ? (
              <div key={item.href} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-btn px-3 py-2 text-sm font-medium text-text-on-dark-primary hover:bg-white/10"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  Servicios
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 top-full grid w-[560px] grid-cols-3 gap-6 rounded-card border border-border bg-surface-elevated p-6 shadow-xl shadow-black/10">
                    {(Object.keys(categories) as Array<keyof typeof categories>).map((cat) => (
                      <div key={cat}>
                        <p className="mb-2 text-xs font-bold tracking-widest text-text-secondary uppercase">{categories[cat]}</p>
                        <ul className="space-y-1.5">
                          {servicesByCategory(cat).map((s) => (
                            <li key={s.slug}>
                              <Link href={`/servicios/${s.slug}`} className="text-sm text-text-primary hover:text-brand-accent">
                                {s.navTitle}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-btn px-3 py-2 text-sm font-medium hover:bg-white/10 ${
                  pathname === item.href ? "text-white" : "text-text-on-dark-primary"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={business.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-text-on-dark-primary hover:text-brand-accent-on-dark">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <a
            href={waHref(waMessages.cita)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-accent/20 transition-[background-color,transform] duration-150 active:scale-[0.97] hover:bg-brand-accent/90"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-btn border border-border-on-dark text-text-on-dark-primary lg:hidden"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border-on-dark bg-background-dark px-4 pb-6 lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1 pt-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-btn px-3 py-2.5 text-sm font-medium text-text-on-dark-primary hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
