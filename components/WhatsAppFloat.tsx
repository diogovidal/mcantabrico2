import { MessageCircle } from "lucide-react";
import { waHref, waMessages } from "@/lib/data";

// Static — no idle pulse. An animation seen on every page load fails the
// "does it serve a purpose?" motion gate; hover feedback is enough.
export function WhatsAppFloat() {
  return (
    <a
      href={waHref(waMessages.cita)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition-transform duration-150 ease-out hover:scale-105 active:scale-100 lg:flex"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
