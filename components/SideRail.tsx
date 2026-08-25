"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Facebook, Instagram, Linkedin, Menu, Phone, X } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { business, nav, waHref, waMessages } from "@/lib/data";

const RAIL_WIDTH = "lg:w-[300px] xl:w-[340px]";
const CONTENT_OFFSET = "lg:ml-[300px] xl:ml-[340px]";

export function SideRail({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      {/* Desktop persistent rail — fixed, not sticky: guaranteed viewport-height
          behavior regardless of content length in the scrolling column. */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden ${RAIL_WIDTH} flex-col justify-between border-r border-border-on-dark bg-background-dark px-8 py-10 text-text-on-dark-secondary lg:flex`}
      >
        <div>
          <Link href="/" aria-label={business.name} className="inline-flex">
            <Image src="/brand/logo.png" alt={business.legalName} width={1200} height={321} className="h-8 w-auto" priority />
          </Link>

          <nav aria-label="Navegación principal" className="mt-12 flex flex-col gap-1">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 py-1.5 text-sm font-semibold transition-colors ${
                    active ? "text-white" : "text-text-on-dark-secondary hover:text-white"
                  }`}
                >
                  <span className={`h-px w-4 shrink-0 bg-current transition-all ${active ? "w-8 bg-brand-accent-on-dark" : "opacity-40 group-hover:w-8"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2 border-t border-border-on-dark pt-6">
            <StarRating rating={5} size={13} />
            <span className="text-xs">
              <span className="font-bold text-white">{business.rating.value}</span> · {business.rating.count} reseñas
            </span>
          </div>

          <div className="space-y-1 font-mono text-xs leading-relaxed">
            <a href={business.phoneHref} className="block text-white hover:text-brand-accent-on-dark">
              {business.phoneDisplay}
            </a>
            <p>{business.address.locality}, {business.address.region}</p>
          </div>

          <a
            href={waHref(waMessages.cita)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-btn bg-brand-accent px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 active:scale-[0.97] hover:bg-brand-accent/90"
          >
            Pedir cita
          </a>

          <div className="flex gap-3">
            <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={business.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-full border border-border-on-dark hover:bg-white/10">
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile top bar — the rail collapses entirely below lg; nav becomes
          a full-screen overlay, CTAs live in the bottom action bar instead. */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-on-dark bg-background-dark px-4 py-3 lg:hidden">
        <Link href="/" aria-label={business.name} className="flex items-center">
          <Image src="/brand/logo.png" alt={business.legalName} width={1200} height={321} className="h-7 w-auto" priority />
        </Link>
        <div className="flex items-center gap-2">
          <a href={business.phoneHref} aria-label="Llamar" className="flex h-9 w-9 items-center justify-center rounded-full border border-border-on-dark text-white">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-on-dark text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background-dark px-6 pt-24 pb-10 text-white lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-6">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-3xl font-bold tracking-tight">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 pt-8 text-sm">
            <StarRating rating={5} size={14} />
            <span>
              {business.rating.value} · {business.rating.count} reseñas en Google
            </span>
          </div>
        </div>
      )}

      <div className={CONTENT_OFFSET}>{children}</div>
    </>
  );
}
