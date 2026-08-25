"use client";

import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { business } from "@/lib/data";

const KEY = "emc-cookie-consent";

export function MapConsent({ className = "" }: { className?: string }) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "accepted") setAccepted(true);
    } catch {
      // ignore
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(KEY, "accepted");
    } catch {
      // ignore
    }
    setAccepted(true);
  }

  if (accepted) {
    const q = encodeURIComponent(business.address.full);
    return (
      <div className={`overflow-hidden rounded-card border border-border ${className}`}>
        <iframe
          title={`Mapa de ${business.legalName}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="aspect-video w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className={`aspect-video w-full overflow-hidden rounded-card border border-border ${className}`}>
      <div className="flex h-full flex-col items-center justify-center gap-3 border border-dashed border-border bg-surface p-8 text-center">
        <MapPin className="h-6 w-6 text-brand-accent" aria-hidden="true" />
        <p className="text-sm text-text-secondary">
          El mapa se carga a través de Google y requiere tu consentimiento de cookies.
        </p>
        <button
          type="button"
          onClick={accept}
          className="rounded-btn bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition-transform active:scale-[0.97] hover:bg-brand-accent/90"
        >
          Aceptar y ver mapa
        </button>
      </div>
    </div>
  );
}
