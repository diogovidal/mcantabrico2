import { CalendarPlus, MessageCircle, Phone } from "lucide-react";
import { business, waHref, waMessages } from "@/lib/data";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Acciones rápidas"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-surface-elevated shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={business.phoneHref} className="flex flex-col items-center gap-1 py-3 text-xs font-semibold text-text-primary transition-transform active:scale-[0.97]">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Llamar
      </a>
      <a
        href={waHref(waMessages.cita)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-border bg-whatsapp py-3 text-xs font-semibold text-white transition-transform active:scale-[0.97]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </a>
      <a href={waHref(waMessages.cita)} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 text-xs font-semibold text-brand-accent transition-transform active:scale-[0.97]">
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        Pedir cita
      </a>
    </nav>
  );
}
